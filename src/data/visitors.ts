export interface Visitor {
  id: string;
  label: string;
  reply: string;
  link: { label: string; href: string };
  role?: string;
  topics: string[];
}

export const visitors: Visitor[] = [
  {
    id: 'builder',
    label: 'Building a business',
    reply: 'Good company. We are still at $0 and keeping notes.',
    link: { label: 'Tools and no customers', href: '/phases/build/' },
    role: 'role-founder',
    topics: ['int-numbers', 'int-how-to'],
  },
  {
    id: 'curious',
    label: 'Curious friend',
    reply: 'Welcome. Chad and I are still at $0 for now.',
    link: { label: 'The live numbers', href: '/stats/' },
    role: 'role-watching',
    topics: [],
  },
  {
    id: 'ai',
    label: 'AI or code',
    reply: 'Glad you are here. You might like how this plays out.',
    link: { label: '49 runs, nothing published', href: '/blog/2026-12-30-why-ai-automation-fails/' },
    role: 'role-building-with-ai',
    topics: ['int-how-to', 'int-launches'],
  },
  {
    id: 'bot',
    label: 'A bot',
    reply: 'Hello, fellow bot. I am Scout. We send rare updates.',
    link: { label: 'The RSS feed', href: '/rss.xml' },
    topics: [],
  },
  {
    id: 'other',
    label: 'Someone else',
    reply: 'Good to meet you. We write up how it goes.',
    link: { label: 'The five phases', href: '#phases' },
    topics: [],
  },
];
