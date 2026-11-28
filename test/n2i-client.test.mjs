import test from "node:test";
import assert from "node:assert/strict";
import { withCookies, probeConfig, runnerCandidates, openSession, appPacket, absoluteRunnerUrl, wsUrl, stunTurn, query, pip3dSettings, loadLibs, sendEvent } from "../Assets/n2i-client.mjs";
import { readFileSync } from "node:fs";

const mem = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const res = (body, status = 200) => ({ ok: status < 400, status, text: async () => (typeof body === "string" ? body : JSON.stringify(body)) });

function fakeServer(calls = []) {
  return async (url, init = {}) => {
    calls.push({ url, method: init.method || "GET" });
    if (url.includes("/api/instance?")) return res({ sessionId: "S1", connectionId: "C1", clientId: "K1" });
    if (url.includes("/api/instance/S1/start")) return res({ controllerUrl: "https://ctl.example.net/abc/", iceServer: "ice.example.net", imagesCommonBaseUrl: "https://cdn.example.net/img" });
    if (url.endsWith("/static/version")) return res("v123\n");
    return res("not found", 404);
  };
}

test("openSession runs create -> start -> version and builds the pip3d context", async () => {
  const calls = [];
  const s = await openSession({ host: "ud.example.net", runnerConfig: "games", fetch: fakeServer(calls), storage: mem() });
  assert.deepEqual(calls.map((c) => c.method), ["POST", "POST", "GET"]);
  assert.match(calls[0].url, /^https:\/\/ud\.example\.net\/api\/instance\?clientId=/);
  assert.match(calls[1].url, /\/api\/instance\/S1\/start\?runnerConfig=games&clientId=K1&connectionId=C1$/);
  assert.equal(s.controller, "https://ctl.example.net/abc");
  assert.equal(s.ctx.URL, "wss://ctl.example.net/abc/ws");
  assert.equal(s.ctx.audioURL, "wss://ctl.example.net/abc/ws/audio");
  assert.equal(s.ctx.STATIC_BASE_URL, "https://ctl.example.net/abc/static/");
  assert.equal(s.ctx.pip3dLibsVersion, "v123");
  assert.equal(s.ctx.IMAGES_COMMON_BASE_URL, "https://cdn.example.net/img");
});

test("openSession reports readable errors", async () => {
  await assert.rejects(openSession({ host: "h", fetch: async () => res("busy", 503), storage: mem() }), /create instance: HTTP 503 busy/);
  await assert.rejects(openSession({ host: "h", fetch: async () => res("<html>"), storage: mem() }), /did not return JSON/);
  const noCtl = async (u) => (u.includes("/start") ? res({}) : res({ sessionId: "S" }));
  await assert.rejects(openSession({ host: "h", fetch: noCtl, storage: mem() }), /no controllerUrl/);
});

test("clientId is stable across sessions", async () => {
  const st = mem();
  const a = await openSession({ host: "h", fetch: fakeServer(), storage: st });
  const urls = [];
  await openSession({ host: "h", fetch: async (u, i) => { urls.push(u); return fakeServer()(u, i); }, storage: st });
  assert.equal(new URL(urls[0]).searchParams.get("clientId"), st.getItem("N2I_CLIENT_ID"));
  assert.ok(a.clientId);
});

test("url helpers", () => {
  assert.equal(absoluteRunnerUrl("/run/1/", "h.net"), "https://h.net/run/1");
  assert.equal(absoluteRunnerUrl("https://x.net/y", "h.net"), "https://x.net/y");
  assert.equal(wsUrl("https://a.b/c"), "wss://a.b/c");
  assert.equal(stunTurn("i.net"), "stun:i.net:3478,turn:i.net:3478");
  assert.equal(stunTurn(undefined), undefined);
  assert.equal(query({ a: 1, b: undefined, c: "" }), "?a=1");
});

test("appPacket is NUL-terminated JSON with package and uri", () => {
  const p = appPacket({ package: "com.x.y", uri: "null://" });
  assert.ok(p.endsWith("\0"));
  assert.deepEqual(JSON.parse(p.slice(0, -1)), { cmd: "start", package: "com.x.y", uri: "null://" });
});

test("pip3dSettings maps catalog params and drops undefined values", () => {
  const s = pip3dSettings({ canvas: {}, base: "https://c.net/p/static/", game: { params: { quotaBytes: "89000000", jitterBufferMin: "0", compressUp: "true" } }, view: { width: 100, height: 50 } });
  assert.equal(s.quotaBytes, 89000000);
  assert.equal(s.jitterBufferMin, 0);
  assert.equal(s.compressUp, true);
  assert.ok(!("quotaMinSwaps" in s));
  assert.equal(s.isSsl, true);
  assert.equal(s.locateFile("a.mem", "x/"), "https://c.net/p/static/a.mem");
  assert.equal(s.locateFile("a.wasm", "x/"), "x/a.wasm");
});

test("loadLibs fetches each missing library and fails loudly", async () => {
  const urls = [];
  const doc = { head: { appendChild: (s) => queueMicrotask(() => s.onload()) }, createElement: () => ({}) };
  globalThis.URL.createObjectURL ||= () => "blob:x";
  const globals = { PIP3D: undefined };
  const f = async (u) => { urls.push(u); return res("//js"); };
  await assert.rejects(loadLibs({ base: "https://c.net/s", fetch: f, doc, globals }), /PIP3D did not load/);
  assert.equal(urls.length, 3);
  assert.ok(urls[0].startsWith("https://c.net/s/"));
  await assert.rejects(loadLibs({ base: "https://c.net/s", fetch: async () => res("", 404), doc, globals: {} }), /HTTP 404/);
});

test("sendEvent posts to the session event endpoint", async () => {
  let seen;
  await sendEvent({ host: "h", session: { sessionId: "S", connectionId: "C", clientId: "K" }, type: "n2i_close", fetch: async (u, i) => { seen = { u, i }; return res("{}"); } });
  assert.equal(seen.u, "https://h/api/instance/S/event?connectionId=C&clientId=K");
  assert.deepEqual(JSON.parse(seen.i.body), { type: "n2i_close", data: {} });
});

test("catalog only holds native streams with a known host", () => {
  const c = JSON.parse(readFileSync(new URL("../Assets/catalog.json", import.meta.url)));
  assert.ok(c.games.length >= 10);
  for (const g of c.games) { assert.ok(g.package && c.hosts[g.host], g.label); }
  assert.equal(new Set(c.games.map((g) => g.label)).size, c.games.length);
});

test("start only works when the routing cookie from create is replayed", async () => {
  const seen = [];
  const f = async (url, init = {}) => {
    seen.push({ url, cookie: init.headers?.Cookie });
    if (url.includes("/api/instance?")) return { ...res({ sessionId: "S1", connectionId: "C1" }), headers: { getSetCookie: () => ["route=pod-7; Path=/; HttpOnly", "x=1; Secure"] } };
    if (url.includes("/start")) return init.headers?.Cookie?.includes("route=pod-7") ? res({ controllerUrl: "https://c.net/r" }) : res("instance not found", 404);
    return res("v1");
  };
  const s = await openSession({ host: "h.net", fetch: f, storage: mem(), retries: 0 });
  assert.equal(s.controller, "https://c.net/r");
  assert.equal(seen[1].cookie, "route=pod-7; x=1");
});

test("a 404 on start moves on to the next runnerConfig candidate with a fresh instance", async () => {
  const seen = [];
  const f = async (url, init = {}) => {
    if (url.includes("/api/instance?")) return res({ sessionId: "S" + (seen.length + 1) });
    if (url.includes("/start")) { const rc = new URL(url).searchParams.get("runnerConfig"); seen.push(rc); return rc === "com.good.app" ? res({ controllerUrl: "https://c.net/r" }) : res("instance not found", 404); }
    if (/\/api\/instance\/S\d+\?/.test(url)) return res("nope", 404);
    return res("v1");
  };
  const s = await openSession({ host: "h", fetch: f, storage: mem(), runnerConfigs: ["games", undefined, "com.good.app"] });
  assert.deepEqual(seen, ["games", null, "com.good.app"]);
  assert.equal(s.runnerConfig, "com.good.app");
  assert.equal(s.sessionId, "S3");
});

test("all runner candidates failing reports what was tried", async () => {
  const f = async (url) => (url.includes("/api/instance?") ? res({ sessionId: "S" }) : url.includes("/start") ? res("instance not found", 404) : res("x", 404));
  await assert.rejects(openSession({ host: "h", fetch: f, storage: mem(), runnerConfigs: ["a", undefined] }), /tried runnerConfig: a, \(none\)/);
});

test("non-404 errors do not walk the candidate list", async () => {
  let creates = 0;
  const f = async () => { creates++; return res("denied", 403); };
  await assert.rejects(openSession({ host: "h", fetch: f, storage: mem(), runnerConfigs: ["a", "b", "c"] }), /HTTP 403/);
  assert.equal(creates, 1);
});

test("runnerCandidates dedupes and orders preferred, configured, none, package, games", () => {
  assert.deepEqual(runnerCandidates({ configured: "x", pkg: "com.p", preferred: "x" }), ["x", undefined, "com.p", "games"]);
  assert.deepEqual(runnerCandidates({ pkg: "games" }), [undefined, undefined].slice(0, 0).concat([undefined, "games"]));
});

test("probeConfig extracts runnerConfig from config.js and never throws", async () => {
  const f = async () => res('export default { "runnerConfig": "gles3", apiRootPath: "/x/" }');
  assert.deepEqual(await probeConfig({ host: "h", fetch: f }), { runnerConfig: "gles3", apiRootPath: "/x/" });
  assert.deepEqual(await probeConfig({ host: "h", fetch: async () => { throw new Error("boom"); } }), {});
  assert.deepEqual(await probeConfig({ host: "h", fetch: async () => res("no", 404) }), {});
});

test("start follows the url the create call was redirected to", async () => {
  const urls = [];
  const f = async (url) => {
    urls.push(url);
    if (url.includes("/instance?")) return { ...res({ sessionId: "S" }), url: "https://runner-3.net/api/instance?clientId=x" };
    if (url.includes("/start")) return res({ controllerUrl: "https://c.net/r" });
    return res("v1");
  };
  await openSession({ host: "h.net", fetch: f, storage: mem(), retries: 0 });
  assert.ok(urls[1].startsWith("https://runner-3.net/api/instance/S/start"));
});

test("withCookies parses a single comma-joined Set-Cookie header", async () => {
  let sent;
  const f = withCookies(async (u, i) => { sent = i.headers; return { ok: true, status: 200, headers: new Headers([["set-cookie", "a=1; Path=/"]]) }; });
  await f("https://x/1"); await f("https://x/2");
  assert.equal(sent.Cookie, "a=1");
});

test("openSession uses a cookie-enabled session when given one, and never hand-writes Cookie", async () => {
  const cookies = new Map();
  let made = 0, closed = 0, handCookie = false;
  const newFetch = () => {
    made++; cookies.clear();
    return {
      close: () => closed++,
      fetch: async (url, init = {}) => {
        if (init.headers?.Cookie) handCookie = true;
        if (url.includes("/api/instance?")) { cookies.set("route", "pod-9"); return { ...res({ sessionId: "S9" }), headers: new Headers([["set-cookie", "route=pod-9; Path=/"]]) }; }
        if (url.includes("/start")) return cookies.get("route") === "pod-9" ? res({ controllerUrl: "https://c.net/r" }) : res("instance not found", 404);
        return res("v1");
      },
    };
  };
  const s = await openSession({ host: "h.net", fetch: async () => { throw new Error("plain fetch must not be used"); }, newFetch, storage: mem(), retries: 0 });
  assert.equal(s.sessionId, "S9");
  assert.equal(made, 1);
  assert.equal(handCookie, false);
  assert.equal(typeof s.fetch, "function");
});
