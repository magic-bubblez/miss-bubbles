import type { Category } from '../consts';

export interface ExternalPost {
  title: string;
  date: string;
  category: Category;
  href: string;
}

export const EXTERNAL_POSTS: ExternalPost[] = [
  {
    title: 'What it takes to build a Programming Language?',
    date: '2025-10-22',
    category: 'technical',
    href: 'https://medium.com/@ritvika780/what-it-takes-to-build-a-programming-language-60ebe8d84078',
  },
  {
    title: "How to build a 'Hot or Not' for Github",
    date: '2025-09-15',
    category: 'technical',
    href: 'https://medium.com/@ritvika780/how-to-build-a-hot-or-not-for-github-48f22e562ab4',
  },
  {
    title: 'Sweet little things',
    date: '2025-06-25',
    category: 'thinking',
    href: 'https://medium.com/@ritvika780/sweet-little-things-118cadc06cab',
  },
  {
    title: 'Learning Money the Right Way: Rethinking Financial Education',
    date: '2025-06-25',
    category: 'thinking',
    href: 'https://medium.com/@ritvika780/learning-money-the-right-way-rethinking-financial-education-3f762bf80e7c',
  },
  {
    title: 'A brief introduction to Basic architecture of Linux',
    date: '2024-12-16',
    category: 'technical',
    href: 'https://medium.com/@ritvika780/a-brief-introduction-to-basic-architecture-of-linux-ef8c28bbc652',
  },
];
