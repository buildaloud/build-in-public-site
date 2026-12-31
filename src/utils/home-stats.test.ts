import { describe, expect, it } from 'vitest';
import { completeDays, freshDigest, siteSummary, topPosts } from './home-stats';
import type { PostStat } from '../../scripts/stats/post-stats';

const post = (pageviews: number): PostStat =>
  ({ clicks: 0, impressions: 0, ctr: 0, position: 0, pageviews }) as PostStat;

describe('completeDays', () => {
  const daily = [
    { date: '2026-12-29', pageViews: 9 },
    { date: '2026-12-30', pageViews: 0 },
  ];

  it('drops the day the snapshot was taken, because it is unfinished', () => {
    expect(completeDays(daily, '2026-12-30T05:32:31Z')).toEqual([daily[0]]);
  });

  it('returns nothing when there is no daily data', () => {
    expect(completeDays(undefined, '2026-12-30T05:32:31Z')).toEqual([]);
  });
});

describe('siteSummary', () => {
  it('reads whole-site figures', () => {
    expect(
      siteSummary({
        generatedAt: '2026-12-30T05:32:31Z',
        ga4: {
          available: true,
          metrics: { sessions: 106, totalUsers: 106, activeUsers: 106, screenPageViews: 108, engagementRate: 0.08, averageSessionDuration: 23.6 },
        },
        searchConsole: { available: true, clicks: 0, impressions: 6, ctr: 0, position: 5.5 },
        buttondown: { available: true, subscribers: 2 },
      }),
    ).toEqual({ views: 108, visitors: 106, visitSeconds: 23.6, shown: 6, clicks: 0, position: 5.5, subscribers: 2 });
  });

  it('is null for every source that did not pull', () => {
    expect(siteSummary({ generatedAt: '2026-12-30T05:32:31Z', ga4: { available: false } })).toEqual({
      views: null, visitors: null, visitSeconds: null, shown: null, clicks: null, position: null, subscribers: null,
    });
  });
});

describe('topPosts', () => {
  it('ranks by views, breaks ties by newest, and leaves out unread posts', () => {
    const byPost = { '2026-02-21-a': post(5), '2026-02-22-b': post(2), '2026-07-01-c': post(2), '2026-07-02-d': post(0) };
    expect(topPosts(byPost, 5).map((p) => p.slug)).toEqual(['2026-02-21-a', '2026-07-01-c', '2026-02-22-b']);
    expect(topPosts(byPost, 1)).toEqual([{ slug: '2026-02-21-a', views: 5 }]);
  });
});

describe('freshDigest', () => {
  const entries = [
    { asOf: '2026-07-20T15:00:00Z', paragraph: 'older' },
    { asOf: '2026-08-07T15:00:00Z', paragraph: 'newest' },
  ];

  it('picks the newest entry inside the window', () => {
    expect(freshDigest(entries, 30, Date.parse('2026-08-10T00:00:00Z'))?.paragraph).toBe('newest');
  });

  it('returns null once the newest entry is older than the window', () => {
    expect(freshDigest(entries, 30, Date.parse('2026-12-30T00:00:00Z'))).toBeNull();
  });

  it('ignores entries dated in the future', () => {
    expect(freshDigest(entries, 30, Date.parse('2026-07-21T00:00:00Z'))?.paragraph).toBe('older');
  });
});
