import { wireTopics } from './topics';
import { track } from './track';

async function post(email: string, tags: string[]): Promise<boolean> {
  try {
    const res = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, tags }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function subscribe(form: HTMLFormElement): Promise<void> {
  const place = form.dataset.place;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = button.textContent;
  const data = new FormData(form);
  track(`signup_submit_${place}`);
  button.disabled = true;
  button.textContent = 'Subscribing…';

  if (await post(String(data.get('email')), data.getAll('tag').map(String))) {
    track(`signup_ok_${place}`);
    const done = form.nextElementSibling as HTMLElement;
    done.hidden = false;
    done.focus();
    form.remove();
    return;
  }
  button.disabled = false;
  button.textContent = label;
  track(`signup_backup_${place}`);
  form.submit();
}

export function wireSubscribeForms(selector: string): void {
  for (const form of document.querySelectorAll<HTMLFormElement>(selector)) {
    wireTopics(form);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      void subscribe(form);
    });
  }
}
