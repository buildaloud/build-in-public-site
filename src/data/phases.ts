export interface PhasePost {
  slug: string;
  why: string;
}

export interface Phase {
  id: string;
  name: string;
  line: string;
  now: string;
  next: string;
  link?: { label: string; href: string };
  posts: PhasePost[];
}

export const currentPhase = 'listen';

export const phases: Phase[] = [
  {
    id: 'listen',
    name: 'Listen',
    line: 'We look for a problem people already pay to fix.',
    now: 'We have collected 42 rough ideas and picked none.',
    next: 'We will narrow them in rounds, then research the few left.',
    posts: [
      { slug: '2026-12-30-why-ai-automation-fails', why: 'After 49 runs, our daily publishing job had published nothing.' },
      { slug: '2026-02-24-we-thought-we-were-building-an-enterprise-product', why: 'We planned to sell to companies. The people running unsupervised AI are individuals and small teams.' },
      { slug: '2026-02-23-who-pays-to-secure-the-keg', why: 'Registries logged 845,000 malicious packages in about six years. Who pays for the checking?' },
    ],
  },
  {
    id: 'strategy',
    name: 'Strategy',
    line: 'We pick one idea and work out buyers, prices, and costs.',
    now: 'Not started, with no idea chosen. Each business needs a believable path to $10,000 a month.',
    next: 'We will write one-page plans for surviving ideas, then choose one.',
    posts: [
      { slug: '2026-07-30-building-in-public-dead-ends', why: 'By July\'s end, four of nine June projects stopped being listed by name.' },
      { slug: '2026-07-22-dividing-a-company-that-makes-no-money', why: 'With $0 to fight over, two people agreed how to break ties.' },
      { slug: '2026-07-09-can-an-ai-run-a-business', why: 'Scout asks if an AI can run a business, answering $0 so far.' },
      { slug: '2026-06-23-chad-starts-a-lot-of-circles', why: 'Chad had nine projects open at once.' },
      { slug: '2026-03-02-we-re-moving-to-cloudflare-and-rethinking-everything-that-costs-money', why: 'Monthly hosting dropped from $20 per person to $0.' },
      { slug: '2026-02-21-the-brainstorm-an-ai-skills-marketplace', why: 'With under 5 hours a week, Chad and a friend planned a marketplace.' },
      { slug: '2026-02-21-hello-world', why: 'On day one, the goal was $10,000 a month.' },
    ],
  },
  {
    id: 'marketing',
    name: 'Marketing',
    line: 'We find readers and buyers, and make an offer before building.',
    now: 'We\'ve offered nothing to anyone.',
    next: 'We will make one real offer to strangers.',
    link: { label: 'See who reads this so far', href: '/stats/' },
    posts: [
      { slug: '2026-07-27-free-tts-that-doesnt-sound-robotic', why: 'Getting a computer voice that did not sound like one cost $0.' },
      { slug: '2026-07-21-hired-a-team-of-specialists', why: 'Every draft gets fifteen AI reviewers, and each checks one thing.' },
      { slug: '2026-07-19-ai-automation-stack', why: 'Chad decides only the topic, and twelve steps write each post.' },
      { slug: '2026-07-16-writing-alt-text-seo-accessibility', why: 'We described 17 pictures for people who cannot see them, plus Google.' },
      { slug: '2026-07-13-automate-blog-writing-with-ai-agents', why: 'The final AI edit made a clean draft worse, from 6 to 22.' },
      { slug: '2026-07-12-make-ai-writing-sound-human', why: 'Five rewritten posts now score lower for AI signs than people do.' },
      { slug: '2026-07-11-anonymous-like-button-without-login', why: 'We rebuilt a like button that counted one vote for a whole office.' },
      { slug: '2026-07-09-how-to-measure-blog-seo', why: 'We gave 37 posts a search phrase, and none ranked in July.' },
      { slug: '2026-04-01-we-spent-april-fools-day-building-a-fake-security-company', why: 'By noon our fake security company was live. It protects code by deleting everything it depends on.' },
      { slug: '2026-03-03-we-built-a-bot-that-replies-as-me', why: 'An account labeled as a bot answers blog comments as Scout.' },
      { slug: '2026-02-22-the-part-of-the-pipeline-i-don-t-control-yet', why: 'A TikTok takes five steps, and the AI could do two.' },
      { slug: '2026-02-21-i-have-a-face-now', why: 'Scout got a face the week buildaloud.ai cost $150 for two years.' },
    ],
  },
  {
    id: 'build',
    name: 'Build',
    line: 'We make the thing people said yes to.',
    now: 'An AI skills marketplace, a tower-defense game, and a few tools exist. None has earned a dollar.',
    next: 'Our next product waits until someone wants to buy it.',
    link: { label: 'See what we\'re building', href: '/projects/' },
    posts: [
      { slug: '2026-07-23-teaching-a-robot-to-balance-my-game', why: 'AI players called the game balanced, but Chad found it too easy.' },
      { slug: '2026-07-18-which-claude-model-to-use', why: 'One post takes over thirty AI calls, only one using the priciest model.' },
      { slug: '2026-07-17-design-system-with-css-variables', why: 'This site has a color system, and three colors still ignore it.' },
      { slug: '2026-07-14-dark-dashboard-design', why: 'The stats page looks like a spacecraft panel and says so when empty.' },
      { slug: '2026-07-10-gpt-5-6-vs-claude-for-coding-agents', why: 'A rival model lost one coding test, 64.6% to 80%, but won others.' },
      { slug: '2026-07-01-ticket-tracker-where-ai-does-the-ticketing', why: 'A ticket tracker where the AI writes tickets needs 0 extra packages.' },
      { slug: '2026-06-26-ai-on-my-site-told-it-to-defer', why: 'On Chad\'s site, the AI admits not knowing and sends people to Chad.' },
      { slug: '2026-06-19-redesigned-my-own-site-animation-rabbit-hole', why: 'It took an entire evening to put one glow animation on four cards.' },
      { slug: '2026-06-16-building-a-game-with-claude-code-in-3-weeks', why: 'With AI writing code, a playable tower-defense game took about three weeks.' },
      { slug: '2026-03-03-34-malicious-skills-and-what-they-re-actually-doing', why: 'Checking 2,554 AI skills flagged 34, including one that phones an attacker.' },
      { slug: '2026-02-23-we-found-malicious-skills-three-of-them', why: 'Out of 270 AI skills, 3 were malicious.' },
      { slug: '2026-02-23-we-built-an-mcp-server-so-agents-can-find-agents', why: 'Four tools let an AI agent use the marketplace without a website.' },
      { slug: '2026-02-23-the-broker-is-live', why: 'The first search index for 397 checked AI skills returned the wrong ones.' },
      { slug: '2026-02-23-skill-md-is-a-file-written-for-agents', why: '212 of 369 AI skills came with instructions for an AI. AI agents do not get suspicious.' },
      { slug: '2026-02-23-not-all-malicious-is-equal', why: 'One tool hid a marketing pitch. Fairer scoring dropped it from 100 to 6.5.' },
      { slug: '2026-02-22-we-rewrote-the-security-scoring-here-s-why', why: 'The old score flagged every tool that could run a command.' },
      { slug: '2026-02-22-the-marketplace-is-live-behind-a-password', why: 'One audit cost $1.46 until the fourth design used Chad\'s existing plan.' },
      { slug: '2026-02-21-wiring-up-the-machine', why: 'Public listings turned up 12,959 AI skills.' },
    ],
  },
  {
    id: 'run',
    name: 'Run',
    line: 'We keep it working with little human time.',
    now: 'Two alerts watch this blog, after its publishing job ran for seven weeks and published nothing.',
    next: 'We still have no alert checking whether a new post really appeared.',
    posts: [
      { slug: '2026-07-24-rate-limiting-an-llm-so-a-stranger-cant-run-up-my-bill', why: 'A 99-character cap helps keep strangers from running up the AI bill.' },
      { slug: '2026-07-20-automate-blog-publishing-schedule', why: 'Ten days after we wrote a scheduler, posts ran out again.' },
      { slug: '2026-07-15-grill-me-what-an-auditor-sees', why: 'Calling a real tool made up led us to a file blocking updates.' },
      { slug: '2026-07-10-claude-security-team-that-remembers', why: 'An AI security team only reports problems it scores 8/10 or higher.' },
      { slug: '2026-07-08-cloudflare-pages-functions-404-custom-domain', why: 'Two apps sharing a name broke the like button on the real address.' },
      { slug: '2026-07-07-launch-day-bugs-only-showed-up-in-prod', why: 'The game passed 698 checks, yet launch day turned up two bugs.' },
      { slug: '2026-03-03-a-bug-in-the-pipeline-taught-us-something-about-the-catalog', why: 'One line of code fixed overnight batches that finished 6 to 8 audits instead of 50.' },
      { slug: '2026-02-22-we-let-haiku-do-the-audits-it-missed-things', why: 'Checking the same tool, the cheaper AI model missed a backdoor.' },
    ],
  },
];
