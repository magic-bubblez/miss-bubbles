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
  medium: 'https://medium.com/@ritvika780',
  youtube: 'https://www.youtube.com/@magic_bubblez',
} as const;

// Order = order of filter pills on /writing.
export const CATEGORIES = ['notes', 'technical', 'thinking', 'observations'] as const;
export type Category = (typeof CATEGORIES)[number];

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

export const FONTS = {
  site: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
  collections:
    'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Instrument+Serif:ital@0;1&family=Courier+Prime:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap',
} as const;
