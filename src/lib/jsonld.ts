import { SITE, SOCIALS } from '../consts';
import { absoluteUrl } from './url';

export type JsonLd = Record<string, unknown>;

const SCHEMA_CONTEXT = 'https://schema.org';

export const person = (): JsonLd => ({
  '@type': 'Person',
  name: SITE.author,
  alternateName: SITE.name,
  url: SITE.url,
  image: absoluteUrl(SITE.defaultImage),
  sameAs: [SOCIALS.github, SOCIALS.linkedin, SOCIALS.x, SOCIALS.youtube],
});

export const website = (): JsonLd => ({
  '@context': SCHEMA_CONTEXT,
  '@type': 'WebSite',
  name: SITE.name,
  url: SITE.url,
  author: person(),
});

export const profilePage = (): JsonLd => ({
  '@context': SCHEMA_CONTEXT,
  '@type': 'ProfilePage',
  mainEntity: person(),
});

interface BlogPostingInput {
  title: string;
  description: string;
  url: string;
  published: Date;
  image: string;
}

export const blogPosting = ({ title, description, url, published, image }: BlogPostingInput): JsonLd => ({
  '@context': SCHEMA_CONTEXT,
  '@type': 'BlogPosting',
  headline: title,
  description,
  datePublished: published.toISOString(),
  url,
  mainEntityOfPage: url,
  image,
  author: person(),
});
