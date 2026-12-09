# 04 — Collections page

**Depends on:** 01 (Base layout, consts).
**Goal:** `/collections` rebuilt in Astro with its own always-dark "old TV broadcast" design,
lists driven by data, same look as the live page.

## Files owned
`src/pages/collections.astro`, `src/data/collections.ts`, `public/images/anime-girl.webp`.
Reference: `pages/collections.html` (1,240 lines). Do not edit files owned by 01; BLOCK if needed.

## Task 1 — layout
Use `Base` directly (not `Site`): `themed={false}`, `fontsHref={FONTS.collections}`,
`title="collections"`, description:
`"Ritvika Mishra's shelves: anime worth a weekend, handwritten poems, favourite essays and the books on the nightstand."`
Do not import `shared.css`. The page's whole `<style>` goes into `<style is:global>` unchanged except:
delete every `overscroll-behavior` declaration.

## Task 2 — src/data/collections.ts
```ts
export interface Poem { file: string; name: string; date?: string }            // file = '/poem-assets/<x>.webp'
export interface Link { title: string; href: string }
export interface Book { title: string; author?: string }
export const ANIME = { weekend: string[]; longer: string[] }                    // 19 + 24 titles
export const POEMS: Poem[]                                                       // 13, same order
export const RABBIT_HOLES: Link[]                                                // 9
export const BOOKS = { readingNow: Book[]; computerScience: Book[]; fiction: Book[]; random: Book[] }
export const SHELF_UPDATED = 'APR · 2026';
export const BOOKS_COUNT_LABEL = '2+';                                           // shown as-is today
```
Exact text from the old page. Book list items in the columns are rendered today as
`<i>- Title (by Author)</i>`; store `title` and `author` separately and render the same visible
string `- {title} (by {author})` (or `- {title}` when no author). Fix the obvious typos only where the
old text has a missing space: `Mind(by` → `Mind (by`, `(byDavid` → `(by David`.

## Task 3 — src/pages/collections.astro
- Same body markup as the old page, generated from data:
  shelf counts = `ANIME.weekend.length + ANIME.longer.length`, `POEMS.length`, `RABBIT_HOLES.length`,
  and `BOOKS_COUNT_LABEL` for books (today: 43, 13, 9, 2+ — must match).
- The `.return-mark` link → `ROUTES.home`; the YouTube card → `SOCIALS.youtube`, display text derived
  from it (`@magic_bubblez` = last path segment).
- Poems: `<a href={poem.file} class="polaroid"><img src={poem.file} alt={`${poem.name} — handwritten poem`} loading="lazy" /> ...`
  The "Mood" poem shows its date with the existing inline-styled span; move that inline style into a
  class `.poem-date` in the page CSS.
- Fix the stray `>` text node and missing `</li>` in the fiction column (old line ~463).
- `bucket-gif`: convert and use webp:
  `gif2webp -q 70 -m 6 -mixed public/images/anime-girl.gif -o public/images/anime-girl.webp`
  then `<img src="/images/anime-girl.webp" alt="" class="bucket-gif" loading="lazy" width height>`.
  Report both file sizes.
- The fairy-light SVG and the right-deco stay verbatim.
- Each bucket currently uses `<h1 class="bucket-title">` (4 h1s). Keep the first (anime) as `h1`;
  change the other three to `<h2 class="bucket-title">` and make sure the CSS selector
  `.bucket-title` (not `h1.bucket-title`) styles them identically — adjust the selector if it is
  element-qualified.

## Verification
`npx astro build --outDir /private/tmp/claude-501/s/803662829666/scratchpad/dist-04`
(shared `.astro/` with sibling plans; retry once on a cache error).
1. `collections.html` exists, has description, canonical `https://miss-bubbles.pages.dev/collections`,
   no `data-theme` attribute, no `/theme.js`, no `shared.css` rules (e.g. no `.nav-logo`).
2. Counts 43 / 13 / 9 / 2+; 13 polaroids; 9 rabbit holes.
3. All 4 buckets switch when clicking shelves (preview: `npx astro preview --outDir <out> --port 4324`).
4. Screenshot at 1440×900 and 390×844 with headless Chrome (see 03 for the command) vs the live
   `https://miss-bubbles.pages.dev/pages/collections.html`; read both images and fix migration
   differences. Stop the preview server.
Report: build tail, screenshot paths, gif→webp sizes, remaining differences.
