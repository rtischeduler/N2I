# N2I

Pulls the N2I superapp page from `minio-shared-ff.n2i-cache.xyz` so it can be studied.

## Pulling the site

Run the `pull-n2i` workflow (Actions tab, Run workflow). Inputs: start page (default is the `superapp/pages/master/index.html` URL with the `demo-microg` query), output folder (default `Site`), extra hosts to follow. Any host under `n2i-cache.xyz` is followed automatically.

It saves every text file it can reach into `Site/files/<host>/...` and writes `Site/index.tsv` (status per URL), `Site/urls.txt` and `Site/endpoints.tsv` (API-looking strings found in scripts), then commits the result.

## How the app connects (own client)

The app no longer loads N2I's superapp page, store.json or stream pages (those pages hide `<body>` until their own CSS loads, run in a rewritten iframe and went black). One app does everything:

- `Assets/catalog.json` is the game list, generated from the captured `Site/` store files by `node tools/build-catalog.mjs`.
- `Assets/n2i-client.mjs` talks to the stream backend directly: `POST /api/instance`, `POST /api/instance/<id>/start`, `GET <controller>/static/version`, then loads `libpip3d_client.js`, `pip3d_final.js` and `pip3d_audio_final.js` from the controller, calls `PIP3D.start` on our own `<canvas>` and sends the `APP` custom packet `{"cmd":"start","package":...,"uri":...}` to launch the game.
- HTTP goes through the proxy (`Assets/proxy.mjs`, Singuloxy over wisp) and pip3d's WebSocket is swapped for the proxy's WebSocket while it connects. Fastest mirror is picked with the pinger (`Assets/store.mjs`).
- If a launch fails it tries up to 3 servers, then shows the error with a Details button holding the connection log.

Note: the media path (WebRTC) may not be proxyable. If a stream connects but shows no video, check the Details log.

## Build

`index.html` plus `Assets/` is the app. `Assets/proxy.mjs`, `wisps.mjs` and `health.mjs` come from rtischeduler/DeepAI. The crawler workflow only refreshes `Site/`; re-run `node tools/build-catalog.mjs` after it.

Unit tests: `node --test test/*.test.mjs`
