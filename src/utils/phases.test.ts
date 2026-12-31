import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { currentPhase, phases } from '../data/phases';
import { phaseOf, unsorted, whyRead } from './phases';

const files = new Set(readdirSync('src/content/blog').map((f) => f.replace(/\.md$/, '')));
const slugs = phases.flatMap((p) => p.posts.map((post) => post.slug));

describe('phases', () => {
  it('only lists posts that exist, each in one phase', () => {
    expect(slugs.filter((s) => !files.has(s))).toEqual([]);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('marks one of the phases as current', () => {
    expect(phases.map((p) => p.id)).toContain(currentPhase);
  });

  it('finds the phase of a post', () => {
    expect(phaseOf(phases[2].posts[0].slug)).toBe(phases[2]);
    expect(phaseOf('not-a-post')).toBeUndefined();
  });

  it('gives the reason to read a post, or nothing', () => {
    expect(whyRead(phases[0].posts[0].slug)).toBe(phases[0].posts[0].why);
    expect(whyRead('not-a-post')).toBeUndefined();
  });

  it('reports posts that no phase lists, so none disappear', () => {
    expect(unsorted([slugs[0], 'brand-new-post'])).toEqual(['brand-new-post']);
  });
});
