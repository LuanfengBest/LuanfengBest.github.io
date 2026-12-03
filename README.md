# Luanfeng Wei · Portfolio

Public website mirror prepared for **https://luanfengbest.github.io/**.

The existing Cloudflare site remains the publishing source. This repository contains only publicly available pages and assets; the editor, drafts, model keys, conversation logs, database, and private source repository are not included.

## Publishing

Create the public repository `LuanfengBest/LuanfengBest.github.io`, push this checkout to `main`, and choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. Run **Actions → Sync and publish portfolio → Run workflow** for the first deployment.

## Text updates

Continue editing and publishing in the existing editor. The workflow checks the published site at minutes 17 and 47 of each hour, then deploys a fresh snapshot. GitHub may delay scheduled runs; updates are not instantaneous. Use **Run workflow** for an on-demand refresh. Failed exports leave the last successful Pages deployment available. GitHub can disable scheduled workflows after extended repository inactivity; check Actions if syncing stops.

## Features

- Bilingual pages, project links, photographs, animations, and navigation are served by GitHub Pages.
- Published text is embedded in each page; browsing does not depend on a visitor reaching `workers.dev`.
- The optional AI assistant continues using the existing Cloudflare backend and its rate limits. It may be unavailable on a network that blocks that backend; the portfolio remains readable.
- The private editor stays at its existing address. There is no editor or visitor login on the Pages mirror.

## Export checks

```sh
python3 -m unittest discover -s tests -v
python3 scripts/sync.py
```

The exporter uses only public HTTPS endpoints, validates its asset allowlist and CMS response, and refuses to publish if the content changes while it is downloading. It requires no account credentials or external packages. Add newly introduced public assets to `public-assets.json` when the website design changes.
