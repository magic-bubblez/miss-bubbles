# Astro migration + SEO — index

## Why
The site is six hand-written HTML pages (~3,700 lines) that each inline their own tokens, nav,
footer and theme CSS, plus a home-made blog generator (`scripts/build-blog.js`) that regex-edits
`pages/writing.html`. Values have drifted between copies, assets are stored 2–3×, and the site has
no SEO surface at all (no description, canonical, OG, sitemap, RSS, structured data, 404).

Two user-visible bugs are fixed along the way:
- `?t=l` / `?t=d` on every internal URL — `theme.js` `tagLinks()` appends it. Theme already lives in
  `localStorage` (same origin), so the param is dropped. Canonical tags cover old shared links.
- Trackpad swipe-back does not work — `overscroll-behavior: none` on `:root`/`body` disables
  Chrome's history swipe. Every `overscroll-behavior` declaration is removed.

## Outcome
An Astro 7 static site in `src/`, built to `dist/`, deployed by Cloudflare Pages at
`https://miss-bubbles.pages.dev` (the canonical host; one constant to change for a custom domain).
Clean URLs: `/`, `/projects`, `/writing`, `/work`, `/archive`, `/collections`, `/blog/<slug>`,
`/rss.xml`, `/sitemap-index.xml`, `/robots.txt`, real `/404`. Old `/pages/...` URLs 301 to the new ones.
Visual output must match the current live site (same look; nav restored on blog posts; the new
breadcrumb `date · writing · category` on posts is kept).

## Fixed decisions (do not revisit in implementation)
- Host/canonical: `SITE.url = 'https://miss-bubbles.pages.dev'` in `src/consts.ts`.
- `build.format: 'file'`, `trailingSlash: 'never'`, `compressHTML: true` (Astro 7's default `'jsx'`
  whitespace mode collapses spaces around inline elements — `true` is lossless).
- Markdown: `unified()` from `@astrojs/markdown-remark` with `remark-breaks` (posts rely on single
  newlines rendering as `<br>`; Sätteri has no hard-break option).
- No string literals for site facts: URLs, routes, nav items, socials, categories live in
  `src/consts.ts`; page content lists live in `src/data/*.ts`.
- Theme: blocking `<script is:inline src="/theme.js">` in `<head>` (prevents flash); no URL param.
- Collections page keeps its own always-dark design and does not load the shared site CSS.
- Do not commit, push, or touch Cloudflare/GitHub settings. The parent reports those steps to the user.

## Sub-plans
| id | file | scope |
|----|------|-------|
| 01 | [01-foundation.md](01-foundation.md) | deps, config, consts, layouts, Seo, shared CSS, theme.js, robots, redirects, 404, favicon |
| 02 | [02-blog.md](02-blog.md) | content collection, post layout + route, writing index, RSS, frontmatter/alt fixes |
| 03 | [03-pages.md](03-pages.md) | index, projects, work, archive pages + their data files |
| 04 | [04-collections.md](04-collections.md) | collections page + data file |
| 05 | [05-cleanup-verify.md](05-cleanup-verify.md) | delete legacy files, CI, full build + link check + screenshots |

## Execution dependency graph
```
layer 1:            [01-foundation]
                    /      |       \
layer 2:   [02-blog]  [03-pages]  [04-collections]     (concurrent; disjoint files)
                    \      |       /
layer 3:            [05-cleanup-verify]
```
File ownership in layer 2 is disjoint: 02 owns `src/content*`, `src/layouts/Post.astro`,
`src/pages/blog/**`, `src/pages/writing.astro`, `src/pages/rss.xml.ts`, `src/data/external-posts.ts`,
`content/` (moves it). 03 owns `src/pages/{index,projects,work,archive}.astro`,
`src/data/{projects,archive}.ts`. 04 owns `src/pages/collections.astro`, `src/data/collections.ts`,
`public/images/anime-girl.webp`. Nobody in layer 2 edits files created in 01 — if one needs a change
there, BLOCK.

Layer-2 builds share `.astro/`: build with `npx astro build --outDir <scratch dir>`; if a build fails
with a cache/lock error rather than a code error, retry once.

## Old-site reference for visual parity
The live site is the reference: `https://miss-bubbles.pages.dev/` and `/pages/<name>.html`,
`/pages/blog/<slug>.html`. The legacy source files stay in the repo until sub-plan 05.
