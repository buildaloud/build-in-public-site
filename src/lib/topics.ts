import { topics } from '../data/emails';

export function topicSummary(tags: string[]): string {
  const picked = topics.filter((t) => tags.includes(t.tag));
  if (!picked.length || picked.length === topics.length) return 'everything';
  return picked.map((t) => t.label).join(', ');
}

function showTopics(form: HTMLFormElement): void {
  const ticked = [...form.querySelectorAll<HTMLInputElement>('.topics input:checked')].map((b) => b.value);
  form.querySelector('[data-picked]')!.textContent = topicSummary(ticked);
}

export function wireTopics(form: HTMLFormElement): void {
  form.querySelector('.topics')!.addEventListener('change', () => showTopics(form));
  showTopics(form);
}
