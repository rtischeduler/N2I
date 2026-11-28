// Ported from the superapp bundle (assets/index-C72LKtXP.js). Shared by the crawler and the build.
export const PAGE_DIR = "https://minio-shared-ff.n2i-cache.xyz/superapp/pages/master/";

export const customerOf = (search) => new URLSearchParams(search).get("customer");

// bundle: V=t=>`../${customer||"n2i"}/${t}`, f=t=>new URL(V(t), import.meta.url).href (module sits in <pageDir>/assets/)
export const assetUrl = (customer, path, pageDir = PAGE_DIR) =>
  new URL(`../${customer || "n2i"}/${path}`, new URL("assets/index.js", pageDir)).href;

export const storeUrl = (customer, id, pageDir = PAGE_DIR) =>
  assetUrl(customer, id == null ? "store.json" : `store.json?id=${id}`, pageDir);

export function appsOf(store) {
  const seen = new Set();
  const all = [...(store?.carousel?.apps || []), ...(store?.categories || []).flatMap((c) => c.apps || [])];
  return all.filter((a) => {
    const key = `${a?.href}|${a?.label}`;
    if (!a || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// bundle: href.replace(new RegExp(alternatives.match), bestServer)
export function applyServer(href, alternatives, host) {
  if (!alternatives || !host) return href;
  return href.replace(new RegExp(alternatives.match), host);
}

export function serverVariants(href, alternatives) {
  const list = [href, ...(alternatives?.replace || []).map((h) => applyServer(href, alternatives, h))];
  return [...new Set(list)];
}

// bundle function `_`: the final URL a store entry launches
export function launchUrl(href, app = {}, { customer, pageDir, status = false, graph = false, miniapps = false } = {}) {
  const s = new URL(href);
  s.searchParams.set("backOnDisconnected", true);
  s.searchParams.set("disconnectedMessage", null);
  if (status) s.searchParams.set("status", true);
  if (graph) s.searchParams.set("graph", true);
  if (miniapps) {
    s.searchParams.set("miniapps", JSON.stringify({
      enabled: true,
      storeUrl: assetUrl(customer, "store.json", pageDir),
      returnApp: { label: app.label, icon: app.icon ? assetUrl(customer, app.icon, pageDir) : undefined },
    }));
  }
  s.searchParams.set("api", JSON.stringify({ back: false }));
  if (app.label) s.searchParams.set("title", app.label);
  for (const [k, v] of Object.entries(app.options?.searchParams ?? {})) v == null ? s.searchParams.delete(k) : s.searchParams.set(k, v);
  return s.toString().replace(/=([$&])/g, "$1");
}

// bundle function `x`: websocket latency race over alternatives.replace, using alternatives.pinger
export function pickServer(alt, { WebSocketImpl = globalThis.WebSocket, timeout = 3000 } = {}) {
  const hosts = alt?.replace || [];
  const re = new RegExp(alt?.match || "");
  const best = { host: null, latency: 0 };
  const sockets = [];
  return new Promise((resolve) => {
    let done = false, settled = 0;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      for (const s of sockets) { try { s.close(); } catch {} }
      resolve(best.host ? { ...best } : null);
    };
    const timer = setTimeout(finish, timeout);
    if (!hosts.length) return finish();
    for (const host of hosts) {
      let once = false;
      const settle = () => { if (!once) { once = true; if (++settled >= hosts.length) finish(); } };
      let ws;
      try { ws = new WebSocketImpl(new URL(alt.pinger.replace(re, host))); } catch { settle(); continue; }
      sockets.push(ws);
      ws.onopen = () => ws.send("" + Date.now());
      ws.onmessage = (e) => {
        const latency = Date.now() - Number(e.data);
        if (!best.host || latency < best.latency) { best.host = host; best.latency = latency; }
        settle();
      };
      ws.onerror = settle;
      ws.onclose = settle;
    }
  });
}
