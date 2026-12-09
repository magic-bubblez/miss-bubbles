export interface ArchiveVideo {
  driveId: string;
  title: string;
  date?: string;
  description?: string;
  alt: string;
}

export const ARCHIVE_VIDEOS: ArchiveVideo[] = [
  {
    driveId: '1Y8xrE9Mh2GlDyFFtDoVORtU7xXccDLDS',
    title: 'Suzune',
    date: '2026-09',
    description: 'project built at a local hackathon',
    alt: 'Suzune demo',
  },
  {
    driveId: '1sfIyKvTH2-Q1LcZ5_5sojKFa6lP8bSOi',
    title: 'Meniscus',
    date: '2026-08',
    description: 'memory layer for agents',
    alt: 'Meniscus demo',
  },
  {
    driveId: '1x6GB3En74AZfkLALGbYfgKZ0Mx0hUl0b',
    title: 'Bublet',
    date: '2026-03',
    description: 'a link hoarder app',
    alt: 'Bublet demo',
  },
  {
    driveId: '1UhaDQwDeBv0v8JieB5jbk8k634iQ3hQV',
    title: 'local voice controlled agent',
    date: '2026-04',
    alt: 'Local voice controlled agent demo',
  },
  {
    driveId: '10H45W-JpkTWemqHZnj8qZczv9Mfp9gAL',
    title: 'notes on disconnect b/w enterprises & agentic systems',
    description: 'exploring the gap between ai capability and enterprise adoption',
    alt: 'Notes on agents and enterprises',
  },
];

export const NO_DATE = '—';

export const driveViewUrl = (id: string) => `https://drive.google.com/file/d/${id}/view`;
export const driveThumbUrl = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w800`;
