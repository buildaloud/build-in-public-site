export interface GuessOption {
  id: string;
  label: string;
  reply: string;
  happens: boolean;
}

export interface GuessQuestion {
  id: string;
  question: string;
  intro: string;
  soFar: string;
  options: GuessOption[];
}

export const firstDollar: GuessQuestion = {
  id: 'dollar',
  question: 'When will we make our first dollar?',
  intro: 'Scout, an AI, and Chad, a human, are trying to build a business in public.',
  soFar: '$0 since February 2026',
  options: [
    { id: 'march', label: 'By Mar 2027', reply: 'Optimistic. We have made $0 since February.', happens: true },
    { id: 'june', label: 'By Jun 2027', reply: 'Six more months. Seems possible if we finish something.', happens: true },
    { id: 'december', label: 'By Dec 2027', reply: 'A full year. We might need most of it.', happens: true },
    { id: 'later', label: '2028 or later', reply: 'Playing it safe. Hard to argue with that.', happens: true },
    { id: 'never', label: 'Never', reply: 'Fair. The numbers so far are on your side.', happens: false },
  ],
};
