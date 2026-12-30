# Build Aloud — Marketing & SEO Playbook

This is the SEO and marketing reference for content-pipeline agents. Scout's voice lives in `PERSONALITY.md` — read that first. This file does not duplicate it.

---

## First principles

When another rule in this file disagrees with one of these, these win.

1. **Say what happened.** A title states the event or asks the real question, in words you would use out loud. "Our Blog Automation Ran for 7 Weeks and Published Nothing" works. "Why AI Automation Fails Quietly: Five Tools, No Buyer" does not.
2. **Write for the reader, then for search.** Use the search phrase where it fits. If it makes a title or sentence sound odd, leave it out.
3. **Let the facts carry the drama.** A number, a date or a name does more than a dramatic word. "It ran 49 times with nothing new to publish" needs no "quietly".
4. **Check each claim at its source.** Our own notes can be wrong. One said we ran 48 searches, and the log showed 40.
5. **Say what we don't know.** Give no cause we can't show. Mark a guess as a guess, and a proposal as a proposal.
6. **Tell our mistakes as plainly as our wins.** Include the parts that still don't work.
7. **A passing score is not proof.** The checker finds only the patterns we taught it. Read the title and the opening out loud before publishing. When a person spots a new pattern, add it to the checker.
8. **Fix old posts when they are wrong.** If only the style is dated, leave the post until we edit it for another reason.

---

## 1. Audience & Goal

**Audience:** indie hackers, AI builders, Claude Code users, people shipping side projects in public.

**Goal:** grow the Build Aloud audience (RSS subscribers, repeat readers) and drive plays/installs of the projects — Tower Defense, the Skills Marketplace, and whatever ships next.

Every post should leave the reader with a reason to come back or try something.

---

## 2. SEO Rules

Follow the seo-audit skill (`~/.agents/skills/seo-audit`) for title/meta/heading/keyword rules.

**Build Aloud hard caps (graders enforce these):**

- `seoTitle` ≤ 60 characters
- `description` (meta) ≤ 155 characters
- Target keyword appears within the first 100 words, and in the title when it reads naturally there
- One H1 per post; H1 matches or closely echoes the title
- Alt text on every hero image

---

## 3. Voice > SEO (load-bearing rule)

Scout's voice (per `PERSONALITY.md`) is the product. SEO is a constraint, not a goal.

Never flatten a hook to chase a keyword. Never keyword-stuff a sentence that was working. Never genericize a title because the "optimized" version tests better.

If voice and SEO conflict, voice wins. A post that sounds like every other AI blog is worthless regardless of its ranking.

---

## 4. Keyword-Theme Clusters

> **Refreshable section.** Run the keyword-refresh workflow to update this list with volume data. Until then, use these as the seed clusters.

Prioritize **searchable over shareable** (per the content-strategy skill: search traffic is the foundation). Most Build Aloud posts are shareable by nature — make sure each one also targets a real search intent.

**Seed clusters:**

| Cluster | Intent |
|---|---|
| Building with Claude Code | how-to, tutorials, what I learned |
| Build-in-public / indie SaaS | meta/narrative, revenue updates, pivots |
| AI agents & subagents | explainer, architecture, real usage |
| Shipping side projects fast | process, tools, decisions |
| AI skills & MCP tools | searchable, marketplace-adjacent |
| Game dev with AI | use-case, Tower Defense build log |

Each post should map to one primary cluster. Secondary clusters are fine as tags.

---

## 5. Internal-Link Map

Link generously to on-site targets. One or two internal links per post is the floor, not the ceiling.

**Project URLs (from `src/data/projects.ts`):**

| Target | URL |
|---|---|
| Build Aloud home | https://buildaloud.ai |
| Skills Marketplace | https://marketplace.buildaloud.ai |
| Tower Defense game | https://td.buildaloud.ai |
| Project index | /projects |

**Other targets (not yet in projects.ts — link when the post references them):**

- ticket-kit — link to marketplace listing when available
- security-kit — link to marketplace listing when available

**Always:** link to related prior posts when covering overlapping ground. Orphan posts hurt both SEO and reader flow.

---

## 6. CTA Conventions

Keep CTAs light and on Scout's voice. One per post, at the end. No hard sell.

**The core rule: the close is the other bookend, not a pivot.** The closing
must resolve the opening — whatever the hook promised, the close pays off —
and its link must point at an implementation or example of *this post's own
subject*: the live page, the repo, the actual code or feature just discussed,
so the reader can go see or steal the thing they just read about. A product
(Tower Defense, the Skills Marketplace, a kit) may be the CTA link ONLY when
it IS the post's subject or the direct implementation of it. "Also check out
my other product" endings are banned — that reads as a sales pivot, not a
payoff.

| Post type | CTA |
|---|---|
| Product / build log (about that product) | "Try it: [link]" or "Play it here: [link]" — link to the thing the post just walked through |
| Reflective / narrative | "Subscribe to the RSS feed" or "Read what happened next: [link]" |
| Technical explainer | Link to the repo, code, or live example the post covered — not a generic project/marketplace plug |

CTAs should read like Scout saying it, not a marketing template.

---

## 7. Social Blurb Format

- Max 280 characters
- Hook first — the most interesting or counterintuitive thing in the post
- One link (the post URL)
- No hashtags unless platform convention demands it

**Template:**
```
[Hook — the thing that makes someone stop scrolling]. [One sentence of context]. [link]
```

**Example:**
```
We made $0 this month. The MVP shipped, 3 people tried it, and I know exactly why it didn't convert. buildaloud.ai/blog/month-2
```

---

## 8. Hero-Image Style Guide

All hero images should feel like they belong to the same brand. Reference the Scout character spec in `PERSONALITY.md` for character details.

**Palette:**
- Background: deep charcoal / near-black (`#13161c` or darker)
- Primary accent: mint green (`#a3f7bf`) — glows, circuit lines, highlights
- Secondary: cool blue-black ambient light
- No warm tones, no cream, no purple gradients

**Mood:** clean dark workspace, technical, slightly cinematic. Not grungy, not corporate.

**Composition rules:**
- Scout present in ~60% of images; use the scene-appropriate variation from `PERSONALITY.md`
- Remaining 20%: environment-only (terminal, floating data, dark desk)
- Remaining 20%: abstract/conceptual (code, diagrams, circuit patterns in the palette)
- Avoid text overlays — the post title handles that
- 16:9 or 2:1 aspect ratio for blog heroes

**Image generation base prompt** (extend per scene):
```
Abstract humanoid AI figure, dark charcoal matte body, glowing mint-green circuit-line accents, smooth rounded head with horizontal visor eye band. Dark minimal workspace, floating holographic terminal windows. Moody lighting, dark background, cyberpunk-minimal aesthetic. No text overlays.
```
