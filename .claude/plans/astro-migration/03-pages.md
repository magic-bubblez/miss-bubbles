# 03 — Pages: home, projects, work, archive

**Depends on:** 01 (consts, Site layout, shared.css, jsonld helpers).
**Goal:** `/`, `/projects`, `/work`, `/archive` rebuilt as Astro pages that look the same as the
live site, with repeated markup driven by data and full SEO.

## Files owned
`src/pages/index.astro`, `src/pages/projects.astro`, `src/pages/work.astro`,
`src/pages/archive.astro`, `src/data/projects.ts`, `src/data/archive.ts`.
Read-only references: `index.html`, `pages/projects.html`, `pages/work.html`, `pages/archive.html`.
Do not edit files owned by 01; BLOCK if you need to.

## Common rules for every page
1. Use `Site` with the right `active` key, a `title` (except home) and the `description` given below.
2. Copy the page's `<style>` into `<style is:global>` in the page, then delete:
   - every rule/declaration that `src/styles/shared.css` already provides with the same values
     (tokens, `*`, `body`, `a`, `.wrap`, `.nav*`, `.theme-toggle`, `.toggle-icon`, `.foot`,
     `.socials*`, `.copy`);
   - every `overscroll-behavior` declaration;
   - anything already in the old `responsive.css` (now in shared.css).
   Keep page-specific rules and any rule whose values differ from shared.css (e.g. home's
   `.nav { margin-bottom: 20px }`).
3. Token overrides that differ from shared (home uses `--ink: #2a221a; --ink-soft: #4a3f30`) must be
   scoped to light mode only: `html[data-theme="light"] { ... }` — a bare `:root` override would
   beat the dark theme.
4. Remove `<nav>` and `<footer>` from the copied markup (Site renders them). All internal links use
   `ROUTES.*`; external social links use `SOCIALS.*`.
5. Markup inside the page body otherwise stays identical (same classes, same text, same order).
6. Every `<img>` gets `width`, `height` (intrinsic pixels; `sips -g pixelWidth -g pixelHeight <file>`),
   and `loading="lazy"` unless it is the first visible image on the page. Decorative images keep `alt=""`.

## Task 1 — src/pages/index.astro
- `Site active="about"`, no `title`, `description={SITE.description}`,
  `jsonLd={[website(), profilePage()]}`.
- Body: the `.about` block from `index.html`. Swap `images/panda-no.gif` for `/images/panda-no.webp`
  (animated webp, 118 KB vs 147 KB; 480×452), `alt=""`, `fetchpriority="high"`, no lazy.
- Add a visually-hidden `<h1 class="sr-only">{SITE.author} — ms. bubbles</h1>` as the first child of
  `.about` (the page has no h1 today; `.sr-only` is in shared.css).

## Task 2 — src/data/projects.ts + src/pages/projects.astro
```ts
export interface ProjectLink { label: string; href: string }
export interface Project { id: string; name: string; description: string; stack: string[]; links: ProjectLink[] }
export const PROJECTS: Project[] = [ /* all 15 pins from pages/projects.html, same order, exact text */ ];
```
- `description` is plain text; the old HTML used `&amp;` — store `&`.
- `stack` is the list of items separated by `·` in `.pin-stack`.
- Page renders each as the existing `<article class="pin" id>` markup; separators rendered as
  `<span class="sep">·</span>` between stack items. External links: `target="_blank" rel="noopener"`
  on all of them (some lacked it).
- `title="projects"`, description:
  `"Things Ritvika Mishra has built: Suzune, Meniscus, Bublet, a Linux container in Go, a toy programming language and more."`
- Head row (`h1.page-title` + kaomoji) and `.intro` stay as in the old page.

## Task 3 — src/pages/work.astro
- `title="work"`, description:
  `"Ritvika Mishra's work experience — backend infrastructure in Go at sdlc.works: cost engine, artifact manager, credential validator and audit logging."`
- Copy the body markup. Fix the unclosed `<p class="intro">` (close it after the link sentence).
- Single role, so no data file.

## Task 4 — src/data/archive.ts + src/pages/archive.astro
```ts
export interface ArchiveVideo { driveId: string; title: string; date?: string; description?: string; alt: string }
export const ARCHIVE_VIDEOS: ArchiveVideo[] = [ /* 5 entries from pages/archive.html, same order */ ];
export const driveViewUrl = (id: string) => `https://drive.google.com/file/d/${id}/view`;
export const driveThumbUrl = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w800`;
```
- The one entry with date `—` → omit `date`, render `—` when absent (same visible output).
- Render the existing `.vcard` markup from data, keeping the `onerror` fallback attribute and the
  inline SVGs. Thumbnail `<img>` gets `loading="lazy"` and `width="800" height="450"`.
- `title="archive"`, description:
  `"Demo videos and walkthroughs of Ritvika Mishra's projects — Suzune, Meniscus, Bublet and a local voice-controlled agent."`

## Verification
`npx astro build --outDir /private/tmp/claude-501/s/803662829666/scratchpad/dist-03`
(shared `.astro/` with sibling plans; retry once on a cache error).
1. `index.html`, `projects.html`, `work.html`, `archive.html` exist; each has one `<h1>`, a
   description, canonical (`https://miss-bubbles.pages.dev`, `/projects`, `/work`, `/archive`), OG tags.
2. Home has WebSite + ProfilePage JSON-LD; title `Ritvika Mishra · ms. bubbles`.
3. Projects page has 15 `.pin` articles; archive 5 `.vcard`.
4. No `overscroll-behavior`, no `?t=`, no `../` hrefs in the output.
5. Visual check: `npx astro preview --outDir <out> --port 4323`, then screenshot each page with
   headless Chrome at 1440×900 and 390×844 and compare with the live page
   (`https://miss-bubbles.pages.dev/` and `/pages/<name>.html`):
   ```
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
     --window-size=1440,900 --screenshot=<scratch>/new-projects-1440.png http://localhost:4323/projects
   ```
   Open both screenshots with the Read tool. Fix differences that come from the migration (spacing,
   colour, font). Stop the preview server when done.
Report: build tail, the screenshot paths, remaining visual differences.
