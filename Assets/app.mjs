import { createProxy } from "./proxy.mjs";
import { appsOf, assetUrl, storeUrl, pickServer, applyServer, launchUrl, PAGE_DIR } from "./store.mjs";

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const customer = params.get("customer") || "demo-microg";
const log = (...a) => console.log("[n2i]", ...a);
const say = (t) => { $("#status").textContent = t; };
const flag = (k) => { try { return JSON.parse(localStorage.getItem(k) || "false"); } catch { return false; } };
let proxy, store, best = null;

async function getImage(img, url) {
  try {
    const r = await proxy.fetch(url);
    if (r.ok) img.src = URL.createObjectURL(await r.blob());
  } catch (e) { log("image failed", url, e); }
}

function remember(app) {
  let list = [];
  try { list = JSON.parse(localStorage.getItem("lastPlayed") || "[]"); } catch {}
  if (!list.some((a) => a.href === app.href)) { if (list.length === 3) list.pop(); list.unshift(app); }
  localStorage.setItem("lastPlayed", JSON.stringify(list));
}

function tile(app) {
  const li = document.createElement("li");
  li.innerHTML = `<img alt=""><span></span>`;
  li.querySelector("span").textContent = app.label || "";
  if (app.icon) getImage(li.querySelector("img"), assetUrl(customer, app.icon));
  li.tabIndex = 0;
  li.addEventListener("click", () => launch(app));
  li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); launch(app); } });
  return li;
}

function section(label, apps) {
  if (!apps?.length) return;
  const s = document.createElement("section");
  s.innerHTML = `<h2></h2><ul></ul>`;
  s.querySelector("h2").textContent = label || "";
  const ul = s.querySelector("ul");
  for (const app of apps) ul.appendChild(tile(app));
  $("#content").appendChild(s);
}

function render() {
  // The store ships a light theme; this build is always dark, so store colours are ignored.
  document.title = `[${customer}] Web App`;
  $("#title").textContent = store.name || customer;
  if (store.logo) getImage($("#logo"), assetUrl(customer, store.logo));
  $("#content").innerHTML = "";
  section(store.carousel?.label, store.carousel?.apps);
  for (const c of store.categories || []) section(c.label, c.apps);
  let last = [];
  try { last = JSON.parse(localStorage.getItem("lastPlayed") || "[]"); } catch {}
  const known = appsOf(store);
  last = last.filter((a) => known.some((k) => k.href === a.href && k.label === a.label));
  if ((store.jumpBack ?? true) && last.length) {
    section("Jump back in", last);
    const jb = $("#content").lastElementChild;
    $("#content").prepend(jb);
  }
}

let pf = null, watchdog = null, lastApp = null;

function showOverlay(text, { error = false, progress = null } = {}) {
  const o = $("#overlay");
  o.hidden = false;
  o.classList.toggle("error", error);
  $("#overlay-text").textContent = text;
  $("#bar").style.width = progress == null ? "" : `${Math.round(progress * 100)}%`;
  $("#retry").hidden = !error;
}

function closeStage() {
  clearTimeout(watchdog);
  if (pf) {
    try { proxy.sandstone.network.end_streams_for([pf.rpc_target?.target].filter(Boolean)); } catch {}
    try { proxy.sandstone.network.clean_ws_connections(pf.id); } catch {}
    try { delete proxy.sandstone.controller.iframes[pf.id]; } catch {}
    pf.iframe.remove();
    pf = null;
  }
  $("#stage").hidden = true;
  $("#overlay").hidden = true;
  document.body.classList.remove("playing");
}

async function launch(app) {
  lastApp = app;
  closeStage();
  if (!best && store.alternatives) {
    say("Searching best server…");
    best = await pickServer(store.alternatives);
    $("#server").textContent = best ? `server: ${best.host} (${best.latency}ms)` : "server: none answered";
  }
  const href = applyServer(app.href, store.alternatives, best?.host);
  const url = launchUrl(href, app, { customer, status: flag("status"), graph: flag("graph"), miniapps: params.has("miniapps") });
  $("#launch").textContent = url;
  remember(app);
  say("");

  // Sandstone's ProxyFrame rewrites the stream page and routes its scripts, fetches and
  // websockets through the proxy. The old code dropped the raw HTML into an iframe
  // (srcdoc + <base>), so every sub-request bypassed the proxy and the page stayed black.
  pf = new proxy.sandstone.controller.ProxyFrame();
  pf.iframe.id = "frame";
  $("#stage").appendChild(pf.iframe);
  $("#stage").hidden = false;
  $("#stage-title").textContent = app.label || "Stream";
  document.body.classList.add("playing");
  showOverlay(`Starting ${app.label || "stream"}…`, { progress: 0.02 });

  const mine = pf;
  mine.on_progress = (v, t) => { if (pf === mine) showOverlay(t ? `${t}…` : "Loading…", { progress: v }); };
  mine.on_load = () => log("stream page loaded", mine.url?.href);
  mine.on_ready = () => { if (pf === mine) { clearTimeout(watchdog); $("#overlay").hidden = true; } };
  watchdog = setTimeout(() => {
    if (pf === mine) showOverlay("This is taking a while. The server may be busy or blocked.", { error: true });
  }, 45000);

  try {
    await mine.navigate_to(url);
  } catch (e) {
    console.error(e);
    if (pf === mine) showOverlay(`Could not start the stream: ${e.message || e}`, { error: true });
  }
}

$("#back").addEventListener("click", closeStage);
$("#retry").addEventListener("click", () => { if (lastApp) launch(lastApp); });
$("#fs").addEventListener("click", () => { const el = $("#stage"); (document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen?.())?.catch?.(() => {}); });
$("#direct").addEventListener("click", () => { const u = $("#launch").textContent; if (u) window.open(u, "_blank"); });

try {
  proxy = await createProxy({ log, say });
  say("Loading store…");
  const r = await proxy.fetch(storeUrl(customer, Date.now()));
  if (!r.ok) throw new Error(`store.json HTTP ${r.status}`);
  store = await r.json();
  say("");
  render();
} catch (e) {
  say(`Issue while loading store from customer ${customer}: ${e.message || e}`);
  console.error(e);
}
