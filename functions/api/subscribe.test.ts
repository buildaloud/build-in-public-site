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
    buttondownReplies(new Response('already subscribed', { status: 400 }), new Response(JSON.stringify({ type: 'regular' })));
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

  it('sends only known tags when it creates the subscriber', async () => {
    const mock = buttondownReplies(new Response('{}', { status: 201 }));
    await onRequestPost({ request: post({ email: EMAIL, tags: ['role-founder', 'int-numbers', 'made-up'] }), env: ENV });
    expect(mock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(mock.mock.calls[0][1].body).tags).toEqual(['web-signup', 'role-founder', 'int-numbers']);
  });

  it('swaps the old topics for the new ones when someone signs up again', async () => {
    const mock = buttondownReplies(
      new Response('already subscribed', { status: 400 }),
      new Response(JSON.stringify({ tags: ['web-signup', 'role-founder', 'int-numbers'] })),
      new Response('{}'),
    );
    const res = await onRequestPost({ request: post({ email: EMAIL, tags: ['int-launches'] }), env: ENV });
    expect(await res.json()).toEqual({ ok: true, created: false });
    expect(JSON.parse(mock.mock.calls[2][1].body)).toEqual({ tags: ['web-signup', 'role-founder', 'int-launches'] });
  });

  it('sends a new confirmation email to someone who had unsubscribed', async () => {
    const mock = buttondownReplies(
      new Response('already subscribed', { status: 400 }),
      new Response(JSON.stringify({ type: 'unsubscribed', tags: ['web-signup'] })),
      new Response('{}', { status: 201 }),
    );
    const res = await onRequestPost({ request: post({ email: EMAIL }), env: ENV });
    expect(await res.json()).toEqual({ ok: true, created: false });
    const [, request] = mock.mock.calls[2];
    expect(request.method).toBe('POST');
    expect(request.headers['X-Buttondown-Collision-Behavior']).toBe('add');
    expect(JSON.parse(request.body)).toEqual({ email_address: EMAIL, tags: ['web-signup'], ip_address: '1.2.3.4', type: 'unactivated' });
  });

  it('fails when the new topics cannot be saved, so the backup form carries them', async () => {
    buttondownReplies(new Response('already subscribed', { status: 400 }), new Response('', { status: 500 }));
    const res = await onRequestPost({ request: post({ email: EMAIL, tags: ['int-launches'] }), env: ENV });
    expect(res.status).toBe(502);
  });
});
