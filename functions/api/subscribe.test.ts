import { afterEach, describe, expect, it, vi } from 'vitest';
import { onRequestPost } from './subscribe';

const ENV = { BUTTONDOWN_API_KEY: 'key' };
const EMAIL = 'reader@example.com';

function post(body: unknown): Request {
  return new Request('https://buildaloud.ai/api/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '1.2.3.4' },
    body: JSON.stringify(body),
  });
}

function buttondownReplies(...responses: Response[]) {
  const mock = vi.fn();
  for (const res of responses) mock.mockResolvedValueOnce(res);
  vi.stubGlobal('fetch', mock);
  return mock;
}

afterEach(() => vi.unstubAllGlobals());

describe('subscribe', () => {
  it('creates the subscriber with the visitor IP', async () => {
    const mock = buttondownReplies(new Response('{}', { status: 201 }));
    const res = await onRequestPost({ request: post({ email: ` ${EMAIL.toUpperCase()} ` }), env: ENV });
    expect(await res.json()).toEqual({ ok: true, created: true });
    expect(JSON.parse(mock.mock.calls[0][1].body)).toEqual({ email_address: EMAIL, tags: ['web-signup'], ip_address: '1.2.3.4' });
  });

  it('accepts someone already on the list', async () => {
    buttondownReplies(new Response('already subscribed', { status: 400 }));
    const res = await onRequestPost({ request: post({ email: EMAIL }), env: ENV });
    expect(await res.json()).toEqual({ ok: true, created: false });
  });

  it.each([
    [401, 'bad key', 502],
    [400, 'blocked by firewall', 422],
  ])('fails on Buttondown %i so the form uses its backup', async (status, text, expected) => {
    buttondownReplies(new Response(text, { status }));
    const res = await onRequestPost({ request: post({ email: EMAIL }), env: ENV });
    expect(res.status).toBe(expected);
  });

  it('rejects a bad email and a missing key without calling Buttondown', async () => {
    const mock = buttondownReplies();
    expect((await onRequestPost({ request: post({ email: 'nope' }), env: ENV })).status).toBe(400);
    expect((await onRequestPost({ request: post({ email: EMAIL }), env: {} })).status).toBe(503);
    expect(mock).not.toHaveBeenCalled();
  });

  it('saves only known tags', async () => {
    const mock = buttondownReplies(new Response(JSON.stringify({ tags: ['web-signup'] })), new Response('{}'));
    await onRequestPost({ request: post({ email: EMAIL, tags: ['int-numbers', 'made-up'] }), env: ENV });
    expect(JSON.parse(mock.mock.calls[1][1].body)).toEqual({ tags: ['web-signup', 'int-numbers'] });
  });
});
