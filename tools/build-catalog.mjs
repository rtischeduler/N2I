// Builds Assets/catalog.json from the captured Site/ store files, so the app never has to load
// N2I's store.json or superapp page at runtime. Run: node tools/build-catalog.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = "Site/files/minio-shared-ff.n2i-cache.xyz/superapp/pages/master";
const ICON_BASE = "https://minio-shared-ff.n2i-cache.xyz/superapp/pages/master";
const STREAM_PARAMS = new Set(["naturalOrientation", "forcedNaturalOrientation", "invertNaturalOrientation", "autofitOnConnect",
  "quotaBytes", "quotaMinSwaps", "compressUp", "workarounds", "jitterBufferMin", "jitterBufferMax", "jitterBufferTolerance", "jitterBufferFactor"]);

const games = [], hosts = {};
const customers = readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).sort((a, b) => (b.name === "n2i") - (a.name === "n2i"));
for (const customer of customers) {
  const file = join(ROOT, customer.name, "store.json");
  if (!existsSync(file)) continue;
  const store = JSON.parse(readFileSync(file, "utf8"));
  const alt = store.alternatives;
  for (const cat of store.categories || []) for (const app of cat.apps || []) {
    let u;
    try { u = new URL(app.href); } catch { continue; }
    const pkg = u.searchParams.get("deeplinksApp");
    if (!pkg) continue; // external pages (homepage, contact, other web games) are not streams
    const host = alt?.match ? alt.match.replace(/\\/g, "") : u.host;
    hosts[host] ||= { primary: host, mirrors: alt?.replace || [], pinger: alt?.pinger || `wss://${host}/api/pinger`, match: alt?.match || host };
    const params = {};
    for (const [k, v] of u.searchParams) if (STREAM_PARAMS.has(k)) params[k] = v;
    if (games.some((g) => g.label === app.label)) continue; // one entry per game, first (n2i) store wins
    games.push({
      id: `${customer.name}:${pkg}`, label: app.label, package: pkg, host,
      uri: u.searchParams.get("deeplinksURI") || "null://",
      icon: app.icon ? `${ICON_BASE}/${customer.name}/${app.icon}` : null,
      params,
    });
  }
}
writeFileSync("Assets/catalog.json", JSON.stringify({ generated: new Date().toISOString().slice(0, 10), hosts, games }, null, 2) + "\n");
console.log(`${games.length} games, ${Object.keys(hosts).length} hosts`);
