// Our own N2I stream client. It replaces loading N2I's superapp/stream *pages*: we talk to the
// stream backend's API directly, load its streaming libraries ourselves and draw into our own canvas.
//
// Flow (reverse engineered from assets/backend/ud-*.js and assets/src-*.js in Site/):
//   1. POST   {host}/api/instance[?clientId]                      -> { sessionId, connectionId, clientId }
//   2. POST   {host}/api/instance/{sessionId}/start?runnerConfig&clientId&connectionId
//                                                                  -> { controllerUrl, iceServer, ... }
//   3. GET    {controller}/static/version                         -> pip3d library version
//   4. load   libpip3d_client.js, pip3d_final.js, pip3d_audio_final.js from {controller}/static/
//   5. PIP3D.start(ctx, settings) with our <canvas>, then PIP3D_AUDIO.start2(...)
//   6. custom packet APP {"cmd":"start","package":...,"uri":...}\0  launches the game
//
// Everything is dependency-injected (fetch, WebSocket, document) so the logic is unit-testable.

const CLIENT_KEY = "N2I_CLIENT_ID";
const APP_PACKET_FALLBACK = 0x61707000; // only used if the library does not expose CustomPacketTypes.APP

export const apiUrl = (host, path = "") => `https://${host}/api${path}`;
export const query = (obj) => {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(obj)) if (v !== undefined && v !== null && v !== "") q.set(k, v);
  const s = q.toString();
  return s ? `?${s}` : "";
};

// bundle: absoluteRunnerUrl(controllerUrl) - controller may be relative to the stream host
export const absoluteRunnerUrl = (controllerUrl, host) =>
  new URL(controllerUrl, `https://${host}/`).href.replace(/\/+$/, "");

export const wsUrl = (httpUrl) => httpUrl.replace(/^http/i, "ws");

export function stunTurn(iceServer) {
  return iceServer ? `stun:${iceServer}:3478,turn:${iceServer}:3478` : undefined;
}

export function appPacket({ package: pkg, uri, locale, suffixes } = {}) {
  const body = { cmd: "start" };
  if (typeof pkg === "string") body.package = pkg;
  if (suffixes?.length) body.appSuffixes = suffixes;
  if (typeof uri === "string") body.uri = uri;
  if (locale) body.locale = locale;
  return JSON.stringify(body) + "\0";
}

export function clientId(storage = globalThis.localStorage) {
  try {
    let id = storage.getItem(CLIENT_KEY);
    if (!id) { id = crypto.randomUUID(); storage.setItem(CLIENT_KEY, id); }
    return id;
  } catch { return undefined; }
}

async function json(res, what) {
  const text = await res.text();
  if (!res.ok) throw new Error(`${what}: HTTP ${res.status} ${text.slice(0, 120)}`);
  try { return JSON.parse(text); } catch { throw new Error(`${what}: server did not return JSON (${text.slice(0, 80)})`); }
}


// The backend ties /start to the instance created by the previous call (sticky routing, the
// original page sends withCredentials). libcurl.fetch does not carry cookies between calls,
// so keep a tiny per-session jar and replay it ourselves.
export function withCookies(f, log = () => {}, { manual = true } = {}) {
  const jar = new Map();
  const names = (r) => {
    const h = r.headers;
    if (!h) return [];
    if (typeof h.getSetCookie === "function") return h.getSetCookie();
    const v = h.get?.("set-cookie");
    return v ? v.split(/,(?=\s*[^;,=\s]+=)/) : [];
  };
  return async (url, init = {}) => {
    const headers = { ...(init.headers || {}) };
    if (manual && jar.size) headers.Cookie = [...jar].map(([k, v]) => `${k}=${v}`).join("; ");
    const r = await f(url, manual ? { ...init, headers, credentials: "include" } : { ...init, headers });
    const got = names(r);
    const seen = [];
    for (const c of got) { const m = /^\s*([^=;\s]+)=([^;]*)/.exec(c); if (m) { seen.push(m[1]); if (manual) jar.set(m[1], m[2]); } }
    log(`http ${init.method || "GET"} ${url.replace(/\?.*/, "")} -> ${r.status}${r.url && r.url !== url ? ` (final ${r.url.replace(/\?.*/, "")})` : ""}${seen.length ? ` set-cookie[${seen.join(",")}]` : ""}${init.headers?.Cookie ? " +cookie" : ""}`);
    return r;
  };
}

// Read the host's own config.js (the games host keeps its settings there) without running it.
export async function probeConfig({ host, fetch: f, log = () => {} }) {
  try {
    const r = await f(`https://${host}/config.js`, { signal: AbortSignal.timeout(10000) });
    const text = await r.text();
    log(`config.js -> ${r.status}, ${text.length} bytes: ${text.slice(0, 160).replace(/\s+/g, " ")}`);
    if (!r.ok) return {};
    const m = /["']?runnerConfig["']?\s*:\s*["']([^"']+)["']/.exec(text);
    const api = /["']?apiRootPath["']?\s*:\s*["']([^"']+)["']/.exec(text);
    return { runnerConfig: m?.[1], apiRootPath: api?.[1] };
  } catch (e) { log("config.js unavailable:", e?.message || e); return {}; }
}

// runnerConfig is only sent when the host config defines one, and the games host may not use
// the demo name, so try the plausible values in order (undefined = leave it out of the query).
export const runnerCandidates = ({ configured, pkg, preferred } = {}) =>
  [...new Set([preferred, configured, undefined, pkg, "games"])];

export async function openSession(opts) {
  const list = opts.runnerConfigs || [opts.runnerConfig ?? "games"];
  let lastErr;
  const tried = [];
  for (const runnerConfig of list) {
    try {
      const out = await openSessionOnce({ ...opts, runnerConfig });
      out.runnerConfig = runnerConfig;
      return out;
    } catch (e) {
      lastErr = e;
      tried.push(runnerConfig ?? "(none)");
      if (!/HTTP 404/.test(String(e?.message))) break; // only a 404 means "wrong runner name, try the next"
    }
  }
  if (tried.length > 1) lastErr.message += ` (tried runnerConfig: ${tried.join(", ")})`;
  throw lastErr;
}

async function openSessionOnce({ host, runnerConfig, fetch: rawFetch, newFetch, storage, timeoutMs = 60000, log = () => {}, retries = 1 }) {
  const id = clientId(storage);
  const headers = { Accept: "application/json", "Content-Type": "application/json" };
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    // Fresh cookie jar per attempt. Never close the session here: closing a libcurl session with a
    // request still unwinding crashes its wasm ("memory access out of bounds").
    const sess = newFetch ? newFetch() : null;
    const f = sess ? withCookies(sess.fetch, log, { manual: false }) : withCookies(rawFetch, log);
    const make = (url, method) => f(url, { method, headers, signal: AbortSignal.timeout(timeoutMs) });
    let base = apiUrl(host), inst;
    try {
      log(`session: creating instance on ${host}, runnerConfig=${runnerConfig ?? "(none)"}${attempt ? ` (retry ${attempt})` : ""}`);
      const createRes = await make(apiUrl(host, "/instance") + query({ clientId: id }), "POST");
      inst = await json(createRes, "create instance");
      log("session: instance", inst);
      if (!inst.sessionId) throw new Error("create instance: no sessionId in response");

      // If the API redirected us (load balancer / runner host), keep talking to wherever we ended up.
      const final = createRes.url || "";
      if (final.includes("/instance")) base = final.slice(0, final.indexOf("/instance"));

      log("session: starting", inst.sessionId);
      const startUrl = `${base}/instance/${inst.sessionId}/start` + query({ runnerConfig, clientId: inst.clientId || id, connectionId: inst.connectionId });
      const start = await json(await make(startUrl, "POST"), "start instance");
      if (!start.controllerUrl) throw new Error("start instance: no controllerUrl in response");

      const controller = absoluteRunnerUrl(start.controllerUrl, host);
      let version;
      try {
        version = (await (await f(`${controller}/static/version`, { signal: AbortSignal.timeout(15000) })).text()).trim();
      } catch (e) { log("session: no version", e?.message || e); }

      const commonBase = start.imagesCommonBaseUrl;
      const cid = start.clientId || inst.clientId || id;
      const conn = start.connectionId || inst.connectionId;
      return {
        sessionId: inst.sessionId, connectionId: conn, clientId: cid, controller, version, iceServer: start.iceServer, apiBase: base, fetch: f, http: sess,
        ctx: {
          URL: `${wsUrl(controller)}/ws`, audioURL: `${wsUrl(controller)}/ws/audio`,
          STATIC_BASE_URL: `${controller}/static/`, IMAGES_BASE_URL: `${controller}/static/images/`,
          ...(commonBase && { IMAGES_COMMON_BASE_URL: commonBase }),
          restored: false, iceServer: start.iceServer, connectionId: conn, clientId: cid,
          ...(version && { pip3dLibsVersion: version }),
        },
      };
    } catch (e) {
      lastErr = e;
      const msg = String(e?.message);
      if (/HTTP 404/.test(msg) && inst?.sessionId) {
        // What does the server think of the instance we just made? Helps tell "wrong runner" from "no such instance".
        try {
          const r = await f(`${base}/instance/${inst.sessionId}` + query({ runnerConfig, clientId: inst.clientId || id, connectionId: inst.connectionId }), { headers });
          log(`probe GET instance -> ${r.status} ${(await r.text()).slice(0, 160)}`);
        } catch (pe) { log("probe GET instance failed:", pe?.message || pe); }
      }
      const retry = /HTTP 5\d\d/.test(msg) && attempt < retries;
      log(`session attempt failed: ${msg}${retry ? " - retrying" : ""}`);
      if (!retry) break;
      await new Promise((r) => setTimeout(r, 800));
    }
  }
  throw lastErr;
}

export async function sendEvent({ host, session, type, data = {}, fetch: f }) {
  const url = `${session.apiBase || apiUrl(host)}/instance/${session.sessionId}/event` + query({ connectionId: session.connectionId, clientId: session.clientId });
  return f(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type, data }) });
}

export const LIBS = ["libpip3d_client.js", "pip3d_final.js", "pip3d_audio_final.js"];

// Fetch each library through the proxy and run it as a classic script in this page.
export async function loadLibs({ base, fetch: f, doc = globalThis.document, log = () => {}, globals = globalThis }) {
  const needs = { "libpip3d_client.js": "PIP3DModule", "pip3d_final.js": "PIP3D", "pip3d_audio_final.js": "PIP3D_AUDIO" };
  await Promise.all(LIBS.map(async (name) => {
    if (globals[needs[name]] !== undefined) return;
    const res = await f(base.replace(/\/?$/, "/") + name);
    if (!res.ok) throw new Error(`library ${name}: HTTP ${res.status}`);
    const code = await res.text();
    log(`lib ${name}: ${code.length} bytes`);
    await new Promise((resolve, reject) => {
      const s = doc.createElement("script");
      s.src = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
      s.onload = resolve;
      s.onerror = () => reject(new Error(`library ${name} failed to run`));
      doc.head.appendChild(s);
    });
  }));
  if (!globals.PIP3D) throw new Error("PIP3D did not load");
  return globals.PIP3D;
}

// Default PIP3D settings, from bundle object `k` (callbacks are filled in by the caller).
export function pip3dSettings({ canvas, base, game = {}, view = {}, hooks = {} }) {
  const p = game.params || {};
  const n = (v) => (v == null ? undefined : Number(v));
  const u = new URL(base);
  const s = {
    canvas, width: view.width, height: view.height, rotation: view.rotation ?? 0, density: view.density ?? 2,
    quotaBytes: n(p.quotaBytes), quotaMinSwaps: n(p.quotaMinSwaps), compressUp: p.compressUp === "true" ? true : undefined,
    workarounds: p.workarounds, jitterBufferMin: n(p.jitterBufferMin), jitterBufferMax: n(p.jitterBufferMax),
    jitterBufferTolerance: n(p.jitterBufferTolerance), jitterBufferFactor: n(p.jitterBufferFactor),
    isSsl: u.protocol === "https:", host: u.host, rootpath: u.pathname.replace(/\/?$/, "/"),
    locateFile: (file, prefix) => (file.endsWith(".mem") ? `${u.protocol}//${u.host}${u.pathname.replace(/\/?$/, "/")}${file}` : prefix + file),
    ...hooks,
  };
  for (const k of Object.keys(s)) if (s[k] === undefined) delete s[k];
  return s;
}

export class Stream {
  constructor({ fetch: f, newFetch, WebSocketImpl, doc, log = () => {}, storage }) {
    Object.assign(this, { f, newFetch, WebSocketImpl, doc, log, storage });
    this.ctx = null; this.session = null; this.host = null; this.closed = false;
  }

  async connect({ host, game, canvas, view, runnerConfig, onState = () => {} }) {
    const KEY = `N2I_RUNNER_${host}`;
    let preferred; try { preferred = this.storage?.getItem(KEY) ?? globalThis.localStorage?.getItem(KEY) ?? undefined; if (preferred === "") preferred = undefined; } catch {}
    this.host = host;
    onState("Creating session", 0.1);
    const probed = await probeConfig({ host, fetch: this.f, log: this.log });
    const runnerConfigs = runnerCandidates({ configured: runnerConfig ?? probed.runnerConfig, pkg: game.package, preferred });
    this.log("runnerConfig candidates:", runnerConfigs.map((r) => r ?? "(none)").join(", "));
    this.session = await openSession({ host, runnerConfigs, fetch: this.f, newFetch: this.newFetch, storage: this.storage, log: this.log });
    try { globalThis.localStorage?.setItem(KEY, this.session.runnerConfig ?? ""); } catch {}
    this.log("session ready, runnerConfig =", this.session.runnerConfig ?? "(none)");
    if (this.closed) return;
    const { ctx, version } = this.session;
    const commonBase = ctx.IMAGES_COMMON_BASE_URL;
    const bases = [commonBase && version ? `${commonBase.replace(/\/$/, "")}/scripts/by-version/${version}/` : null, ctx.STATIC_BASE_URL].filter(Boolean);

    onState("Loading stream engine", 0.3);
    let lastErr;
    let PIP3D, base;
    for (base of bases) {
      try { PIP3D = await loadLibs({ base, fetch: this.session.fetch || this.f, doc: this.doc, log: this.log }); break; } catch (e) { lastErr = e; this.log("libs failed from", base, e?.message || e); }
    }
    if (!PIP3D) throw lastErr || new Error("could not load the stream engine");
    if (this.closed) return;

    // pip3d opens its own WebSocket, so give it one that goes through the proxy transport.
    const realWS = globalThis.WebSocket;
    if (this.WebSocketImpl) globalThis.WebSocket = this.WebSocketImpl;

    onState("Connecting", 0.55);
    const settings = pip3dSettings({
      canvas, base, game, view,
      hooks: {
        onConnected: (c) => { this.pip = c?.ctx || c; globalThis.pip3d_ctx = this.pip; onState("Connected", 0.85); this.log("pip3d connected"); this._connected?.(this.pip); },
        onDisconnected: (...a) => { this.log("pip3d disconnected", ...a); onState("Disconnected", 1, "disconnected"); },
        onError: (...a) => { this.log("pip3d error", ...a); onState("Stream error", 1, "error"); this._failed?.(new Error(String(a[0] ?? "pip3d error"))); },
        onNotice: (...a) => this.log("pip3d notice", ...a),
        onCustomPacket: (...a) => this.log("pip3d packet", a[0]),
        onNewFrame: () => { if (!this.firstFrame) { this.firstFrame = true; onState("Playing", 1, "playing"); this.log("first frame"); } },
      },
    });
    const connected = new Promise((res, rej) => { this._connected = res; this._failed = rej; });
    try {
      this.log("pip3d settings", { ...settings, canvas: "<canvas>" });
      window.CustomPacketTypes = PIP3D.CustomPacketTypes;
      PIP3D.start(ctx, settings);
      await Promise.race([connected, new Promise((_, rej) => setTimeout(() => rej(new Error("timed out connecting to the stream")), 30000))]);
    } finally {
      if (this.WebSocketImpl) globalThis.WebSocket = realWS;
    }

    if (globalThis.PIP3D_AUDIO && ctx.audioURL) {
      try {
        const ice = stunTurn(ctx.iceServer);
        await globalThis.PIP3D_AUDIO.start2({ signalingUrl: ctx.audioURL, iceServers: ice, stateCb: (s, e) => this.log("audio", s, e || "") });
      } catch (e) { this.log("audio failed (continuing without)", e?.message || e); }
    }

    onState("Starting game", 0.9);
    this.startApp(game);
  }

  startApp(game) {
    const pip = this.pip;
    if (!pip?.sendCustomPacket) throw new Error("stream is not connected");
    const type = globalThis.CustomPacketTypes?.APP ?? APP_PACKET_FALLBACK;
    const packet = appPacket({ package: game.package, uri: game.uri, locale: navigator.language });
    this.log("start app", packet.slice(0, -1));
    pip.sendCustomPacket(type, packet);
  }

  async close() {
    this.closed = true;
    try { await globalThis.n2iDisconnectPip3d?.(this.pip); } catch {}
    try { this.pip?.close?.(); } catch {}
    globalThis.pip3d_ctx = undefined;
    try { globalThis.PIP3D_AUDIO?.stop?.(); } catch {}
  }
}
