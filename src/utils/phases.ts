import { phases, type Phase } from '../data/phases';

export function phaseOf(slug: string): Phase | undefined {
  return phases.find((phase) => phase.posts.some((p) => p.slug === slug));
}

export function whyRead(slug: string): string | undefined {
  return phaseOf(slug)?.posts.find((p) => p.slug === slug)?.why;
}

export function unsorted(slugs: string[]): string[] {
  return slugs.filter((slug) => !phaseOf(slug));
}
