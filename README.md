# N2I

Pulls the N2I superapp page from `minio-shared-ff.n2i-cache.xyz` so it can be studied.

## Pulling the site

Run the `pull-n2i` workflow (Actions tab, Run workflow). Inputs: start page (default is the `superapp/pages/master/index.html` URL with the `demo-microg` query), output folder (default `Site`), extra hosts to follow. Any host under `n2i-cache.xyz` is followed automatically.

It saves every text file it can reach into `Site/files/<host>/...` and writes `Site/index.tsv` (status per URL), `Site/urls.txt` and `Site/endpoints.tsv` (API-looking strings found in scripts), then commits the result.

## How the next stream URL is found

The index bundle has no links to the stream pages. It loads `../<customer>/store.json` (relative to `assets/index-*.js`, so `pages/master/<customer>/store.json`), then for each app:

1. `alternatives.pinger` is opened as a websocket on every host in `alternatives.replace`, and the lowest latency host wins.
2. The app `href` has `alternatives.match` replaced by that host.
3. The launch URL adds `backOnDisconnected=true`, `disconnectedMessage=null`, `api={"back":false}`, `title=<label>` and the app's `options.searchParams`.

`Assets/store.mjs` ports this logic and is used by both the crawler (it seeds `store.json`, queues every launch URL and allows the hosts it finds, and writes `Site/streams.tsv`) and the build.

## Build

`index.html` plus `Assets/` is the reverse engineered superapp. `Assets/proxy.mjs`, `wisps.mjs` and `health.mjs` come from rtischeduler/DeepAI (Singuloxy over wisp), and every request goes through that proxy.

Unit tests: `node --test test/*.test.mjs`
