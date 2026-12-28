// Real content, sourced from Tejas's CV + our working history.
// Wording is mine and meant to be proof-read; every fact and figure is his.

import type { Note } from '../lib/rooms';

export const profile = {
  name: "Tejas",
  surname: "Chandrashekar",
  fullName: "Tejas B Chandrashekar",
  // Personal account. NOT tejas-1206 — that's the work account, retired 2026-08-07.
  // The contribution snapshot in data/contributions.json is FROM tejas-1206; that's the
  // whole reason it was captured rather than fetched live.
  handle: "TejasShekar",
  role: "Frontend Engineer",
  years: 4,
  location: "Bangalore, India",
  timezone: "GMT +5:30",
  // No phone number, no email address and no résumé PDF here on purpose — this repo may go
  // public, and all three would live in git history forever. LinkedIn and GitHub are the
  // whole contact path; both are already public profiles, so publishing them costs nothing.
  github: "https://github.com/TejasShekar",
  linkedin: "https://linkedin.com/in/tejasshekar",

  tagline: "I build the parts of the frontend nobody sees until they break.",

  bio: [
    `Four years in, and most of my work sits under the interface: the
     module boundaries, the build pipeline, the deploy path, the pager. I've owned the frontend
     surface across four products at an insurtech, led infrastructure and platform migrations,
     and been the person who gets called when production is on fire.`,
    `The problems I like are the ones where the answer is a system rather than a screen:
     a micro-frontend platform that lets teams deploy independently, an admin dashboard that
     went from seven seconds to two, a migration across eight codebases that landed
     first try.`,
  ],
};

export type Project = {
  id: string;
  index: string;
  title: string;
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
    title: "A micro-frontend platform across two generations of React",
    kicker: "Architecture",
    summary:
      "Legacy CRA apps and modern Next.js SSR apps, unified under Module Federation so teams could deploy independently without breaking shared runtime compatibility.",
    detail: `The estate had drifted into two eras of React that could not ship independently.
      I architected a heterogeneous micro-frontend platform on Module Federation that let both
      coexist: legacy Create React App hosts and Next.js SSR remotes sharing a runtime without
      version lock-step. Autopay and Checkout were then extracted into standalone deployable
      systems, so the highest-traffic flows stopped riding on someone else's release train.`,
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
    title: "Admin dashboard, rearchitected",
    kicker: "Performance",
    summary:
      "Modular rewrite that cut page load from ~7s to ~2s and build time from ~8 minutes to under 2.",
    detail: `The dashboard had accumulated the usual entropy: everything imported everything,
      so both the bundle and the build got slower every sprint. Rebuilding it around clear module
      boundaries fixed both ends at once: users got a page that loads in about two seconds, and
      engineers got a build that finishes before they context-switch away from it.`,
    org: "Onsurity",
    domain: "Insurtech / Internal tools",
    period: "2025",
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
    title: "Self-service campaign tooling",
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
    title: "Cloudinary → S3 across eight codebases",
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
    title: "Off Amplify, onto bare metal",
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
    title: "npm → pnpm across eight repositories",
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
    title: "Primary frontend production owner",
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
    id: "bff-ts",
    index: "08",
    title: "A large Next.js BFF migrated from JavaScript to TypeScript",
    kicker: "Migration",
    summary:
      "Migrated a large Next.js backend-for-frontend codebase from JavaScript to TypeScript using custom AI workflows and schema-derived types.",
    detail: `The BFF was large, untyped JavaScript on the critical path of the frontend. The
      migration to TypeScript was driven by custom AI workflows built around schema-derived
      types, with the shapes taken from the APIs themselves rather than hand-written declarations
      repeated codebase-wide.`,
    org: "Hyperface",
    domain: "Backend-for-frontend",
    period: "2026",
    stack: ["TypeScript", "Next.js", "JavaScript", "AI workflows"],
    locked: true,
    metrics: [
      { label: "language", value: "JavaScript → TypeScript" },
      { label: "approach", value: "schema-derived types" },
    ],
  },
  {
    id: "ai-audits",
    index: "09",
    title: "AI audit workflows across security, quality and Web Vitals",
    kicker: "AI workflows",
    summary:
      "Built AI audit workflows covering security, coding practices, performance, UI/UX consistency and Web Vitals.",
    detail: `The audits covered five areas (security, coding practices, performance, UI/UX
      consistency and Web Vitals), turning checks that are easy to skip under deadline pressure
      into a repeatable workflow.`,
    org: "Hyperface",
    domain: "Engineering quality",
    period: "2026",
    stack: ["AI workflows", "Web Vitals", "Performance", "Security"],
    locked: true,
    metrics: [{ label: "areas audited", value: "5" }],
  },
];

export type Role = {
  company: string;
  title: string;
  period: string;
  note: string;
  current?: boolean;
};

export const experience: Role[] = [
  {
    company: "Hyperface",
    title: "SDE-2",
    period: "Sep 2026 – Dec 2026",
    note: "Migrated a large Next.js BFF codebase from JavaScript to TypeScript using custom AI workflows and schema-derived types. Built AI audit workflows covering security, coding practices, performance, UI/UX consistency and Web Vitals.",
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
    note: "Linked trips with expense reports and built a config-based chauffeur service for flights. Replaced static mobile cards with swipeable drawers, rebuilt the email templates to work across devices and mail apps, added to the in-house UI library (Happay Widgets), and helped move the codebase to a newer React.",
  },
  {
    company: "Freelance",
    title: "Frontend Web Developer",
    period: "Mar 2021 – Jun 2022",
    note: "Designed and built responsive websites for local businesses with React, and kept long-term clients.",
  },
];

// The résumé behind /text and /llms.txt. `points` is keyed by the company in `experience`.
export const resume: { summary: string; points: Record<string, string[]> } = {
  summary:
    "Frontend engineer with four years of experience in insurtech, fintech and freelance work. Strongest under the interface: micro-frontend architecture, build and deploy pipelines, performance, large migrations and production support.",
  points: {
    Hyperface: [
      "Migrated a large Next.js BFF codebase from JavaScript to TypeScript, using custom AI workflows and schema-derived types.",
      "Built AI audit workflows for security, coding practices, performance, UI/UX consistency and Web Vitals.",
    ],
    Onsurity: [
      "Owned the frontend of Teamsure, ClaimX, Checkout and Claim Forms: architecture, delivery and production support.",
      "Architected a micro-frontend platform on Module Federation that runs legacy CRA and Next.js SSR apps together. Extracted Autopay and Checkout into systems that deploy on their own.",
      "Led the move of all frontend apps from AWS Amplify and CloudFront to on-premise bare-metal servers, with Docker images and new GitHub Actions pipelines.",
      "Rearchitected the admin dashboard: page load went from about 7s to 2s, and build time from about 8 minutes to under 2.",
      "Moved the assets of eight codebases from Cloudinary to S3 with automated auditing and validation. All eight succeeded on the first run, and the same tooling cut a rebrand from one week to one day.",
      "Built self-service campaign tooling for non-technical teams. It saved 4–5 days per campaign, and those campaigns brought in over ₹10 lakh.",
      "Migrated eight repositories from npm to pnpm with no freeze window.",
      "Primary frontend owner in production: incident triage, root-cause analysis and debugging across frontend and backend, with AWS RUM, Microsoft Clarity and session replay.",
      "Contributed to the development of the design system and UI library used across frontend applications.",
      "Built data-intensive workflows with permission-aware UI, and worked with backend engineers on REST API design, observability and endpoint decomposition.",
      "Mentored and onboarded a contract engineer.",
    ],
    Independent: ["Built informational sites for local businesses rebuilding after the COVID lockdowns, most of them pro bono."],
    Happay: [
      "Developed two key features: linking trips with expense reports, and a config-based chauffeur service for flights.",
      "Replaced static cards with swipeable drawers in the mobile UI.",
      "Added validation and auto-scroll to the search fields, which cut the API calls made only for backend validation.",
      "Independently rebuilt the email templates to be responsive across devices and browsers.",
      "Improved and extended common components in Happay Widgets, the in-house UI library.",
      "Contributed to upgrading the codebase to a newer version of React.",
    ],
    Freelance: [
      "Designed and built responsive informational websites for local businesses, with React and its ecosystem.",
      "Helped them get online and grow, and kept long-term client relationships.",
    ],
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

// Copy for the home page, top to bottom.
export const underSurface = {
  headline: "Frontend engineer",
  place: "in Bangalore",
  letter: [
    "For four years I've worked on what sits under the page: module boundaries, build pipelines, deploy paths and production.",
    "The house is what people see. Below it is how I got here, one job at a time.",
  ],
  cta: "See what's underneath",
  skip: "Skip to my skills",
  // The story, in first person. Wording is mine, every fact is his.
  chapters: {
    start: {
      title: "It started with a smile",
      text: [
        "I started out freelancing. One client needed a portfolio website. I built it, and I still remember their smile when they saw it.",
        "That's when I knew I wanted to build things that people can see and feel. I joined a bootcamp to sharpen my skills.",
      ],
      where: "Freelance, 2021 – 2022",
      alt: "A client smiling at their new website on a big screen, with Tejas beside them.",
    },
    happay: {
      title: "My portfolio got me in",
      text: [
        "The manager at Happay liked the portfolio I had back then. That's how I joined.",
        "Great team, great people, interesting product. Within months I had a 95% performance rating. That was my first big win.",
        "Then came a restructuring, and it was time to pack my desk.",
      ],
      where: "Happay, 2022 – 2023",
      alt: "Tejas next to a screen showing 95%, with a packed cardboard box and a plant on the desk.",
    },
    expenses: {
      title: "Expenses, on any screen",
      text: [
        "I linked trips with expense reports, and built a chauffeur service for flights that runs on config.",
        "On phones, I replaced clumsy static cards with drawers you can swipe. Search fields now catch mistakes before calling the API.",
        "I rebuilt the email templates on my own, so they work on any device and mail app.",
        "I also added to Happay Widgets, the in-house UI library, and helped move the code to a newer React.",
      ],
      where: "Happay, 2022 – 2023",
      alt: "Tejas at a desk with a phone showing an approved expense, an email open in a window, and a stack of interface parts.",
    },
    freelance: {
      title: "Back on my own",
      text: [
        "I went back to freelancing, to see how much better I had become.",
        "I built websites for local businesses getting back up after the lockdowns, most of them pro bono.",
        "Then Onsurity came looking for me.",
      ],
      where: "Freelance, 2023 – 2024",
      alt: "A street of three small shops that look like browser windows. One shutter is still half closed.",
    },
    onsurity: {
      title: "My best career choice so far",
      text: [
        "A great place with lovely people. Nearly twenty of us had lunch together, across two or three tables.",
        "I built some of the best things in my career here, and got to explore backend and devops too.",
        "The work itself starts in the next room.",
      ],
      where: "Onsurity, 2024 – 2026",
      alt: "A busy canteen: nearly twenty people having lunch together at three tables.",
    },
    lunch: {
      title: "A table for one",
      text: [
        "Then things changed, and people started to leave. Our lunch group went from nearly twenty to just me.",
        "That was the sad part. The good part is that we're all still in touch.",
        "When the next opportunity came, Onsurity and I parted on good terms.",
      ],
      where: "Onsurity, 2026",
      alt: "The same canteen, now empty except for Tejas eating alone.",
      many: "Lunch, when I joined.",
      fewer: "One by one, people moved on.",
      few: "Lunch, near the end.",
    },
  },
  // One section per job, in order. Its slides scroll sideways; the first one tells the story.
  // `slides` are chapter, room or list ids, and each needs a short tab name in `tabs`.
  jobs: [
    { id: "happay", company: "Happay", sky: "day", slides: ["happay", "expenses"] },
    { id: "freelance", company: "Independent", sky: "gold", slides: ["freelance"] },
    { id: "onsurity", company: "Onsurity", sky: "dusk", slides: ["onsurity", "machines", "valve", "store", "finds", "alarm", "lunch"] },
    { id: "hyperface", company: "Hyperface", sky: "night", slides: ["workshop"] },
  ],
  tabs: {
    happay: "The story",
    expenses: "What I built",
    freelance: "The story",
    onsurity: "The team",
    machines: "Micro-frontends",
    valve: "Bare metal",
    store: "Asset move",
    finds: "Also built",
    alarm: "On call",
    lunch: "Goodbye",
    workshop: "The work",
    notes: "Kind words",
  } as Record<string, string>,
  roleSummary: "What I worked on",
  // LinkedIn recommendations, in their writers' own words. `quote` is what the page shows at first:
  // whole sentences from `full`, with "…" where some are left out (a test checks). No names or current
  // employers, on purpose: these people stay private. `company` must match a job above. A `placeholder` shows in dev only.
  notes: {
    title: "What they said about me",
    more: "Read all of it",
    close: "Close",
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
  controls: { play: "Play", pause: "Pause" },
  rooms: {
    machines: {
      projectId: "mfe",
      title: "Four machines, one shaft",
      start: "Four apps share one runtime.",
      out: "{name} is out for a redeploy. The rest keep running.",
      live: "{name} {version} is live. Nobody upstairs noticed.",
    },
    valve: {
      projectId: "infra",
      title: "Old pipe, new pipe",
      old: "Traffic runs through AWS.",
      new: "Traffic runs on bare metal. Amplify can be switched off.",
    },
    store: {
      projectId: "assets",
      title: "Eight crates, no surprises",
      start: "Eight codebases load their files from Cloudinary.",
      auditing: "First, find every asset reference.",
      audited: "Nothing is missing. Safe to move.",
      moving: "Moving all eight.",
      moved: "8 of 8 landed on S3, first try.",
    },
    workshop: {
      projectId: "bff-ts",
      alsoId: "ai-audits",
      title: "Swapping parts on the move",
      story: "Hyperface was a short stay at a fast pace. This is what I built there.",
      start: "The BFF is all JavaScript.",
      some: "{done} of {total} parts are typed.",
      all: "All typed. The shapes come from the API schema.",
      auditing: "Now the audit: {area}.",
      audited: "Five areas checked, the same way every time.",
      areas: ["Security", "Code", "Speed", "UI/UX", "Vitals"],
    },
    alarm: {
      projectId: "prod",
      title: "When the lights go out",
      calm: "2:47 am. Everything is green.",
      ringing: "Something broke, and the house upstairs went dark.",
      page: "The page is fine. The fault is further down.",
      api: "The API is fine too. Further down.",
      found: "Found it: a backend service is timing out.",
      fixed: "Fixed. The lights are back on.",
      spots: [
        { id: "page", label: "Page" },
        { id: "api", label: "API" },
        { id: "service", label: "Service" },
      ],
    },
  },
  finds: { title: "Also dug up on the way", ids: ["admin", "campaigns", "pnpm"] },
  skills: { title: "What I work with", record: "Where I've worked", education: "Education" },
  water: {
    title: "Now, something's cooking.",
    note: "It's too early to say more. But it's morning again upstairs, and I'd love to talk. Write to me.",
  },
};
