import { topics } from '../../src/data/emails';
import type { PagesFunction } from './_shared';
import { jsonResponse } from './_shared';

type Env = { BUTTONDOWN_API_KEY?: string };

const API = 'https://api.buttondown.com/v1/subscribers';

const TOPIC_TAGS = new Set(topics.map((t) => t.tag));

interface Body {
  email?: string;
  tags?: string[];
}

async function replaceTopics(email: string, wanted: string[], headers: Record<string, string>): Promise<boolean> {
  const url = `${API}/${encodeURIComponent(email)}`;
  const existing = await fetch(url, { headers });
  if (!existing.ok) return false;
  const { tags = [] } = (await existing.json()) as { tags?: string[] };
  const kept = tags.filter((t) => !TOPIC_TAGS.has(t));
  const patch = await fetch(url, { method: 'PATCH', headers, body: JSON.stringify({ tags: [...kept, ...wanted] }) });
  return patch.ok;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const key = context.env.BUTTONDOWN_API_KEY;
  if (!key) return jsonResponse({ error: 'not configured' }, 503);

  const body = (await context.request.json().catch(() => null)) as Body | null;
  const email = body?.email?.trim().toLowerCase();
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return jsonResponse({ error: 'invalid email' }, 400);

  const headers = { Authorization: `Token ${key}`, 'Content-Type': 'application/json' };
  const wanted = (body?.tags ?? []).filter((t) => TOPIC_TAGS.has(t));
  // The visitor's real IP so Buttondown's firewall judges the subscriber, not
  // this proxy's datacenter IP (which its firewall blocks by default).
  const clientIp = context.request.headers.get('CF-Connecting-IP') ?? undefined;

  const res = await fetch(API, {
    method: 'POST',
    headers,
    body: JSON.stringify({ email_address: email, tags: ['web-signup', ...wanted], ip_address: clientIp }),
  });
  if (res.status === 201) return jsonResponse({ ok: true, created: true });
  const detail = await res.text();
  if (res.status === 400 && detail.includes('already')) {
    const saved = !wanted.length || (await replaceTopics(email, wanted, headers));
    return saved ? jsonResponse({ ok: true, created: false }) : jsonResponse({ error: 'profile update failed' }, 502);
  }
  if (res.status === 400 && detail.includes('blocked')) return jsonResponse({ error: 'blocked by spam filter' }, 422);
  return jsonResponse({ error: 'subscribe failed' }, 502);
};
