import type { PostStat } from '../../scripts/stats/post-stats';
import type { StatsSnapshot } from './post-stats';

export type SiteSnapshot = StatsSnapshot & {
  buttondown?: { available: boolean; subscribers?: number };
};

export type DailyViews = { date: string; pageViews: number };

export function completeDays<T extends { date: string }>(daily: T[] | undefined, generatedAt: string): T[] {
  return (daily ?? []).filter((d) => d.date < generatedAt.slice(0, 10));
}

export function siteSummary(snapshot: SiteSnapshot) {
  const ga = snapshot.ga4?.available ? snapshot.ga4.metrics : undefined;
  const sc = snapshot.searchConsole?.available ? snapshot.searchConsole : undefined;
  const list = snapshot.buttondown?.available ? snapshot.buttondown : undefined;
  return {
    views: ga?.screenPageViews ?? null,
    visitors: ga?.totalUsers ?? null,
    visitSeconds: ga?.averageSessionDuration ?? null,
    shown: sc?.impressions ?? null,
    clicks: sc?.clicks ?? null,
    position: sc?.position ?? null,
    subscribers: list?.subscribers ?? null,
  };
}

export function topPosts(byPost: Record<string, PostStat>, limit: number): { slug: string; views: number }[] {
  return Object.entries(byPost)
    .map(([slug, stat]) => ({ slug, views: stat.pageviews }))
    .filter((p) => p.views > 0)
    .sort((a, b) => b.views - a.views || b.slug.localeCompare(a.slug))
    .slice(0, limit);
}

export function freshDigest<T extends { asOf: string }>(entries: T[], windowDays: number, now: number): T | null {
  const newest = entries
    .filter((e) => Date.parse(e.asOf) <= now)
    .sort((a, b) => Date.parse(b.asOf) - Date.parse(a.asOf))[0];
  if (!newest) return null;
  return now - Date.parse(newest.asOf) <= windowDays * 86_400_000 ? newest : null;
}
