import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { emails, topics } from '../data/emails';
import SubscribeForm from './SubscribeForm.astro';

const render = async (props: Record<string, unknown>) =>
  (await AstroContainer.create()).renderToString(SubscribeForm, { props });

describe('SubscribeForm', () => {
  it.each(['guess', 'side', 'post', 'phase'])('says what comes and how often in the %s box', async (place) => {
    const html = await render({ place });
    expect(html).toContain(emails.holds);
    expect(html.split(emails.howOften)).toHaveLength(3);
  });

  it('posts topics as Buttondown tags, with everything as the default', async () => {
    const html = await render({ place: 'side' });
    const [everything, ...boxes] = html.match(/<input type="checkbox"[^>]*>/g) ?? [];
    expect(everything).toContain('checked');
    expect(everything).not.toContain('name=');
    expect(boxes).toHaveLength(topics.length);
    for (const [i, { tag }] of topics.entries()) {
      expect(boxes[i]).toContain('name="tag"');
      expect(boxes[i]).toContain(`value="${tag}"`);
      expect(boxes[i]).not.toContain('checked');
    }
  });
});
