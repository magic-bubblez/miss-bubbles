# 05 — Cleanup, CI, full verification

**Depends on:** 02, 03, 04.
**Goal:** the repo contains only the Astro site; one clean `npm run build` produces a correct
`dist/`; legacy files are gone; CI builds on push.

## Task 0 — small fixes found in layer 2
- `src/layouts/Post.astro`: the `.nav { margin-bottom: 48px; }` override beats shared.css's phone
  rule (26px). Wrap that one rule in `@media (min-width: 641px) { ... }`.
- `src/content/blog/how-to-spot-a-cognitively-dangerous-writing.md` links to
  `https://magic-bubblez.github.io/miss-bubbles/pages/blog/on-lsp.html?t=d`; change it to `/blog/on-lsp`.
  Grep all posts for `github.io/miss-bubbles`, `pages.dev`, `/pages/blog/` and `?t=` and fix any
  other internal links the same way (to `/blog/<slug>` or the page route).

## Task 1 — delete legacy files (look before deleting; all are in git history)
First confirm duplicates are byte-identical:
`diff -rq images public/images` and `diff -rq poem-assets public/poem-assets` (ignore `.DS_Store`).
If anything differs, BLOCK and report the difference. Then:
```
git rm -r -q index.html pages theme.js responsive.css images poem-assets \
  scripts/build-blog.js scripts/fetch-images.py scripts/optimize-images.sh
rm -rf public/blog          # untracked copy of post images; posts now use src/content/blog/images
find . -name .DS_Store -not -path './node_modules/*' -delete
```
`content/` must already be gone (moved by 02). If `scripts/` is empty, remove it.
Keep everything under `public/images` and `public/poem-assets`.

## Task 2 — CI
Replace `.github/workflows/deploy.yml` with `.github/workflows/build.yml`. Cloudflare Pages deploys
the site; GitHub only checks the build (a second host would be duplicate content):
```yaml
name: build
on:
  push:
    branches: [main]
  pull_request:
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run build
```

## Task 3 — README
Replace README.md with: one line about the site + live URL (`SITE.url`), then
```
npm install
npm run dev       # http://localhost:4321
npm run build     # → dist/
```
and "write a post: add `src/content/blog/<slug>.md` with title, date, category, description".

## Task 4 — full build + checks
`rm -rf dist .astro && npm run build` → exit 0. Then, with a small Node script in the scratchpad
(`/private/tmp/claude-501/s/803662829666/scratchpad/check-dist.mjs`, takes the dist path as argv):
1. Expected files: `index.html projects.html writing.html work.html archive.html collections.html
   404.html robots.txt rss.xml sitemap-index.xml` + 15 `blog/*.html`.
2. Every html except 404 has exactly one `<title>`, one `meta[name=description]`, one canonical
   (absolute, `https://miss-bubbles.pages.dev/...`, no `.html`, no trailing slash), `og:title`,
   `og:image` (absolute), at least one `<h1>`.
3. Every internal `href`/`src` (starts with `/`, not `//`) resolves to a file in dist
   (`/x` → `x.html` or `x` or `x/index.html`; strip query/hash).
4. No `overscroll-behavior`, no `?t=`, no `t=l`/`t=d`, no `../` in any html/css.
5. The sitemap file(s) list exactly 21 URLs (6 pages + 15 posts; no 404), none ending in `.html`.
6. `robots.txt` sitemap line points to `https://miss-bubbles.pages.dev/sitemap-index.xml`.
Print a pass/fail table.

## Task 5 — screenshots for the owner
`npm run preview -- --port 4325` (background). Headless Chrome screenshots at 1440×900 and 390×844 of
`/`, `/projects`, `/writing`, `/work`, `/archive`, `/collections`, `/blog/on-lsp`, `/blog/write`,
`/nope` (404), into `/private/tmp/claude-501/s/803662829666/scratchpad/shots/`. Dark theme is not screenshot-verified (it lives in localStorage); say so in the report.
Read each screenshot and the matching live page screenshot; list visible differences. Stop the
preview server.

Report: deleted paths, check table, screenshot paths, differences, final `git status --short`.
Do not commit.
