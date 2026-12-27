// Real content, sourced from Tejas's CV + our working history.
// Wording is mine and meant to be proof-read; every fact and figure is his.

export const profile = {
  name: "Tejas",
  surname: "Chandrashekar",
  fullName: "Tejas B Chandrashekar",
  // Personal account. NOT tejas-1206 — that's the work account, retired 2026-08-07.
  // The contribution snapshot in data/contributions.json is FROM tejas-1206; that's the
  // whole reason it was captured rather than fetched live.
  handle: "TejasShekar",
  role: "Frontend Engineer",
  years: 3,
  location: "Bangalore, India",
  timezone: "GMT +5:30",
  // No phone number, no email address and no résumé PDF here on purpose — this repo may go
  // public, and all three would live in git history forever. LinkedIn and GitHub are the
  // whole contact path; both are already public profiles, so publishing them costs nothing.
  github: "https://github.com/TejasShekar",
  linkedin: "https://linkedin.com/in/tejasshekar",

  taglines: {
    editorial: "I build the parts of the frontend nobody sees until they break.",
    terminal:
      "frontend engineer · micro-frontends, build systems, production ownership",
    brutalist: "SHIPS SYSTEMS, NOT SCREENS.",
    minimal:
      "Frontend engineer working on the infrastructure under the interface.",
  },

  bio: [
    `Over three years in, and most of my work has been the half of frontend nobody demos: the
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
    note: "Production frontend workflows for a large-scale Travel & Expense product: mobile workflow UX, API consumption patterns, cross-platform email rendering, and contributions to the internal UI component library used across products.",
  },
];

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

// About section: prose interleaved with sticker groups.
// `tone` is a slot each variant maps to its own palette — the data stays colour-agnostic.
export const about = {
  lead: "I'm a frontend engineer with",
  leadStrong: "3+ years of experience",
  leadRest:
    "who spent most of them on the unglamorous half of the job: the module boundaries, the build pipeline, the deploy path, and the pager.",
  groups: [
    {
      label: "I've shipped across:",
      tone: "a",
      items: ["INSURTECH", "FINTECH", "PLATFORM", "INTERNAL TOOLS"],
    },
    {
      label: "My strength lies in:",
      tone: "b",
      items: ["MICRO-FRONTENDS", "BUILD SYSTEMS", "PERFORMANCE", "PRODUCTION OWNERSHIP"],
    },
    {
      label: "What I build with:",
      tone: "c",
      items: ["TYPESCRIPT", "REACT", "NEXT.JS", "MODULE FEDERATION", "DOCKER", "GITHUB ACTIONS"],
    },
  ],
  midline: {
    lead: "I once took an admin dashboard from",
    strong: "seven seconds to two",
    rest: "and migrated eight codebases to a new asset platform with a 100% first-run success rate.",
  },
  personal: {
    label: "When I'm not shipping, you can mostly find me:",
    items: ["LEARNING GO", "GRINDING DSA PATTERNS", "READING SYSTEM DESIGN"],
  },
  closer: "For now that's all. More will land here as it happens.",
};


// Copy for the "Under the surface" prototype at /under.
export const underSurface = {
  role: "Frontend engineer",
  place: "in Bangalore",
  letter: [
    "For over three years I've worked on what sits under the page: module boundaries, build pipelines, deploy paths and production.",
    "The house is what people see. Below it is how I got here, one job at a time.",
  ],
  cta: "See what's underneath",
  skip: "Skip to work experience",
  // The story, in first person. Wording is mine, every fact is his.
  chapters: {
    start: {
      title: "It started with a smile",
      text: [
        "I taught myself cybersecurity and backend first. Frontend wasn't the plan.",
        "Then a freelance client needed a portfolio website. I built it, and I still remember their smile when they saw it.",
        "That's when I knew I wanted to build things that people can see and feel. I joined a bootcamp to sharpen my skills.",
      ],
      where: "Before 2022",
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
        "The next few rooms are that work.",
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
  // Paste LinkedIn recommendations here, with each person's OK. A `placeholder` shows in dev only.
  notes: {
    title: "What they said about me",
    items: [
      { quote: "This is a placeholder. A real LinkedIn recommendation goes here.", name: "Name", role: "Role, company", placeholder: true },
    ],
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
  work: { title: "Work experience", tools: "Tools I use", education: "Education" },
  water: {
    title: "Now, something's cooking.",
    note: "It's too early to say more. But it's morning again upstairs, and I'd love to talk. Write to me.",
  },
};
