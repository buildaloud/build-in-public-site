import { topics } from '../data/emails';

export function topicSummary(tags: string[]): string {
  const picked = topics.filter((t) => tags.includes(t.tag));
  if (!picked.length || picked.length === topics.length) return 'everything';
  return picked.map((t) => t.label).join(', ');
}

const tickedIn = (form: HTMLFormElement) => [...form.querySelectorAll<HTMLInputElement>('.topics [name="tag"]:checked')];

function showTopics(form: HTMLFormElement): void {
  const ticked = tickedIn(form).map((b) => b.value);
  form.querySelector<HTMLInputElement>('[data-everything]')!.checked = !ticked.length;
  form.querySelector('[data-picked]')!.textContent = topicSummary(ticked);
}

export function suggestTopics(form: HTMLFormElement, tags: string[]): void {
  if (form.dataset.chosen) return;
  for (const box of form.querySelectorAll<HTMLInputElement>('.topics [name="tag"]')) box.checked = tags.includes(box.value);
  showTopics(form);
}

export function wireTopics(form: HTMLFormElement): void {
  form.querySelector('[data-everything]')!.addEventListener('change', () => {
    for (const box of tickedIn(form)) box.checked = false;
  });
  form.querySelector('.topics')!.addEventListener('change', () => {
    form.dataset.chosen = 'yes';
    showTopics(form);
  });
  showTopics(form);
}
