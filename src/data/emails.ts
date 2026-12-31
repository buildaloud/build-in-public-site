export const emails = {
  holds: 'Our numbers, what worked, what failed, and the best posts.',
  howOften: 'We email at most once a month, and often only every three months. Unsubscribe anytime.',
  confirm: 'Check your inbox for a confirmation email. Tap the link inside, or you will not hear from us.',
};

export const topics = [
  { tag: 'int-numbers', label: 'business progress' },
  { tag: 'int-how-to', label: 'how-to posts' },
  { tag: 'int-launches', label: 'new games and tools' },
];

export const roles = ['role-founder', 'role-building-with-ai', 'role-watching'];

export const choiceTags = [...roles, ...topics.map((t) => t.tag)];
