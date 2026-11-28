// Every sibling module/data file is requested with the same ?v= this file was loaded with (cache buster).
const V = new URL(import.meta.url).search || `?v=${Date.now()}`;
const { createProxy } = await import(`./proxy.mjs${V}`);
const { pickServer } = await import(`./store.mjs${V}`);
const { Stream } = await import(`./n2i-client.mjs${V}`);

const $ = (s) => document.querySelector(s);
const flag = (k) => { try { return JSON.parse(localStorage.getItem(k) || "false"); } catch { return false; } };
const say = (t) => { $("#status").textContent = t; };

// ---- in-app log (so a failed launch is visible instead of a black screen) ----
const lines = [];
const log = (...a) => {
  const line = `${new Date().toLocaleTimeString()} ${a.map((x) => (typeof x === "string" ? x : (() => { try { return JSON.stringify(x); } catch { return String(x); } })())).join(" ")}`;
  lines.push(line); if (lines.length > 300) lines.shift();
  $("#log").textContent = lines.join("\n");
  console.log("[n2i]", ...a);
};
window.addEventListener("error", (e) => log("window error:", e.message));
window.addEventListener("unhandledrejection", (e) => log("unhandled:", e.reason?.message || String(e.reason)));

const BUILD = "5";
$("#build").textContent = `build ${BUILD}`;
log("build", BUILD);
let proxy, catalog, stream = null, current = null;
const bestByHost = {};

async function getImage(img, url) {
  try {
    const r = await proxy.fetch(url);
    if (r.ok) img.src = URL.createObjectURL(await r.blob());
  } catch (e) { log("icon failed", url, e?.message || e); }
}

function remember(game) {
  let list = [];
  try { list = JSON.parse(localStorage.getItem("lastPlayed") || "[]"); } catch {}
  list = [game.id, ...list.filter((id) => id !== game.id)].slice(0, 4);
  localStorage.setItem("lastPlayed", JSON.stringify(list));
}

function tile(game) {
  const li = document.createElement("li");
  li.tabIndex = 0;
  li.innerHTML = `<img alt=""><span></span>`;
  li.querySelector("span").textContent = game.label;
  if (game.icon) getImage(li.querySelector("img"), game.icon);
  li.addEventListener("click", () => launch(game));
  li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); launch(game); } });
  return li;
}

function section(label, games) {
  if (!games.length) return;
  const s = document.createElement("section");
  s.innerHTML = `<h2></h2><ul></ul>`;
  s.querySelector("h2").textContent = label;
  for (const g of games) s.querySelector("ul").appendChild(tile(g));
  $("#content").appendChild(s);
}

function render() {
  $("#content").innerHTML = "";
  let last = [];
  try { last = JSON.parse(localStorage.getItem("lastPlayed") || "[]"); } catch {}
  section("Jump back in", last.map((id) => catalog.games.find((g) => g.id === id)).filter(Boolean));
  section("All games", catalog.games);
}

// ---- stage ----
function overlay(text, { error = false, progress = null } = {}) {
  const o = $("#overlay");
  o.hidden = false;
  o.classList.toggle("error", error);
  $("#overlay-text").textContent = text;
  if (progress != null) $("#bar").style.width = `${Math.round(progress * 100)}%`;
  $("#retry").hidden = !error;
  $("#showlog").hidden = !error;
}

async function closeStage() {
  const s = stream; stream = null;
  if (s) await s.close();
  $("#stage").hidden = true;
  $("#overlay").hidden = true;
  $("#log").hidden = true;
  document.body.classList.remove("playing");
}

function candidates(game) {
  const h = catalog.hosts[game.host];
  const order = [bestByHost[game.host], h.primary, ...(h.mirrors || [])].filter(Boolean);
  return [...new Set(order)];
}

async function chooseServer(game) {
  const h = catalog.hosts[game.host];
  if (bestByHost[game.host] || !h?.mirrors?.length) return;
  overlay("Finding the fastest server…", { progress: 0.05 });
  const best = await pickServer({ match: h.match, replace: [h.primary, ...h.mirrors], pinger: h.pinger }, { WebSocketImpl: proxy.sandstone.libcurl.WebSocket });
  if (best) { bestByHost[game.host] = best.host; $("#server").textContent = `server: ${best.host} (${best.latency}ms)`; }
  else log("no server answered the ping; will try them in order");
}

async function launch(game) {
  current = game;
  await closeStage();
  $("#log").textContent = ""; lines.length = 0;
  $("#launch").textContent = game.package;
  remember(game);
  $("#stage-title").textContent = game.label;
  $("#stage").hidden = false;
  document.body.classList.add("playing");
  overlay(`Starting ${game.label}…`, { progress: 0.02 });

  const canvas = $("#n2i-canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const stage = $("#stage-view");
  const view = { width: Math.round(stage.clientWidth * dpr), height: Math.round(stage.clientHeight * dpr), density: 160 * dpr };

  await chooseServer(game);
  let lastErr;
  for (const host of candidates(game).slice(0, 3)) {
    const s = new Stream({ fetch: proxy.fetch, newFetch: proxy.newSession, WebSocketImpl: proxy.sandstone.libcurl.WebSocket, doc: document, log });
    stream = s;
    try {
      log("trying", host);
      await s.connect({
        host, game, canvas, view,
        onState: (text, p, kind) => {
          if (stream !== s) return;
          if (kind === "playing") $("#overlay").hidden = true;
          else if (kind === "disconnected") overlay("Disconnected from the stream.", { error: true });
          else overlay(`${text}…`, { progress: p });
        },
      });
      return;
    } catch (e) {
      lastErr = e;
      log(`failed on ${host}:`, e?.message || e);
      await s.close();
      if (stream !== s) return; // user went back
      delete bestByHost[game.host];
    }
  }
  overlay(`Could not start ${game.label}: ${lastErr?.message || lastErr}`, { error: true });
}

$("#back").addEventListener("click", closeStage);
$("#retry").addEventListener("click", () => current && launch(current));
$("#showlog").addEventListener("click", () => { $("#log").hidden = !$("#log").hidden; });
$("#fs").addEventListener("click", () => { const el = $("#stage"); (document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen?.())?.catch?.(() => {}); });
$("#st").checked = flag("status"); $("#gr").checked = flag("graph");

try {
  catalog = await (await fetch(`./Assets/catalog.json${V}`, { cache: "no-store" })).json();
  say("Loading proxy…");
  proxy = await createProxy({ log, say });
  say("");
  render();
} catch (e) {
  say(`Could not start: ${e.message || e}`);
  console.error(e);
}
