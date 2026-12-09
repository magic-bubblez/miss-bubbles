# 02 — Blog: collection, posts, writing index, RSS, content fixes

**Depends on:** 01 (consts, lib, Site layout, astro.config with unified + remark-breaks).
**Goal:** every post in `content/*.md` builds to `/blog/<same-slug>` with full SEO; `/writing` lists
internal + external posts from data; `/rss.xml` exists; frontmatter and alt text are search-ready.

## Files owned
`content/` (moved away), `src/content/blog/**`, `src/content.config.ts`, `src/layouts/Post.astro`,
`src/pages/blog/[slug].astro`, `src/pages/writing.astro`, `src/pages/rss.xml.ts`,
`src/data/external-posts.ts`. Do not edit files owned by 01; BLOCK if you need to.

## Task 1 — move content
```
mkdir -p src/content
git mv content src/content/blog
```
Result: `src/content/blog/*.md` and `src/content/blog/images/**`. Relative image paths inside the
markdown (`images/...`) stay valid. Remove any `.DS_Store` under `src/content/blog`.

## Task 2 — src/content.config.ts
```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './consts';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(CATEGORIES),
      description: z.string().min(40).max(170),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
```
Entry ids must equal the current filenames without `.md` (e.g. `notes-1-db`, `on-lsp`). Verify after build.

## Task 3 — frontmatter fixes (in `src/content/blog/*.md`)
- Dates → zero-padded ISO: `write.md` `2026-10-6` → `2026-10-06`; `give-a-talk.md` `2026-10-3` →
  `2026-10-03`; `notes-3-misc.md` strip trailing spaces after `2026-08-25`.
- `description` is required (40–170 chars). Write one for every post that lacks one or whose
  description just repeats the title: `give-a-talk`, `write`, `notes-1-db`, `notes-1-misc`,
  `notes-2-misc`, `notes-3-misc`, `efficient-flowers-bloom`, `why-reason-doesnt-converge`.
  Rules: read the post first; one plain sentence saying what the reader learns or gets; the
  author's voice is lowercase-casual and direct; no hype words ("ultimate", "deep dive", "unlock",
  "journey"); 120–160 chars when possible; include the concrete topic words people would search
  (e.g. "database indexes", "write-ahead log", "public speaking"). Do not change existing good
  descriptions.
- Do not change titles.

## Task 4 — images: alt text, broken ref, covers
- `why-reason-doesnt-converge.md` references `images/why-reason-doesnt-converge/header.webp`, which
  does not exist (only `header.png`). Change the reference to `header.png`.
- Replace every meaningless alt (`alt text`, `header`, `landing-page`, `architecture`) with a real
  description. Open each image with the Read tool to see it. Alt = what the image shows in ≤ 120
  chars, lowercase-casual is fine, no "image of". Full list:
  `efficient-flowers-bloom` L7, `external-context-layer-for-ai-agents` L7 + L37,
  `how-to-spot-a-cognitively-dangerous-writing` L7, `notes-1-misc` L10, L17, L27,
  `the-shape-of-a-voice-controlled-agent` L7, `on-belief-in-god` L7, `on-lsp` L7,
  `why-reason-doesnt-converge` L7, `why-use-an-artifact-manager` L7.
- For every post whose body starts with a header image (line 7 above), add frontmatter
  `cover: ./images/<same path as the body image>` and `coverAlt: <same alt>`. The body image stays;
  cover is only used for social previews. Paths with spaces: quote the YAML value.

## Task 5 — src/layouts/Post.astro
Props: `{ entry: CollectionEntry<'blog'> }`. Uses `Site` with `active="writing"`.
- SEO: `title={data.title}`, `description={data.description}`, `type="article"`,
  `published={data.date}`, `image` = cover → `(await getImage({ src: data.cover, width: 1200, format: 'jpeg' })).src`
  (from `astro:assets`), `imageAlt={data.coverAlt}`; no cover → omit (Seo falls back to default).
  `jsonLd={blogPosting({ title, description, url: canonicalUrl(ROUTES.blogPost(entry.id)), published: data.date, image: absoluteUrl(imageOrDefault) })}`.
- Markup (keep the breadcrumb change from the working tree):
  ```astro
  <article class="post">
    <p class="post-meta">
      <time class="date" datetime={data.date.toISOString()}>{isoDate(data.date)}</time> &middot;
      <span class="crumbs"><a href={ROUTES.writing}>writing</a> &middot;
        <a href={ROUTES.writingCategory(data.category)} class="cat">{data.category}</a></span>
    </p>
    <h1 class="post-title">{data.title}</h1>
    <div class="post-body"><slot /></div>
  </article>
  ```
- CSS: `<style is:global>` containing, from the template in `scripts/build-blog.js` (working-tree
  version), ONLY the `.post`, `.post-meta*`, `.post-title`, `.post-body*` rules, plus:
  `.nav { margin-bottom: 48px; }` and `.post { margin-bottom: 72px; }`. Drop everything that
  `src/styles/shared.css` already covers (tokens, `*`, body, a, .wrap, nav, toggle, foot, socials,
  copy) and drop `overscroll-behavior`. `--card` and `--border-soft` already exist in shared tokens.

## Task 6 — src/pages/blog/[slug].astro
```astro
---
import { getCollection, render } from 'astro:content';
import Post from '../../layouts/Post.astro';
export async function getStaticPaths() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}
const { entry } = Astro.props;
const { Content } = await render(entry);
---
<Post entry={entry}><Content /></Post>
```

## Task 7 — src/data/external-posts.ts
The five Medium posts currently hand-listed after `<!-- AUTOMATED_BLOGS_END -->` in
`pages/writing.html`:
```ts
import type { Category } from '../consts';
export interface ExternalPost { title: string; date: string; category: Category; href: string }
export const EXTERNAL_POSTS: ExternalPost[] = [ /* 5 entries, exact titles/dates/categories/hrefs;
  strip the `?source=rss-...` tracking query from hrefs */ ];
```

## Task 8 — src/pages/writing.astro
- Data: internal posts (`getCollection`, non-draft) mapped to `{ title, date: Date, category, href: ROUTES.blogPost(id) }`
  + `EXTERNAL_POSTS` (date → `new Date`), merged and sorted by date desc.
  External links get `target="_blank" rel="noopener"`.
- Counts: total and per category, computed.
- Layout: `Site` with `active="writing"`, `title="writing"`, description:
  `"Essays and notes by Ritvika Mishra on backend systems, AI agents, databases and how to think and write clearly."`.
- Put the hidden radios in `slot="before"`: one for `all` (checked) then one per `CATEGORIES` item,
  ids `f-all`, `f-<category>`, `class="f"`, `name="filter"`, plus `aria-label` per radio.
- Page head + pills: same markup as `pages/writing.html`, generated from `CATEGORIES`.
  List: `<ul class="posts">` of `<li data-cat>` with `<time class="date" datetime>` and title link —
  same classes as today.
- CSS: copy `pages/writing.html` `<style>` into `<style is:global>`, minus what shared.css covers and
  minus `overscroll-behavior`. The per-category selector rules (old lines 261–297:
  `#f-x:checked~.wrap .posts li:not([data-cat="x"])` and the checked-pill label rules) must NOT be
  hand-written per category: generate them in frontmatter from `CATEGORIES` (+ `all` for the pill
  rule) into a string and emit with `<style is:global set:html={filterCss}></style>`. Keep the exact
  declarations the old rules used.
- Keep the `?cat=` preselect script as `<script is:inline>` (same code as the working tree).

## Task 9 — src/pages/rss.xml.ts
```ts
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE, ROUTES } from '../consts';
export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: SITE.name, description: SITE.description, site: context.site!,
    items: posts.map(({ id, data }) => ({
      title: data.title, description: data.description, pubDate: data.date,
      link: ROUTES.blogPost(id), categories: [data.category],
    })),
  });
}
```

## Verification
Build into a scratch dir (shared `.astro/` with sibling plans; retry once on a cache error):
`npx astro build --outDir /private/tmp/claude-501/s/803662829666/scratchpad/dist-02`
1. 15 files in `<out>/blog/*.html`, names = old slugs.
2. `on-lsp.html`: nav present with `writing` active; breadcrumb; canonical
   `https://miss-bubbles.pages.dev/blog/on-lsp`; `og:image` points at a processed jpeg; one
   `BlogPosting` JSON-LD; images have `width`/`height`/`loading="lazy"`; a single newline in the
   markdown renders as `<br>` (check a paragraph of `write.md` or `about-miss-bubbles.md`).
3. `writing.html` lists 20 posts, pill counts all 20 / notes 4 / technical 7 / thinking 6 /
   observations 3 (same as the old page). Filter pills toggle correctly (open the built page with
   `npx astro preview --outDir <out> --port 4322` and click, or inspect the generated CSS).
4. `rss.xml` valid, 15 items.
5. No `overscroll-behavior` in emitted CSS for these pages.
Report: list of descriptions and alt texts you wrote (the parent shows them to the owner), build tail.
