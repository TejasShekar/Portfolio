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
    `Over three years in, and most of my work has been the half of frontend nobody demos — the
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
      coexist — legacy Create React App hosts and Next.js SSR remotes sharing a runtime without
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
    detail: `The dashboard had accumulated the usual entropy — everything imported everything,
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
      "Let non-technical teams publish health campaigns themselves — removing engineering from the critical path and turning a bottleneck into revenue.",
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
    detail: `Asset migrations fail quietly — a missed reference doesn't break the build, it breaks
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
      "Led the migration of the entire frontend estate from AWS Amplify and CloudFront to on-premise bare-metal servers — containerised, with CI/CD rebuilt on GitHub Actions.",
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
      "Swapped the package manager under a live CI pipeline with no freeze window — pinned per project rather than globally, because a single global version would have punished the slowest consumer.",
    detail: `The obvious move was one pnpm version for everyone. It was the wrong one: the React
      Native repo and the dockerised CI runners had incompatible constraints, so a global pin
      would have forced every project down to whatever the most awkward one could tolerate.
      Pinning per project cost a little consistency and bought each repo the freedom to move at
      its own pace. The rest was the unglamorous part — regenerating lockfiles, chasing the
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
      "The person paged when it breaks. Incident triage, root-cause analysis, and cross-team debugging across frontend and backend, up to Sev-level outages.",
    detail: `Owning production changes how you build. I ran incident triage and root-cause analysis
      across the frontend estate, debugging across the boundary into backend systems when the cause
      lived there. AWS RUM, Microsoft Clarity and session replay did the forensics — real user data
      rather than reproduction guesswork — which also fed back into reliability and UX work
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
      types — the shapes taken from the APIs themselves rather than hand-written declarations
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
    detail: `The audits covered five areas — security, coding practices, performance, UI/UX
      consistency and Web Vitals — turning checks that are easy to skip under deadline pressure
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
    period: "Sep 2026 — Dec 2026",
    note: "Migrated a large Next.js BFF codebase from JavaScript to TypeScript using custom AI workflows and schema-derived types. Built AI audit workflows covering security, coding practices, performance, UI/UX consistency and Web Vitals.",
  },
  {
    company: "Onsurity",
    title: "SDE-1, Frontend",
    period: "Jun 2024 — Aug 2026",
    note: "Owned the frontend surface across Teamsure, ClaimX, Checkout and Claim Forms — architecture, delivery and production support, including incident triage and root-cause analysis. Contributed to the development of the design system and UI library used across frontend applications. Built data-intensive workflows with permission-aware UI, and worked with backend engineers on REST API design, observability and endpoint decomposition. Mentored and onboarded a contract engineer.",
  },
  {
    company: "Independent",
    title: "Freelance Frontend Engineer",
    period: "Aug 2023 — Apr 2024",
    note: "Built informational sites for local businesses rebuilding after COVID lockdowns — most of it pro bono.",
  },
  {
    company: "Happay",
    title: "SDE-1, Frontend",
    period: "Oct 2022 — May 2023",
    note: "Production frontend workflows for a large-scale Travel & Expense product: mobile workflow UX, API consumption patterns, cross-platform email rendering, and contributions to the internal UI component library used across products.",
  },
];

export const education = {
  school: "Dr. Ambedkar Institute of Technology",
  degree: "B.E. — Bachelor's in Engineering",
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
    "who spent most of them on the unglamorous half of the job — the module boundaries, the build pipeline, the deploy path, and the pager.",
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
    rest: "— and migrated eight codebases to a new asset platform with a 100% first-run success rate.",
  },
  personal: {
    label: "When I'm not shipping, you can mostly find me:",
    items: ["LEARNING GO", "GRINDING DSA PATTERNS", "READING SYSTEM DESIGN"],
  },
  closer: "For now that's all. More will land here as it happens.",
};


// Copy for the "Under the surface" prototype at /under.
export const underSurface = {
  letter: [
    "I'm Tejas, a frontend engineer in Bangalore. For over three years I've worked on what sits under the page: module boundaries, build pipelines, deploy paths, and the pager.",
    "The house is what people see. The rest of this page is what I do.",
  ],
  descend: "This is the half of frontend nobody demos.",
  rooms: {
    machines: {
      projectId: "mfe",
      title: "Four machines, one shaft",
      hint: "Pull one out. The others keep running.",
      out: "{name} is out. The other {left} are still running.",
      live: "{name} {version} is live.",
      idle: "Everything is running.",
      action: "Redeploy",
    },
    valve: {
      projectId: "infra",
      title: "Old pipe, new pipe",
      old: "Traffic runs through AWS.",
      new: "Traffic runs on bare metal. Amplify can be switched off.",
      turn: "Turn the valve",
      back: "Turn it back",
    },
    store: {
      projectId: "assets",
      title: "Eight crates, no surprises",
      start: "Eight codebases, all loading files from Cloudinary.",
      audit: "Audit the crates",
      auditing: "Looking for every asset reference...",
      audited: "Every reference is found. Safe to move.",
      move: "Move the crates",
      blocked: "Not yet. A missed reference breaks a page three weeks later.",
      moving: "Moving...",
      moved: "8 of 8 landed on S3, first try.",
      back: "Put them back",
    },
    alarm: {
      projectId: "prod",
      title: "Where the pager rings",
      calm: "All quiet. For now.",
      trip: "Trip the alarm",
      ringing: "Something broke for real users. Where is the fault?",
      below: "{name} is fine. The fault is further down.",
      above: "{name} is fine. The fault is further up.",
      found: "Found it: {fault}. Fixed, and all quiet again.",
      spots: [
        { id: "page", name: "The page", label: "Page", fault: "a script error on the page" },
        { id: "api", name: "The API", label: "API", fault: "the API sent the wrong shape" },
        { id: "service", name: "The service", label: "Service", fault: "a backend service timed out" },
      ],
    },
    workshop: {
      projectId: "bff-ts",
      alsoId: "ai-audits",
      title: "The newest dig",
      start: "The BFF is all JavaScript. Swap the parts while it runs.",
      swap: "Swap a part",
      some: "{done} of {total} parts are typed.",
      all: "All typed. The shapes come from the API schema.",
      again: "Start over",
      audit: "Run the audit",
      auditing: "Checking {area}...",
      audited: "Five areas checked, the same way every time.",
      areas: ["Security", "Code", "Speed", "UI/UX", "Vitals"],
    },
  },
  finds: ["admin", "campaigns", "pnpm"],
  layers: {
    title: "The layers underneath",
    note: "The deeper you go, the older it gets.",
    bedrock: "Bedrock",
  },
  water: {
    title: "You reached the water.",
    note: "That's as deep as it goes. If something of yours needs digging, write to me.",
  },
};
