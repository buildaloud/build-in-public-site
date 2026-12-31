import { choiceTags, roles, topics } from '../../src/data/emails';
import type { PagesFunction } from './_shared';
import { jsonResponse } from './_shared';

type Env = { BUTTONDOWN_API_KEY?: string };

const API = 'https://api.buttondown.com/v1/subscribers';

const ALLOWED = new Set(choiceTags);

interface Body {
  email?: string;
  tags?: string[];
}

type Headers = Record<string, string>;
type NewSubscriber = { email_address: string; tags: string[]; ip_address?: string };

async function updateExisting(person: NewSubscriber, wanted: string[], headers: Headers): Promise<boolean> {
  const url = `${API}/${encodeURIComponent(person.email_address)}`;
  const existing = await fetch(url, { headers });
  if (!existing.ok) return false;
  const { tags = [], type } = (await existing.json()) as { tags?: string[]; type?: string };
  if (type === 'unsubscribed' && !(await confirmAgain(person, headers))) return false;
  if (!wanted.length) return true;
  const replaced = [roles, topics.map((t) => t.tag)].filter((group) => group.some((t) => wanted.includes(t))).flat();
  const kept = tags.filter((t) => !replaced.includes(t));
  const patch = await fetch(url, { method: 'PATCH', headers, body: JSON.stringify({ tags: [...kept, ...wanted] }) });
  return patch.ok;
}

async function confirmAgain(person: NewSubscriber, headers: Headers): Promise<boolean> {
  const res = await fetch(API, {
    method: 'POST',
    headers: { ...headers, 'X-Buttondown-Collision-Behavior': 'add' },
    body: JSON.stringify({ ...person, type: 'unactivated' }),
  });
  return res.ok;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const key = context.env.BUTTONDOWN_API_KEY;
  if (!key) return jsonResponse({ error: 'not configured' }, 503);

  const body = (await context.request.json().catch(() => null)) as Body | null;
  const email = body?.email?.trim().toLowerCase();
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return jsonResponse({ error: 'invalid email' }, 400);

  const headers = { Authorization: `Token ${key}`, 'Content-Type': 'application/json' };
  const wanted = (body?.tags ?? []).filter((t) => ALLOWED.has(t));
  // The visitor's real IP so Buttondown's firewall judges the subscriber, not
  // this proxy's datacenter IP (which its firewall blocks by default).
  const clientIp = context.request.headers.get('CF-Connecting-IP') ?? undefined;

  const person = { email_address: email, tags: ['web-signup', ...wanted], ip_address: clientIp };

  const res = await fetch(API, { method: 'POST', headers, body: JSON.stringify(person) });
  if (res.status === 201) return jsonResponse({ ok: true, created: true });
  const detail = await res.text();
  if (res.status === 400 && detail.includes('already')) {
    const saved = await updateExisting(person, wanted, headers);
    return saved ? jsonResponse({ ok: true, created: false }) : jsonResponse({ error: 'profile update failed' }, 502);
  }
  if (res.status === 400 && detail.includes('blocked')) return jsonResponse({ error: 'blocked by spam filter' }, 422);
  return jsonResponse({ error: 'subscribe failed' }, 502);
};
