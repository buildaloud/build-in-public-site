import { describe, expect, it } from 'vitest';
import { choiceTags, topics } from './emails';
import { visitors } from './visitors';

describe('visitors', () => {
  it('only suggests topics and roles the server accepts', () => {
    const known = topics.map((t) => t.tag);
    for (const v of visitors) {
      expect(known).toEqual(expect.arrayContaining(v.topics));
      if (v.role) expect(choiceTags).toContain(v.role);
    }
  });

  it('has an answer for people none of the others fit', () => {
    expect(visitors.at(-1)?.id).toBe('other');
  });
});
