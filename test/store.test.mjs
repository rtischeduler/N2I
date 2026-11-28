import test from "node:test";
import assert from "node:assert/strict";
import { assetUrl, storeUrl, appsOf, applyServer, serverVariants, launchUrl, pickServer } from "../Assets/store.mjs";

const alt = { pinger: "wss://stream.example.net/ping", match: "stream\\.example\\.net", replace: ["a.example.net", "b.example.net"] };
const store = {
  alternatives: alt,
  carousel: { apps: [{ label: "Hot", href: "https://stream.example.net/p/hot", icon: "icons/hot.png" }] },
  categories: [{ apps: [{ label: "Hot", href: "https://stream.example.net/p/hot" }, { label: "Cool", href: "https://stream.example.net/p/cool", options: { searchParams: { quality: "hd", drop: null } } }] }],
};

test("asset and store urls follow the bundle's ../<customer>/ rule", () => {
  assert.equal(assetUrl("demo-microg", "store.json"), "https://minio-shared-ff.n2i-cache.xyz/superapp/pages/master/demo-microg/store.json");
  assert.equal(assetUrl(null, "icons/x.png"), "https://minio-shared-ff.n2i-cache.xyz/superapp/pages/master/n2i/icons/x.png");
  assert.ok(storeUrl("demo-microg", 5).endsWith("/demo-microg/store.json?id=5"));
});

test("appsOf dedupes carousel and category apps", () => {
  assert.deepEqual(appsOf(store).map((a) => a.label), ["Hot", "Cool"]);
});

test("applyServer / serverVariants swap the host with the match regex", () => {
  assert.equal(applyServer("https://stream.example.net/p/hot", alt, "a.example.net"), "https://a.example.net/p/hot");
  assert.equal(serverVariants("https://stream.example.net/p/hot", alt).length, 3);
});

test("launchUrl adds the same params the bundle adds", () => {
  const u = new URL(launchUrl("https://a.example.net/p/cool", store.categories[0].apps[1], { customer: "demo-microg" }));
  assert.equal(u.searchParams.get("backOnDisconnected"), "true");
  assert.equal(u.searchParams.get("disconnectedMessage"), "null");
  assert.equal(u.searchParams.get("api"), '{"back":false}');
  assert.equal(u.searchParams.get("title"), "Cool");
  assert.equal(u.searchParams.get("quality"), "hd");
  assert.equal(u.searchParams.has("drop"), false);
});

test("pickServer returns the lowest latency host", async () => {
  class FakeWS {
    constructor(url) {
      const lat = url.hostname.startsWith("a") ? 40 : 5;
      this.send = (d) => setTimeout(() => this.onmessage?.({ data: String(Number(d) - lat) }), 0);
      this.close = () => {};
      setTimeout(() => this.onopen?.(), 0);
    }
  }
  const best = await pickServer(alt, { WebSocketImpl: FakeWS, timeout: 500 });
  assert.equal(best.host, "b.example.net");
});
