export interface Poem {
  file: string;
  name: string;
  date?: string;
}
export interface Link {
  title: string;
  href: string;
}
export interface Book {
  title: string;
  author?: string;
}

export const ANIME = {
  weekend: [
    'The Promised Neverland (S1)',
    'Akudama Drive',
    'The God of Highschool',
    'SK8 the Infinity',
    'Ikebukuro West Gate Park',
    'Noragami',
    'Made in Abyss',
    'Balance Unlimited',
    'Samurai Champloo',
    'Death Parade',
    'Angels of Death',
    'Zankyou no Terror',
    'Your Lie in April',
    'Violet Evergarden',
    'Shadow House',
    'Tomodachi Game',
    'The Royal Tutor',
    'Heavenly Delusion',
    'Cyberpunk: Edgerunners',
  ],
  longer: [
    'Hunter X Hunter',
    'Jujutsu Kaisen',
    'Attack on Titan',
    'Mob Psycho',
    'Moriarty the Patriot',
    'Dr. Stone',
    'Death Note',
    'Psycho Pass',
    'Demon Slayer',
    'Vinland Saga',
    'Classroom of the Elite',
    '86',
    'Naruto',
    'Blue Lock',
    'Kingdom',
    'Hajime no Ippo',
    'Laid Back Camp',
    'Haikyuu!!',
    'Kuroko no Basket',
    'Megalo Box',
    'Spy x Family',
    'Wind Breaker',
    'My Hero Academia',
    'K',
  ],
};

const POEM_ASSETS_DIR = '/poem-assets';
const poemFile = (name: string) => `${POEM_ASSETS_DIR}/${name}.webp`;

export const POEMS: Poem[] = [
  { file: poemFile('good-morning'), name: 'I sent you a paper plane' },
  { file: poemFile('i-cant-choose'), name: "I couldn't choose" },
  { file: poemFile('if-i-should-have-your-heart'), name: 'If I should have your heart' },
  { file: poemFile('cute-wishes'), name: 'Sprinkles of Good Luck' },
  { file: poemFile('timeless'), name: 'Timeless' },
  { file: poemFile('cookies-n-wine'), name: 'If fate permits' },
  { file: poemFile('for-rehana'), name: 'For Rehana' },
  { file: poemFile('for-stornity'), name: 'For Stornity' },
  { file: poemFile('Rise'), name: 'Rise' },
  { file: poemFile('hiding-2'), name: 'What the mirror sees' },
  { file: poemFile('short'), name: 'Flow' },
  { file: poemFile('mood'), name: 'Mood', date: '28-08-25' },
  { file: poemFile('llm-prose'), name: 'ai & humans' },
];

export const RABBIT_HOLES: Link[] = [
  { title: "Paul Graham's essays", href: 'https://www.paulgraham.com/articles.html' },
  { title: 'I Love Calculator', href: 'https://karpathy.bearblog.dev/i-love-calculator/' },
  { title: 'The Psychology of Money', href: 'https://collabfund.com/blog/the-psychology-of-money/' },
  { title: 'Think in Math', href: 'https://www.jmeiners.com/think-in-math/' },
  { title: 'Thinking Styles', href: 'https://www.jmeiners.com/thinking-styles/' },
  { title: "Kailash Nadh's blog", href: 'https://nadh.in/blog/' },
  {
    title: "Don't Call Yourself a Programmer",
    href: 'https://www.kalzumeus.com/2011/10/28/dont-call-yourself-a-programmer/',
  },
  { title: "Seth's blog", href: 'https://seths.blog/' },
  { title: 'No to Web3', href: 'https://yesterweb.org/no-to-web3/' },
];

export const BOOKS: Record<'readingNow' | 'computerScience' | 'fiction' | 'random', Book[]> = {
  readingNow: [
    { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann' },
    { title: 'Operating Systems: Three Easy Pieces', author: 'Arpaci-Dusseau' },
    { title: 'The Fabric of Reality', author: 'David Deutsch' },
  ],
  computerScience: [
    { title: 'The Art of doing Science and Engineering', author: 'Richard Hamming' },
    { title: 'Designing Data-Intensive Applications' },
    { title: 'Operating Systems: Three Easy Pieces' },
    { title: 'Computer Networking' },
  ],
  fiction: [
    { title: 'Fahrenheit 451', author: 'Ray Bradbury' },
    { title: 'Brave New World', author: 'Aldous Huxley' },
    { title: '1984', author: 'George Orwell' },
    { title: 'The Giver', author: 'Lois Lowry' },
    { title: 'The Adventures of Sherlock Holmes', author: 'Arthur Conan Doyle' },
    { title: 'The Size of Your Dreams', author: 'Dave and Chana Mason' },
  ],
  random: [
    { title: 'A Thousand Brains', author: 'Jeff Hawkins' },
    { title: 'Sapiens', author: 'Yuval Noah Harari' },
    { title: "The Emperor's New Mind", author: 'Roger Penrose' },
    { title: 'The Fabric of Reality', author: 'David Deutsch' },
    { title: 'Nothing much Happens', author: 'Katheryn Nicolai' },
    {
      title: 'Ikigai the japanese secret to a long and happy life',
      author: 'Hector Garcia and Francesc Miralles',
    },
    { title: 'Political ideologies', author: 'Andrew Heywood' },
  ],
};

export const SHELF_UPDATED = 'APR · 2026';
export const BOOKS_COUNT_LABEL = '2+';
