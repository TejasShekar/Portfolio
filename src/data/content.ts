// Real content, sourced from Tejas's CV + our working history.
// Wording is mine and meant to be proof-read; every fact and figure is his.

import type { Note } from '../lib/notes';

export const profile = {
  name: "Tejas",
  surname: "Chandrashekar",
  fullName: "Tejas B Chandrashekar",
  // Personal account. NOT tejas-1206 — that's the work account, retired 2026-08-07.
  handle: "TejasShekar",
  // Not "Frontend Engineer": the work has grown past it. Past job titles in `experience` stay as they were.
  role: "Software Engineer",
  // Full years, freelance included: the sum of the periods in `experience` (a test checks).
  years: 5,
  location: "Bangalore, India",
  timezone: "GMT +5:30",
  // No phone number, no email address and no résumé PDF here on purpose — this repo may go
  // public, and all three would live in git history forever. LinkedIn and GitHub are the
  // whole contact path; both are already public profiles, so publishing them costs nothing.
  github: "https://github.com/TejasShekar",
  linkedin: "https://linkedin.com/in/tejasshekar",
};

export type Project = {
  id: string;
  index: string;
  /** The result, in a few words. */
  title: string;
  /** What was done to get it. */
  subtitle: string;
  kicker: string;
  summary: string;
  detail: string;
  org: string;
  domain: string;
  period: string;
  stack: string[];
  locked: boolean;
  metrics: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    id: "mfe",
    index: "01",
    title: "Two eras of React, one platform",
    subtitle: "Micro-frontends across legacy CRA and Next.js SSR",
    kicker: "Architecture",
    summary:
      "Legacy CRA apps and modern Next.js SSR apps, unified under Module Federation so teams could deploy independently without breaking shared runtime compatibility.",
    detail: `The estate had drifted into two eras of React that could not ship independently.
      I architected a heterogeneous micro-frontend platform on Module Federation that let both
      coexist: legacy Create React App hosts and Next.js SSR remotes sharing a runtime without
      version lock-step. Autopay and Checkout were then extracted into standalone deployable
      systems, so the highest-traffic flows stopped riding on someone else's release train. I also
      brought the Next.js login app into Teamsure, with federation working across Vite and Next.js.`,
    org: "Onsurity",
    domain: "Insurtech / Platform",
    period: "2024 – 2026",
    stack: ["Module Federation", "Next.js", "CRA", "TypeScript"],
    locked: true,
    metrics: [
      { label: "React generations unified", value: "2" },
      { label: "systems extracted", value: "2" },
    ],
  },
  {
    id: "admin",
    index: "02",
    title: "Page loads from 7s to 2s",
    subtitle: "The admin dashboard, rebuilt around clear modules",
    kicker: "Performance",
    summary:
      "I started and led this rewrite in my first months there. Page load went from about 7s to 2s, and build time from about 8 minutes to under 2.",
    detail: `It began with an audit. The dashboard had accumulated the usual entropy: everything imported everything,
      so both the bundle and the build got slower every sprint. Rebuilding it around clear module
      boundaries fixed both ends at once: users got a page that loads in about two seconds, and
      engineers got a build that finishes before they context-switch away from it. It also needs fewer
      resources to deploy, and its Web Vitals improved.`,
    org: "Onsurity",
    domain: "Insurtech / Internal tools",
    period: "2024",
    stack: ["React", "TypeScript", "Vite", "Code splitting"],
    locked: true,
    metrics: [
      { label: "load time", value: "7s → 2s" },
      { label: "build time", value: "8m → <2m" },
    ],
  },
  {
    id: "campaigns",
    index: "03",
    title: "Over ₹10 lakh, no engineer needed",
    subtitle: "Tools that let other teams launch campaigns themselves",
    kicker: "Product engineering",
    summary:
      "Let non-technical teams publish health campaigns themselves, removing engineering from the critical path and turning a bottleneck into revenue.",
    detail: `Every campaign used to require an engineer, which meant marketing moved at the speed
      of the sprint board. I built operational tooling that let them compose and publish campaigns
      directly, with the guardrails that made that safe. Turnaround dropped by four to five days
      per campaign, and the campaigns it unblocked generated over ₹10 lakh in revenue.`,
    org: "Onsurity",
    domain: "Insurtech / Growth",
    period: "2025",
    stack: ["React", "TypeScript", "Internal tooling"],
    locked: true,
    metrics: [
      { label: "turnaround saved", value: "4–5 days" },
      { label: "revenue unblocked", value: "₹10L+" },
    ],
  },
  {
    id: "assets",
    index: "04",
    title: "Eight codebases, first try",
    subtitle: "Every asset moved from Cloudinary to S3",
    kicker: "Migration",
    summary:
      "A coordinated asset-platform migration with automated auditing and validation. 100% first-run success across all eight.",
    detail: `Asset migrations fail quietly: a missed reference doesn't break the build, it breaks
      a page in production three weeks later. So the work was mostly the auditing: tooling that
      enumerated every asset reference across eight codebases, validated the migrated targets, and
      proved coverage before cutover. All eight landed first try. The same tooling later collapsed
      a week-long rebranding effort into a single day.`,
    org: "Onsurity",
    domain: "Insurtech / Platform",
    period: "2025",
    stack: ["AWS S3", "Node", "Automation", "Codemods"],
    locked: true,
    metrics: [
      { label: "codebases", value: "8" },
      { label: "first-run success", value: "100%" },
      { label: "rebrand effort", value: "1 week → 1 day" },
    ],
  },
  {
    id: "infra",
    index: "05",
    title: "Off Amplify, onto our own metal",
    subtitle: "Every frontend app moved, with new CI/CD",
    kicker: "Infrastructure",
    summary:
      "Led the migration of the entire frontend estate from AWS Amplify and CloudFront to on-premise bare-metal servers, containerised, with CI/CD rebuilt on GitHub Actions.",
    detail: `Completed before I left. Every frontend application was containerised and moved off
      managed AWS hosting onto self-hosted infrastructure, rebuilding the delivery path as well
      as the runtime: Docker images per application, GitHub Actions pipelines for build and
      deploy, and an evaluation of Jenkins for on-premise orchestration.`,
    org: "Onsurity",
    domain: "Insurtech / Infrastructure",
    period: "2026",
    stack: ["Docker", "GitHub Actions", "Jenkins", "AWS"],
    locked: true,
    metrics: [
      { label: "status", value: "completed" },
      { label: "apps", value: "whole estate" },
    ],
  },
  {
    id: "pnpm",
    index: "06",
    title: "Eight repos, zero freeze",
    subtitle: "npm to pnpm, under a live pipeline",
    kicker: "Tooling migration",
    summary:
      "Swapped the package manager under a live CI pipeline with no freeze window. It was pinned per project rather than globally, because a single global version would have punished the slowest consumer.",
    detail: `The obvious move was one pnpm version for everyone. It was the wrong one: the React
      Native repo and the dockerised CI runners had incompatible constraints, so a global pin
      would have forced every project down to whatever the most awkward one could tolerate.
      Pinning per project cost a little consistency and bought each repo the freedom to move at
      its own pace. The rest was the unglamorous part: regenerating lockfiles, chasing the
      transitive imports that only resolved because npm's flat hoisting had been hiding them,
      and rebuilding CI caching around a different store layout.`,
    org: "Onsurity",
    domain: "Insurtech / Platform",
    period: "2026",
    stack: ["pnpm", "Node", "CI/CD", "Docker"],
    locked: true,
    metrics: [
      { label: "repositories", value: "8" },
      { label: "freeze window", value: "none" },
    ],
  },
  {
    id: "prod",
    index: "07",
    title: "First to get the call",
    subtitle: "Primary owner of the frontend in production",
    kicker: "Reliability",
    summary:
      "The person on call when it breaks. Incident triage, root-cause analysis, and cross-team debugging across frontend and backend, up to Sev-level outages.",
    detail: `Owning production changes how you build. I ran incident triage and root-cause analysis
      across the frontend estate, debugging across the boundary into backend systems when the cause
      lived there. AWS RUM, Microsoft Clarity and session replay did the forensics (real user data
      rather than reproduction guesswork), which also fed back into reliability and UX work
      before things broke.`,
    org: "Onsurity",
    domain: "Insurtech / Reliability",
    period: "2024 – 2026",
    stack: ["AWS RUM", "Microsoft Clarity", "Session replay", "Sentry-style triage"],
    locked: true,
    metrics: [{ label: "scope", value: "whole FE estate" }],
  },
  {
    id: "claims",
    index: "08",
    title: "Everything for a claim in one place",
    subtitle: "Notifications, tickets and audit trails in ClaimX",
    kicker: "Product engineering",
    summary:
      "I built the notification and ticket system for the claims team, added audit trails, and made all documents of a claim download as one ZIP file.",
    detail: `ClaimX is where the claims team works all day. Notifications and tickets keep a claim moving
      and cut mistakes. Audit trails show what was done, so the team can follow the right steps.
      Documents used to be downloaded one by one, and now they come together. I also fixed duplicated
      tabs, which always opened the same claim, so people can now work on several claims at once.`,
    org: "Onsurity",
    domain: "Insurtech / Claims",
    period: "2024 – 2025",
    stack: ["React", "TypeScript"],
    locked: true,
    metrics: [
      { label: "claim documents", value: "one ZIP" },
    ],
  },
  {
    id: "admin-tools",
    index: "09",
    title: "Less manual work, team by team",
    subtitle: "Admin tools for finance, account managers and communications",
    kicker: "Product engineering",
    summary:
      "Payment mapping for finance, VIP tagging for account managers, and one place to manage app announcements and messages to employers.",
    detail: `Each of these replaced a slow or manual process. Finance now maps payments in one place, with
      fewer errors and clear tracking. Account managers mark VIP members, who then get priority on
      their claims. Announcements in the mobile app go out faster. And an event log shows everything
      the communication service has sent out.`,
    org: "Onsurity",
    domain: "Insurtech / Internal tools",
    period: "2024 – 2025",
    stack: ["React", "TypeScript"],
    locked: true,
    metrics: [
      { label: "teams helped", value: "finance, accounts, communications" },
    ],
  },
  {
    id: "bff-ts",
    index: "10",
    title: "1,000+ files, ten days early",
    subtitle: "JavaScript to TypeScript, with no change in behaviour",
    kicker: "Migration",
    summary:
      "I led the migration of a large Next.js dashboard and its backend-for-frontend to TypeScript. A script checked every batch, to prove that the running code stayed the same.",
    detail: `Three quarters of the code was untyped, and few tests covered it. So I kept the migration to
      types only and planned it in 14 waves, ordered by dependencies. I led it: I wrote the plan and the
      tooling, and shared agent skills and workflows with everyone who joined. Half of the pull requests were
      mine, and my teammates did the other half. On the way we found and logged about 250 bugs that were already there.`,
    org: "Hyperface",
    domain: "Fintech / Platform",
    period: "2026",
    stack: ["TypeScript", "Next.js", "React", "AI agents"],
    locked: true,
    metrics: [
      { label: "files converted", value: "1,016" },
      { label: "deadline", value: "10 days early" },
      { label: "existing bugs logged", value: "about 250" },
    ],
  },
  {
    id: "agents",
    index: "11",
    title: "One rulebook for every AI agent",
    subtitle: "Repo rules, backed by checks in CI",
    kicker: "AI workflows",
    summary:
      "I made the codebase ready for AI coding agents, so any developer's agent writes code that is consistent and easy to review.",
    detail: `The rules live in the repo, in AGENTS.md and REVIEW.md, and cover how to write code and how deep
      to review it: a feature gets a deep review, a fix gets a focused one. Rules on paper are easy to
      skip, so CI enforces what it can: no new JavaScript files, and lint and format checks on changed files.`,
    org: "Hyperface",
    domain: "Engineering quality",
    period: "2026",
    stack: ["AI agents", "GitHub Actions", "ESLint"],
    locked: true,
    metrics: [
      { label: "enforced by", value: "CI" },
    ],
  },
  {
    id: "security",
    index: "12",
    title: "Security fixes for every live version",
    subtitle: "Updates carried back to each release line that customers run",
    kicker: "Security",
    summary:
      "I updated the framework and its dependencies on the main branch and on every live release line. Open security alerts fell by more than 60%.",
    detail: `Different customers run different versions, and some accept only versions they have approved. So
      upgrading everyone was not an option. I carried the fixes back to each version separately, and
      adapted them where the older code was different.`,
    org: "Hyperface",
    domain: "Fintech / Security",
    period: "2026",
    stack: ["Next.js", "Dependabot", "Release branches"],
    locked: true,
    metrics: [
      { label: "open alerts", value: "down by over 60%" },
    ],
  },
  {
    id: "errors",
    index: "13",
    title: "The alarm that had gone quiet",
    subtitle: "Browser error tracking, repaired after a framework upgrade",
    kicker: "Reliability",
    summary:
      "Browser errors had stopped reaching our error tracker. I found out why, fixed it, and tested it from end to end.",
    detail: `Nothing looked broken, and that was the problem. After an upgrade, the new bundler no longer
      loaded the tracker's browser setup. I moved the setup to the place where the framework now expects
      it. My lesson: after every big upgrade, check the monitoring too.`,
    org: "Hyperface",
    domain: "Reliability",
    period: "2026",
    stack: ["Sentry", "Next.js"],
    locked: true,
    metrics: [
      { label: "tested", value: "end to end" },
    ],
  },
  {
    id: "process",
    index: "14",
    title: "Numbers before opinions",
    subtitle: "What really slows down code review, and lets bugs through",
    kicker: "Engineering process",
    summary:
      "I measured where review time goes and why bugs escape. Most of the wait was idle time, and large pull requests let through far more bugs than small ones.",
    detail: `The question was how to deliver faster. I answered it with data from the repo's own history, and
      then proposed moving to agent-led review in stages, with a trial period first. I also sorted a
      backlog of more than 500 open issues by priority and area, so the team could start with what matters.`,
    org: "Hyperface",
    domain: "Engineering process",
    period: "2026",
    stack: ["GitHub", "Data analysis"],
    locked: true,
    metrics: [
      { label: "issues sorted", value: "500+" },
    ],
  },
];

export type Role = {
  company: string;
  title: string;
  period: string;
  /** Who owned the company, if that helps to recognise it. */
  owner?: string;
  note: string;
  current?: boolean;
};

export const experience: Role[] = [
  {
    company: "Hyperface",
    title: "SDE-2",
    period: "Sep 2026 – Dec 2026",
    note: "Led the TypeScript migration of a 1,000+ file Next.js codebase, finished ten days early with no change in behaviour. Set up the repo rules and CI checks for AI coding agents, carried security updates to every live release line, and used data to improve code review.",
  },
  {
    company: "Onsurity",
    title: "SDE-1, Frontend",
    period: "Jun 2024 – Aug 2026",
    note: "Owned the frontend surface across Teamsure, ClaimX, Checkout and Claim Forms: architecture, delivery and production support, including incident triage and root-cause analysis. Contributed to the development of the design system and UI library used across frontend applications. Built data-intensive workflows with permission-aware UI, and worked with backend engineers on REST API design, observability and endpoint decomposition. Mentored and onboarded a contract engineer.",
  },
  {
    company: "Independent",
    title: "Freelance Frontend Engineer",
    period: "Aug 2023 – Apr 2024",
    note: "Built informational sites for local businesses rebuilding after COVID lockdowns, most of it pro bono.",
  },
  {
    company: "Happay",
    title: "SDE-1, Frontend",
    period: "Oct 2022 – May 2023",
    owner: "then part of CRED, now MakeMyTrip",
    note: "Linked trips with expense reports and built a config-based chauffeur service for flights. Replaced static mobile cards with swipeable drawers, rebuilt the email templates to work across devices and mail apps, added to the in-house UI library (Happay Widgets), and helped move the codebase to a newer React.",
  },
  {
    company: "Freelance",
    title: "Frontend Web Developer",
    period: "Mar 2021 – Jun 2022",
    note: "Designed and built responsive websites for local businesses with React, and kept long-term clients.",
  },
];

// The résumé behind /resume and /llms.txt. `points` is keyed by the company in `experience`.
export const resume: { summary: string; points: Record<string, string[]> } = {
  summary:
    "Software engineer with over five years of experience: three in full-time roles in insurtech and fintech, and two as a freelancer. I started in the frontend with React and Next.js, and grew into platform architecture, infrastructure and delivery pipelines, large migrations, production ownership and AI-assisted engineering workflows.",
  points: {
    Hyperface: [
      "Led the migration of a 1,000+ file Next.js and React codebase from JavaScript to TypeScript. Finished 10 days early with no change in runtime behaviour, proven by an automated check on every batch.",
      "Made the codebase ready for AI coding agents: repo-wide rules (AGENTS.md, REVIEW.md), backed by CI checks.",
      "Shipped framework and dependency security updates to main and every live release line, cutting open alerts by over 60%.",
      "Found and fixed a silent failure in browser error tracking (Sentry) after a framework upgrade.",
      "Analysed review time and escaped bugs from repo data, and proposed a staged move to agent-led code review. Triaged 500+ open issues by priority and area.",
    ],
    Onsurity: [
      "Built self-service campaign tooling for non-technical teams. It saved 4–5 days per campaign, and those campaigns brought in over ₹10 lakh.",
      "Architected a micro-frontend platform on Module Federation that runs legacy CRA and Next.js SSR apps together. Extracted Autopay and Checkout into systems that deploy on their own.",
      "Led the move of all frontend apps from AWS Amplify and CloudFront to on-premise bare-metal servers, with Docker images and new GitHub Actions pipelines.",
      "Initiated and led the rearchitecture of the admin dashboard: page load from about 7s to 2s, build time from about 8 minutes to under 2.",
      "Moved the assets of eight codebases from Cloudinary to S3 with automated auditing. All succeeded on the first run, and the same tooling cut a rebrand from one week to one day.",
      "Primary owner of the frontend in production (Teamsure, ClaimX, Checkout, Claim Forms): incident triage and root-cause analysis across frontend and backend, with AWS RUM, Microsoft Clarity and session replay.",
      "Built claims tooling in ClaimX: notifications and tickets, audit trails, and bulk document download.",
      "Built admin tools that replaced manual work: payment mapping for finance, VIP tagging, app announcements and employer communications.",
      "Migrated eight repositories from npm to pnpm with no freeze window.",
      "Worked with backend engineers on REST API design, observability and endpoint decomposition.",
      "Contributed to the development of the shared design system and UI library. Mentored and onboarded a contract engineer.",
    ],
    Independent: ["Built informational sites for local businesses rebuilding after the COVID lockdowns, most of them pro bono."],
    Happay: [
      "Developed two key features: linking trips with expense reports, and a config-based chauffeur service for flights.",
      "Rebuilt the email templates on my own to be responsive across devices and browsers.",
      "Added swipeable drawers to the mobile UI, and search validation that cut unneeded API calls.",
      "Extended the in-house UI library (Happay Widgets), and contributed to a React version upgrade.",
    ],
    Freelance: ["Designed and built responsive websites for local businesses with React, and kept long-term clients."],
  },
};

export const education = {
  school: "Dr. Ambedkar Institute of Technology",
  degree: "B.E. (Bachelor's in Engineering)",
  detail: "7.71 CGPA",
  year: "2020",
  location: "Bengaluru, India",
};

export const stack = {
  Languages: ["TypeScript", "JavaScript", "SQL", "Go (learning)"],
  Frameworks: ["React", "Next.js", "Node.js", "Redux / RTK"],
  // Design systems are a contribution (Onsurity), never sole ownership — see CLAUDE.md.
  Architecture: ["Module Federation", "Micro-frontends", "Design systems", "Component libraries"],
  Infrastructure: ["Docker", "AWS (S3, CloudFront, Amplify, RUM)", "GitHub Actions", "Jenkins"],
  Styling: ["Tailwind CSS", "SCSS", "Ant Design", "MUI"],
  Testing: ["Jest", "Vitest"],
  Tools: ["Git", "Figma", "Stitch", "Claude Code", "Codex", "Cursor", "OpenCode", "Antigravity"],
};

// Copy for the home page, top to bottom: one letter, written under a tree.
/** `title` is the result, `subtitle` what was done, in that order, on the card and when it is opened. */
export type Card = { id: string; title: string; subtitle: string; text: string; detail?: string };
export const projectCard = (id: string): Card => {
  const { title, subtitle, summary: text, detail } = projects.find((p) => p.id === id)!;
  return { id, title, subtitle, text, detail };
};

export const letter = {
  hello: {
    title: "I build for the person on the other side of the screen.",
    text: [
      "I'm Tejas, a software engineer in Bangalore. I started in the frontend, because I like making things that people can see and feel.",
      "Over five years, that has taken me behind the screen too: to architecture, servers and delivery pipelines. My favourite work is to take something slow, messy or manual, and leave it simple for the next person.",
    ],
    talk: "Say hello",
    resume: "Résumé",
    scroll: "Scroll down for the story so far",
  },
  close: "Close",
  more: "How it was done",
  start: {
    title: "It started with a smile",
    text: [
      "I started out freelancing. One client needed a portfolio website. I built it, and I still remember their smile when they saw it.",
      "That's when I knew I wanted to build things that people can see and feel. I joined a bootcamp to sharpen my skills.",
    ],
  },
  // One section per job, oldest first. `company` must match `experience`.
  jobs: [
    {
      id: "happay", company: "Happay",
      story: [
        "The manager at Happay liked the portfolio I had back then. That's how I joined. Great team, great people, interesting product.",
        "Within months I had a 95% performance rating. That was my first big win.",
      ],
      cards: [
        { id: "trips", title: "Trips that know their expenses", subtitle: "Trips linked to expense reports, plus a chauffeur service", text: "I linked trips with expense reports, and built a chauffeur service for flights that runs on config." },
        { id: "emails", title: "Emails that fit every inbox", subtitle: "All the templates, rebuilt on my own", text: "I rebuilt and optimised the email templates on my own, so they are responsive everywhere." },
        { id: "search", title: "Fewer calls to the API", subtitle: "Search fields that check before they ask", text: "Search fields now validate and scroll to the mistake, instead of asking the API to find it." },
        { id: "drawers", title: "Cards you can swipe", subtitle: "A mobile UI without the clumsy static cards", text: "I replaced clumsy static cards with drawers you can swipe." },
        { id: "widgets", title: "Built once, used by many", subtitle: "Happay Widgets, the in-house UI library", text: "I improved and extended components that other teams use too, and helped move the codebase to a newer React." },
      ] as Card[],
      after: "Then came a restructuring, and it was time to pack my desk.",
    },
    {
      id: "freelance", company: "Independent",
      story: [
        "I went back to freelancing, to see how much better I had become. I built websites for local businesses getting back up after the lockdowns, most of them pro bono.",
        "Then Onsurity came looking for me.",
      ],
      cards: [] as Card[],
      after: undefined,
    },
    {
      id: "onsurity", company: "Onsurity",
      story: [
        "My best career choice so far. A great place with lovely people. Nearly twenty of us had lunch together, across two or three tables.",
        "I built some of the best things in my career here, and got to explore backend and devops too.",
      ],
      cards: ["campaigns", "mfe", "infra", "admin", "assets", "claims", "admin-tools", "prod", "pnpm"].map(projectCard),
      after: "Then things changed, and people started to leave. Our lunch group went from nearly twenty to just me. We're all still in touch, and when the next opportunity came, Onsurity and I parted on good terms.",
    },
    {
      id: "hyperface", company: "Hyperface",
      story: ["Hyperface was a short stay at a fast pace. I worked on the foundation: the code, the checks and the process that everyone else builds on."],
      cards: ["bff-ts", "agents", "security", "errors", "process"].map(projectCard),
      after: undefined,
    },
  ],
  // LinkedIn recommendations, in their writers' own words. `quote` is what the page shows at first:
  // whole sentences from `full`, with "…" where some are left out (a test checks). No names or current
  // employers, on purpose: these people stay private. `company` must match a job above. A `placeholder` shows in dev only.
  notes: {
    title: "What they said about me",
    more: "Read all of it",
    items: [
      {
        company: "Happay",
        from: "My manager at Happay",
        quote: "Explores all the edge cases and tries to write bug free code. If you give any unexplored thing he will make sure to learn and complete the tasks on time.",
        full: [
          "Tejas is very proactive, quick learner and have a great listening skills. Explores all the edge cases and tries to write bug free code. If you give any unexplored thing he will make sure to learn and complete the tasks on time. I am sure wherever he is, he will be great add on for the team.",
        ],
      },
      {
        company: "Onsurity",
        from: "Backend engineering manager at Onsurity",
        quote: "From day one, Tejas demonstrated a deep understanding of our internal platforms and brought a level of clarity that helped the entire team move faster and smarter.",
        full: [
          "I had the pleasure of working with Tejas on the Multi-channel Communications Service project, and his impact was immediate and lasting. From day one, Tejas demonstrated a deep understanding of our internal platforms and brought a level of clarity that helped the entire team move faster and smarter.",
          "He’s a seasoned team player who knows when to lead, when to listen, and how to bring everyone together to ship high-quality outcomes. His ReactJS expertise was instrumental in building robust and scalable front-end modules, and his ability to quickly grasp complex workflows across multiple tools and systems made him the go-to person for unblocking others.",
          "What really stands out about Tejas is his calm, focused presence and collaborative mindset. He has a rare knack for simplifying technical challenges, aligning stakeholders, and always putting the end user first—whether it's refining a component or rethinking how a communication workflow should behave.",
          "If you're looking for someone who can blend strong technical skills with product thinking and excellent teamwork, Tejas is someone I’d highly recommend.",
        ],
      },
      {
        company: "Onsurity",
        from: "Product manager at Onsurity",
        quote: "He does not stay confined to the given PRDs but goes above and beyond with his drive to make the feature UX friendly. … He’s incredibly thorough in considering edge cases and always ensures that solutions are robust and scalable.",
        full: [
          "I’ve had the pleasure of collaborating with Tejas, and he is truly one of the most talented and enthusiastic front-end engineers I’ve worked with. Despite being super quick and efficient in his work, Tejas has a remarkable attention to detail and consistent high-quality work. He does not stay confined to the given PRDs but goes above and beyond with his drive to make the feature UX friendly.",
          "Whether it’s simplifying complex flows, refining UX, or suggesting thoughtful improvements to design and backend integrations, he approaches every challenge with clarity and care. He’s incredibly thorough in considering edge cases and always ensures that solutions are robust and scalable.",
          "Beyond his technical expertise, Tejas is an absolute delight to work with. His positive attitude, enthusiasm and dedication makes any project run smoother. He is extremely collaborative and doesn’t shy away from seeking and sharing feedback. He’s an invaluable asset to any team lucky enough to have him.",
        ],
      },
      {
        company: "Onsurity",
        from: "Product manager at Onsurity",
        quote: "I never had to follow up with him on tasks, a testament to his impeccable organization and dedication to being thorough and proper, especially with documentation.",
        full: [
          "It was great working with Tejas during our time at Onsurity. He is a brilliant and hardworking professional with a remarkable eye for detail.",
          "What truly set him apart was his proactive approach – he consistently took initiative, offering insightful inputs and making great points that significantly improved our projects. I never had to follow up with him on tasks, a testament to his impeccable organization and dedication to being thorough and proper, especially with documentation. Any team would be lucky to have him!",
        ],
      },
    ] as Note[],
  },
  skills: { title: "What I work with", education: "Education" },
  end: {
    title: "Now, something's cooking.",
    text: "It's too early to say more. But I'd love to talk, so write to me.",
  },
};
