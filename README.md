# N2I

Pulls the N2I superapp page from `minio-shared-ff.n2i-cache.xyz` so it can be studied.

## Pulling the site

Run the `pull-n2i` workflow (Actions tab, Run workflow). Inputs: start page (default is the `superapp/pages/master/index.html` URL with the `demo-microg` query), output folder (default `Site`), extra hosts to follow. Any host under `n2i-cache.xyz` is followed automatically.

It saves every text file it can reach into `Site/files/<host>/...` and writes `Site/index.tsv` (status per URL), `Site/urls.txt` and `Site/endpoints.tsv` (API-looking strings found in scripts), then commits the result.
