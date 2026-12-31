import { describe, expect, it } from 'vitest';
import { topicSummary } from './topics';

describe('topicSummary', () => {
  it('means everything when nothing is ticked', () => {
    expect(topicSummary([])).toBe('everything');
  });

  it('names the ticked topics in list order', () => {
    expect(topicSummary(['int-how-to', 'int-numbers'])).toBe('business progress, how-to posts');
  });

  it('means everything when every topic is ticked', () => {
    expect(topicSummary(['int-numbers', 'int-how-to', 'int-launches'])).toBe('everything');
  });
});
