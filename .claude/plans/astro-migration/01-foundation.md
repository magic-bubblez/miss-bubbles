# 01 — Foundation

**Goal:** Astro project skeleton every page builds on: config, constants, SEO head, layouts, shared CSS,
theme script, robots, redirects, 404, favicon. After this plan, `npx astro build` succeeds and emits
`404.html`, `robots.txt`, `sitemap-index.xml`.

**Working dir:** `/Users/bubbles/Desktop/bubbles-portfolio`. Node ≥ 22.23.4 locally (v25 present).
Astro 7.4.14 is already installed. Read `node_modules/astro/dist/types/public/config.d.ts` if an
option name below fails type-checking — do not guess alternatives; BLOCK if unclear.

## Files owned
`package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`,
`src/consts.ts`, `src/lib/format.ts`, `src/lib/url.ts`, `src/lib/jsonld.ts`,
`src/components/Seo.astro`, `src/components/Nav.astro`, `src/components/Footer.astro`,
`src/layouts/Base.astro`, `src/layouts/Site.astro`, `src/styles/shared.css`,
`src/pages/404.astro`, `src/pages/robots.txt.ts`,
`public/theme.js`, `public/_redirects`, `public/robots.txt` (delete), `public/responsive.css` (delete),
`public/favicon.png`, `public/apple-touch-icon.png`.

## Task 1 — package.json + deps
1. `npm install @astrojs/markdown-remark` (provides `unified()`).
2. Edit `package.json`:
   - `"type": "module"`
   - `"scripts": { "dev": "astro dev", "build": "astro build", "preview": "astro preview" }`
   - `"engines": { "node": ">=22.23.4" }`
   - Remove `gray-matter` and `marked` from dependencies, then `npm install` to sync the lockfile.
   - Keep: `astro`, `@astrojs/sitemap`, `@astrojs/rss`, `@astrojs/markdown-remark`, `remark-breaks`.
3. `.gitignore` add lines: `dist/`, `.astro/`.

## Task 2 — tsconfig.json
```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

## Task 3 — src/consts.ts (single source of site facts)
```ts
export const SITE = {
  url: 'https://miss-bubbles.pages.dev',
  name: 'ms. bubbles',
  author: 'Ritvika Mishra',
  description:
    'Ritvika Mishra (ms. bubbles) — backend & systems: agents, operating systems, databases and distributed systems. Write-ups, projects and little experiments.',
  locale: 'en_US',
  lang: 'en',
  defaultImage: '/images/bubbles.png',
  defaultImageAlt: 'ms. bubbles — a chibi girl with cat-ear headphones',
} as const;

export const SOCIALS = {
  email: 'mailto:ritvika780@gmail.com',
  github: 'https://github.com/magic-bubblez',
  linkedin: 'https://www.linkedin.com/in/miss-bubbles/',
  x: 'https://x.com/magic_bubblez',
  youtube: 'https://www.youtube.com/@magic_bubblez',
} as const;

export const ROUTES = {
  home: '/',
  projects: '/projects',
  writing: '/writing',
  work: '/work',
  archive: '/archive',
  collections: '/collections',
  rss: '/rss.xml',
  blogPost: (slug: string) => `/blog/${slug}`,
  writingCategory: (category: Category) => `/writing?cat=${category}`,
} as const;

export const NAV_ITEMS = [
  { key: 'about', label: 'about', href: ROUTES.home },
  { key: 'projects', label: 'projects', href: ROUTES.projects },
  { key: 'writing', label: 'writing', href: ROUTES.writing },
  { key: 'work', label: 'work', href: ROUTES.work },
  { key: 'archive', label: 'archive', href: ROUTES.archive },
  { key: 'collections', label: 'collections', href: ROUTES.collections },
] as const;
export type NavKey = (typeof NAV_ITEMS)[number]['key'];

// Order = order of filter pills on /writing.
export const CATEGORIES = ['notes', 'technical', 'thinking', 'observations'] as const;
export type Category = (typeof CATEGORIES)[number];

export const FONTS = {
  site: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
  collections:
    'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Instrument+Serif:ital@0;1&family=Courier+Prime:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap',
} as const;
```
(`Category` is used inside `ROUTES` before its declaration — that is fine for a type; if TS complains,
move the `CATEGORIES`/`Category` block above `ROUTES`.)

## Task 4 — src/lib helpers
`src/lib/format.ts`
```ts
/** YYYY-MM-DD, the date format shown everywhere on the site. */
export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);
```
`src/lib/url.ts`
```ts
import { SITE } from '../consts';
/** Absolute canonical URL for a path: no `.html`, no `/index`, no trailing slash (except root). */
export function canonicalUrl(pathname: string): string {
  let path = pathname.replace(/\.html$/, '').replace(/\/index$/, '');
  if (path.length > 1) path = path.replace(/\/$/, '');
  return new URL(path || '/', SITE.url).href;
}
export const absoluteUrl = (pathOrUrl: string): string => new URL(pathOrUrl, SITE.url).href;
```
`src/lib/jsonld.ts` — schema.org builders returning plain objects:
- `person()` → `{ '@type': 'Person', name: SITE.author, alternateName: SITE.name, url: SITE.url, image: absoluteUrl(SITE.defaultImage), sameAs: [SOCIALS.github, SOCIALS.linkedin, SOCIALS.x, SOCIALS.youtube] }`
- `website()` → `{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url, author: person() }`
- `profilePage()` → `{ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: person() }`
- `blogPosting({ title, description, url, published, image })` → `{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description, datePublished: published.toISOString(), url, mainEntityOfPage: url, image, author: person() }`
Export a type `JsonLd = Record<string, unknown>`.

## Task 5 — src/components/Seo.astro
Props:
```ts
export interface SeoProps {
  title?: string;            // omitted on home → `${SITE.author} · ${SITE.name}`
  description: string;
  image?: string;            // root path or absolute URL; default SITE.defaultImage
  imageAlt?: string;
  type?: 'website' | 'article';
  published?: Date;
  noindex?: boolean;
  jsonLd?: JsonLd | JsonLd[];
}
```
Renders, in order:
- `<title>`: `title ? \`${title} · ${SITE.name}\` : \`${SITE.author} · ${SITE.name}\``
- `<meta name="description">`, `<meta name="author" content={SITE.author}>`
- `<link rel="canonical" href={canonicalUrl(Astro.url.pathname)}>`
- `noindex` → `<meta name="robots" content="noindex">`
- Open Graph: `og:type`, `og:site_name` (SITE.name), `og:title` (same text as `<title>`), `og:description`,
  `og:url` (canonical), `og:image` (absoluteUrl), `og:image:alt`, `og:locale` (SITE.locale);
  `article:published_time` + `article:author` when `type === 'article'`.
- Twitter: `twitter:card` = `summary_large_image` if an explicit `image` was passed, else `summary`;
  `twitter:site`/`twitter:creator` = `@magic_bubblez` (derive from `SOCIALS.x` by taking the last path
  segment — no new literal), `twitter:title`, `twitter:description`, `twitter:image`.
- each JSON-LD object: `<script type="application/ld+json" set:html={JSON.stringify(obj)} />`

## Task 6 — Nav.astro and Footer.astro
- `Nav.astro`: prop `active?: NavKey`. Same markup as today, but links generated from `NAV_ITEMS`
  (`class:list={[{ on: item.key === active }]}`), logo links to `ROUTES.home`. Add
  `aria-current="page"` on the active link. Keep the theme-toggle and nav-menu buttons as they are.
- `Footer.astro`: keep current markup (X svg included). Replace every href with `SOCIALS.*`.
  Add `width="20" height="20"` and `loading="lazy"` to the three `<img>`. Copy text:
  `&copy; {SITE.name} &middot; {SITE.author}`.

## Task 7 — shared CSS
- `src/styles/shared.css` stays as-is, then append the full contents of `public/responsive.css`
  at the end (it must come after the nav rules). Delete `public/responsive.css`.
- Make sure no `overscroll-behavior` appears anywhere in `src/`.

## Task 8 — layouts
`src/layouts/Base.astro`
```ts
import Seo, { type SeoProps } from '../components/Seo.astro';
interface Props extends SeoProps { themed?: boolean; fontsHref?: string }
const { themed = true, fontsHref = FONTS.site, ...seo } = Astro.props;
```
```astro
<html lang={SITE.lang} data-theme={themed ? 'light' : undefined}>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <Seo {...seo} />
  <link rel="icon" type="image/png" href="/favicon.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="alternate" type="application/rss+xml" title={SITE.name} href={ROUTES.rss} />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href={fontsHref} />
  {themed && <script is:inline src="/theme.js"></script>}
  <slot name="head" />
</head>
<body><slot /></body>
</html>
```
`src/layouts/Site.astro` — the standard page chrome:
```ts
import '../styles/shared.css';
interface Props extends BaseProps { active?: NavKey }   // export BaseProps from Base.astro
```
```astro
<Base {...rest}>
  <slot name="head" slot="head" />
  <slot name="before" />          <!-- writing page puts its hidden filter radios here -->
  <div class="wrap">
    <Nav active={active} />
    <slot />
    <Footer />
  </div>
</Base>
```
Note for consumers (put this as a comment at the top of Site.astro): page CSS goes in
`<style is:global>` inside the page and contains only rules that differ from `shared.css`.

## Task 9 — public/theme.js
Edit `public/theme.js`: delete `readFromUrl()` and its use; initial theme is
`readFromStorage() || 'light'`. There must be no `tagLinks`, no `PARAM`, no `?t=` handling left.
Keep the nav-menu and toggle handlers unchanged.

## Task 10 — routes
- `src/pages/robots.txt.ts`:
  ```ts
  import type { APIRoute } from 'astro';
  import { SITE } from '../consts';
  export const GET: APIRoute = () =>
    new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', SITE.url).href}\n`,
      { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  ```
  Delete `public/robots.txt`.
- `src/pages/404.astro`: `Site` with `title="not found"`, description "This page doesn't exist.",
  `noindex`. Body: `<h1 class="page-title">lost?</h1>` and a line
  `<p>this page doesn't exist. try <a href={ROUTES.home}>home</a> or <a href={ROUTES.writing}>writing</a>.</p>`.
  Minimal page-local CSS for `.page-title` copied from the live projects page's `.page-title` rule.
- `public/_redirects` — replace the whole file with:
  ```
  /pages/blog/* /blog/:splat 301
  /pages/* /:splat 301
  ```
  (`/pages/writing.html` → `/writing.html` → Cloudflare strips `.html` → `/writing`.)

## Task 11 — astro.config.mjs
```js
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkBreaks from 'remark-breaks';
import { SITE } from './src/consts.ts';

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'never',
  build: { format: 'file' },
  compressHTML: true,
  integrations: [sitemap()],
  markdown: { processor: unified({ remarkPlugins: [remarkBreaks] }) },
});
```

## Task 12 — favicon
```
sips -Z 64  public/images/bubbles.png --out public/favicon.png
sips -Z 180 public/images/bubbles.png --out public/apple-touch-icon.png
```

## Verification
1. `npx astro build` exits 0.
2. `dist/404.html`, `dist/robots.txt`, `dist/sitemap-index.xml` exist.
3. `dist/404.html` contains: `<title>not found · ms. bubbles</title>`, a canonical link, `og:title`,
   `noindex`, the nav with 6 links, footer with 4 socials, `<script src="/theme.js">`.
4. `grep -rn "overscroll\|tagLinks\|t=d\|t=l" src public/theme.js` → no hits.
5. Do not delete `dist/` from other plans; do not commit.

Report: files created/changed, build output tail, any deviation.
