export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    id: 'suzune',
    name: 'Suzune',
    description: 'Your ultimate guide for singing.',
    stack: ['Demucs', 'librosa', 'FastAPI', 'React'],
    links: [
      { label: 'link', href: 'https://suzuneai.vercel.app/' },
      { label: 'demo', href: 'https://lnkd.in/p/g_Kf_eqw' },
    ],
  },
  {
    id: 'meniscus',
    name: 'Meniscus',
    description:
      'an external context layer for AI agents - persistent memory, tool registries & session state, decoupled from the model.',
    stack: ['python', 'agents'],
    links: [
      { label: 'demo', href: 'https://magic-bubblez.github.io/meniscus/' },
      {
        label: 'blog',
        href: 'https://magic-bubblez.bearblog.dev/i-built-an-external-context-layer-for-ai-agents-most-of-it-already-exists-heres-what-doesnt/',
      },
    ],
  },
  {
    id: 'dummy-infra',
    name: 'Dummy Infra',
    description: 'a local aws cleanup simulation.',
    stack: ['LocalStack', 'terraform', 'aws'],
    links: [{ label: 'repo', href: 'https://github.com/magic-bubblez/dummy-infra' }],
  },
  {
    id: 'munshi',
    name: 'Munshi',
    description: 'a testbed for Indian bureautcratic agentic workflows (mvp) ',
    stack: ['FastMCP', 'LangGraph', 'FastAPI', 'vanilla js + tailwind CDN'],
    links: [
      { label: 'demo', href: 'https://munshi-alpha.vercel.app/' },
      { label: 'repo', href: 'https://github.com/magic-bubblez/munshi' },
    ],
  },
  {
    id: 'voice-agent',
    name: 'local voice-controlled agent',
    description:
      'say a command, it transcribes, understands intent & executes tools on your machine. runs entirely on-device. no cloud, no APIs.',
    stack: ['python', 'whisper', 'ollama'],
    links: [
      {
        label: 'demo',
        href: 'https://drive.google.com/file/d/1UhaDQwDeBv0v8JieB5jbk8k634iQ3hQV/view?usp=sharing',
      },
      { label: 'repo', href: 'https://github.com/magic-bubblez/local-voice-controlled-agent' },
    ],
  },
  {
    id: 'bublet',
    name: 'Bublet',
    description:
      'a link-hoarder app. Go backend + postgres on ec2, paired with a firefox extension for instant browser sync.',
    stack: ['go', 'postgres', 'ec2'],
    links: [
      { label: 'demo', href: 'https://bublet.app/' },
      { label: 'repo', href: 'https://github.com/magic-bubblez/link-hoarder' },
    ],
  },
  {
    id: 'bubblelan',
    name: 'BubbleLan',
    description:
      'a minimal interpreted programming language. recursive-descent parser, REPL, operator precedence, loops & conditionals.',
    stack: ['python', 'parser'],
    links: [
      { label: 'repo', href: 'https://github.com/magic-bubblez/BubbleLan' },
      {
        label: 'blog',
        href: 'https://medium.com/@ritvika780/what-it-takes-to-build-a-programming-language-60ebe8d84078',
      },
    ],
  },
  {
    id: 'go-programs',
    name: 'go-programs',
    description:
      'a growing collection of tiny Go tools & servers from scratch - cat, wc, parallel wc, web scraper (worker pool), TCP chat servers (echo + broadcast), race-condition demos.',
    stack: ['go', 'concurrency', 'systems'],
    links: [{ label: 'repo', href: 'https://github.com/magic-bubblez/go-programs' }],
  },
  {
    id: 'container',
    name: 'go-container',
    description:
      "a minimal linux container in go. namespaces, cgroups, chroot. mostly to understand docker's duct tape.",
    stack: ['go', 'linux'],
    links: [{ label: 'repo', href: 'https://github.com/magic-bubblez/go-container' }],
  },
  {
    id: 'hot',
    name: 'Is Your Code Hot?',
    description: '"hot or not" but for github repos. rate them head-to-head, elo-style.',
    stack: ['python', 'gh api'],
    links: [
      { label: 'demo', href: 'https://isyourcodehot.onrender.com/' },
      {
        label: 'blog',
        href: 'https://medium.com/@ritvika780/how-to-build-a-hot-or-not-for-github-48f22e562ab4',
      },
    ],
  },
  {
    id: 'chain',
    name: 'Chain of Trust',
    description: 'an ongoing, slightly stupid game about who-trusts-whom. still cooking.',
    stack: ['wip'],
    links: [{ label: 'demo', href: 'https://chainoftrust.onrender.com/' }],
  },
  {
    id: 'viz',
    name: 'music visualizer',
    description: 'tiny audio visualizer. matplotlib + fft. looks better than it has any right to.',
    stack: ['python', 'fft'],
    links: [{ label: 'repo', href: 'https://github.com/magic-bubblez/music_visualizer' }],
  },
  {
    id: 'url',
    name: 'url-shortener',
    description: 'a baby url shortener. nothing fancy, just a rite of passage.',
    stack: ['python'],
    links: [{ label: 'repo', href: 'https://github.com/magic-bubblez/url-shortener' }],
  },
  {
    id: 'snake',
    name: 'snake',
    description: 'the classic, hand-rolled in vanilla js. runs in the browser.',
    stack: ['js', 'canvas'],
    links: [{ label: 'play', href: 'https://magic-bubblez.github.io/snake-game/' }],
  },
  {
    id: 'drum',
    name: 'drumkit',
    description: 'a trashy stupid drumkit. not worth mentioning but here we are.',
    stack: ['js', 'audio'],
    links: [{ label: 'play', href: 'https://magic-bubblez.github.io/drumkit/' }],
  },
];
