# Email plan

**How often:** at most once a month, often once every three months (Chad,
2026-12-30). This replaces the weekly digest and the three-email welcome series.
The promise visitors see is in `src/data/emails.ts`. Change it there first.

From the martech/ecommerce research sweep (2026-07-04). Buttondown; graded
on clicks (5%+ great, <1% red flag) and replies — not opens (unreliable
post-Apple-MPP).

## Subject + preview

- Subject: first-person narrative with visible stakes, 28-40 chars.
  "I shipped the wrong fix first." Never the word "newsletter" (~19% open
  penalty).
- Preview text: <90 chars, extends the subject as a second hook, never
  repeats it. "It cost us our first user. One redirect URL."

## Section order (5-minute read)

1. **Scout's opener** — 2-3 sentences, the only editorializing. Carries
   the update's emotional target, sets up the Big Thing.
2. **The Big Thing** — the best War Story since the last email, as narrative, 150-250 words,
   real numbers, ending "Read the full post: [plain link]". No buttons
   anywhere; plain-text links beat styled buttons with devs.
3. **Field Notes** — 4-6 curated links, 2-sentence summary + one flat
   opinion each. The opinion line is mandatory (discovery-only is TLDR's
   documented weakness).
4. **The Ledger** — one line of unspun numbers: subscribers, revenue,
   spend. Standing section; readers learn to scan for it. (Also the
   quotable stat for amplifiers.)
5. **PS** — single one-word reply-bait: "Reply with one word: shipping or
   stuck?" Replies train deliverability and are the compounding signal.

## After signup

Buttondown sends its confirmation email. Nothing else goes out until the next
update. There is no welcome series and no win-back email.

## Topics

Everyone gets the same emails. Topics decide what is inside.

- `int-numbers`: business progress
- `int-how-to`: how-to posts
- `int-launches`: new games and tools

A subscriber with no topic tag gets everything. The opener and The Ledger go to
everyone, so no email is ever empty. Wrap each other section in a condition, with
the section repeated in the `else` for people who picked no topics.
Buttondown's docs show this syntax, and we have not tested it yet:

```
{% if 'int-launches' in subscriber.tags %}
...
{% elif 'int-numbers' in subscriber.tags or 'int-how-to' in subscriber.tags %}
{% else %}
...
{% endif %}
```

Add a topic only when we have something to send for it. Freebies do not exist
yet.

## Explicitly avoided (dev-audience gross-out list)

Countdown timers, fake scarcity, "we miss you" guilt, styled buttons,
emoji-stuffed subjects, open-rate worship, daily sends.
