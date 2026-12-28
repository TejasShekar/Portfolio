// Copy for the street in cross-section, the second design of this site. It is not linked from anywhere: see
// `pages/[street].astro`. Projects, recommendations and the résumé come from `content.ts`, so they are written once.
import { letter, profile } from "./content";

export const street = {
  headline: profile.role,
  place: "in Bangalore",
  line: "I build for the person on the other side of the screen.",
  letter: [
    "I started with what people see. Over five years, I've grown into what keeps it running: architecture, servers and delivery pipelines.",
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
    { id: "hyperface", company: "Hyperface", sky: "night", slides: ["workshop", "foundation"] },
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
    workshop: "TypeScript",
    foundation: "Also built",
    notes: "Kind words",
  } as Record<string, string>,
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
      title: "Swapping parts on the move",
      story: letter.jobs.find((j) => j.id === "hyperface")!.story[0],
      start: "All of it is JavaScript.",
      some: "{done} of {total} parts are typed.",
      all: "All typed. Nothing changed for the people who use it.",
      checks: ["Batch 1", "Batch 2", "Batch 3", "Batch 4"],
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
  // the projects without a drawing of their own, by slide
  finds: {
    finds: { title: "Also dug up on the way", ids: ["admin", "campaigns", "claims", "admin-tools", "pnpm"] },
    foundation: { title: "The foundation for everyone else", ids: ["agents", "security", "errors", "process"] },
  },
  skills: { title: "What I work with", record: "Where I've worked", education: "Education" },
  water: { title: letter.end.title, note: letter.end.text },
};
