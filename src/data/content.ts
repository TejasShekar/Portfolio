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
  /** The company it was built for. */
  org: string;
  /** The result, in a few words. */
  title: string;
  /** What was done and what it changed, in one or two short sentences. How it was done is for the interview. */
  subtitle: string;
};

export const projects: Project[] = [
  {
    id: "mfe",
    org: "Onsurity",
    title: "Two eras of React, one platform",
    subtitle: "Old and new apps run together on micro-frontends, and each team can ship on its own.",
  },
  {
    id: "admin",
    org: "Onsurity",
    title: "Page loads from 7s to 2s",
    subtitle: "An audit, then a rewrite of the admin dashboard. Builds also went from 8 minutes to under 2.",
  },
  {
    id: "campaigns",
    org: "Onsurity",
    title: "Over ₹10 lakh, no engineer needed",
    subtitle: "Tools that let other teams launch campaigns themselves, 4 to 5 days faster each time.",
  },
  {
    id: "assets",
    org: "Onsurity",
    title: "Eight codebases, first try",
    subtitle: "Every asset moved from Cloudinary to S3. The same tools later cut a rebrand from a week to a day.",
  },
  {
    id: "infra",
    org: "Onsurity",
    title: "Off Amplify, onto our own metal",
    subtitle: "Every frontend app moved from AWS hosting to our own servers, with new pipelines to build and deploy.",
  },
  {
    id: "pnpm",
    org: "Onsurity",
    title: "Eight repos, zero freeze",
    subtitle: "All moved from npm to pnpm, while the teams kept shipping.",
  },
  {
    id: "prod",
    org: "Onsurity",
    title: "First to get the call",
    subtitle: "I owned the frontend in production, and followed each problem to its cause, even into the backend.",
  },
  {
    id: "claims",
    org: "Onsurity",
    title: "Everything for a claim in one place",
    subtitle: "Notifications, tickets, audit trails and bulk downloads for the team that handles claims.",
  },
  {
    id: "admin-tools",
    org: "Onsurity",
    title: "Less manual work, team by team",
    subtitle: "Admin tools that replaced slow, manual steps for finance, account managers and communications.",
  },
  {
    id: "bff-ts",
    org: "Hyperface",
    title: "1,000+ files, ten days early",
    subtitle: "I led a move from JavaScript to TypeScript. Nothing changed for users, and we found about 250 old bugs.",
  },
  {
    id: "agents",
    org: "Hyperface",
    title: "One rulebook for every AI agent",
    subtitle: "Repo rules, checked in CI, so code from any AI agent stays consistent and easy to review.",
  },
  {
    id: "security",
    org: "Hyperface",
    title: "Security fixes for every live version",
    subtitle: "Updates carried back to each release line that customers run. Open alerts fell by over 60%.",
  },
  {
    id: "errors",
    org: "Hyperface",
    title: "The alarm that had gone quiet",
    subtitle: "Browser errors no longer reached our error tracker. I found out why, and repaired it.",
  },
  {
    id: "process",
    org: "Hyperface",
    title: "Numbers before opinions",
    subtitle: "What slows down code review, and what lets bugs through, measured from the repo's own history.",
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
export type Card = { id: string; title: string; subtitle: string };
export const projectCard = (id: string): Card => {
  const { title, subtitle } = projects.find((p) => p.id === id)!;
  return { id, title, subtitle };
};

export const letter = {
  // the first screen, in the order it appears
  hello: {
    hi: "Hi,",
    name: `I'm ${profile.name} ${profile.surname}`,
    text: "A software engineer in Bangalore who builds for the person on the other side of the screen. I started with what people see. Over five years, I've grown into what keeps it running: architecture, servers and delivery pipelines.",
    talk: "Say hello",
    resume: "Résumé",
    scroll: "Scroll down to walk through my story",
  },
  close: "Close",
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
        { id: "trips", title: "Trips that know their expenses", subtitle: "Trips and expense reports, linked together. Plus a chauffeur service for flights that runs on config." },
        { id: "emails", title: "Emails that fit every inbox", subtitle: "I rebuilt every template on my own, so they read well on any device and in any browser." },
        { id: "search", title: "Fewer calls to the API", subtitle: "Search fields now check the input first and scroll to the mistake, instead of asking the API to find it." },
        { id: "drawers", title: "Cards you can swipe", subtitle: "Swipeable drawers in place of clumsy static cards, for a better mobile UI." },
        { id: "widgets", title: "Built once, used by many", subtitle: "Components I improved and extended in Happay Widgets, the in-house library that other teams use too." },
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
