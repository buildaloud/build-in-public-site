export type EventCount = { name: string; count: number };

export type VisitorActions = {
  guesses: Record<string, number>;
  who: Record<string, number>;
  signups: { submit: number; ok: number; backup: number };
};

export function shapeVisitorActions(events: EventCount[]): VisitorActions {
  const total = (prefix: string) =>
    events.filter((e) => e.name.startsWith(prefix)).reduce((sum, e) => sum + e.count, 0);
  const byAnswer = (prefix: string) =>
    Object.fromEntries(events.filter((e) => e.name.startsWith(prefix)).map((e) => [e.name.slice(prefix.length), e.count]));
  return {
    guesses: byAnswer('guess_'),
    who: byAnswer('who_'),
    signups: { submit: total('signup_submit_'), ok: total('signup_ok_'), backup: total('signup_backup_') },
  };
}

type EventRow = { dimensionValues: { value: string }[]; metricValues: { value: string }[] };

const startsWith = (value: string) => ({
  filter: { fieldName: 'eventName', stringFilter: { matchType: 'BEGINS_WITH', value } },
});

export async function fetchVisitorEvents(bearer: string, propertyId: string, startDate: string): Promise<EventCount[]> {
  const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${bearer}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      dateRanges: [{ startDate, endDate: 'today' }],
      dimensions: [{ name: 'eventName' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: { orGroup: { expressions: [startsWith('guess_'), startsWith('who_'), startsWith('signup_')] } },
    }),
  });
  if (!res.ok) throw new Error(`GA4 API ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = (await res.json()) as { rows?: EventRow[] };
  return (data.rows ?? []).map((r) => ({ name: r.dimensionValues[0].value, count: Number(r.metricValues[0].value) }));
}
