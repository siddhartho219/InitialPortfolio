import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "latium",
    title: "Latium IDE",
    description:
      "A local-first LaTeX desktop editor with built-in AI coding agents.",
    outcome:
      "A local-first LaTeX desktop editor with built-in AI coding agents.",
    // Required by the type; the case-study page shows problem/built/howItWorks
    // instead, so this repeats the description rather than adding new text.
    longDescription:
      "A local-first LaTeX desktop editor with built-in AI coding agents.",
    tech: ["LaTeX", "Git", "Agent Client Protocol", "Ollama"],
    // Placeholder art, not a screenshot of the app.
    image: "/images/projects/latium.svg",
    featured: true,
    demo: "https://latium.cloud/",
    demoLabel: "Website",
    status: "Live · v0.1.0 on Windows",
    category: "Tools",
    role: "Software Engineer (L1), responsible for the desktop app",
    timeline: "2026 – present",
    problem:
      "Researchers and students who write LaTeX usually depend on cloud editors: they need the internet to compile, and their drafts live on someone else's server.",
    built: [
      "Coding-agent integration over the Agent Client Protocol: Claude Agent, Codex and OpenCode built in, plus a custom-command option.",
      "A review step for the agent's file edits, with snapshot undo, and a permission policy for the agent's own requests.",
      "The v0.1.0 Windows release: built from a pinned commit with checksums, and tested on two clean machines before publishing.",
    ],
    howItWorks:
      "Latium compiles offline, keeps Git history without the command line, lets people on the same network co-edit, and connects to AI assistants, including local models through Ollama, and to coding agents.",
    results: [
      "v0.1.0 published on GitHub with the installer and checksums (Dec 2026).",
    ],
  },
  {
    slug: "portfolio-cms",
    title: "Portfolio CMS",
    description:
      "An auth-gated admin panel with a schema-driven CRUD engine (Firebase Auth + Firestore) that manages this site's own content — Skills, Projects, and Experience all run through one reusable component, plus a live analytics view and a contact-message inbox. No redeploy needed to edit a word.",
    longDescription:
      "Editing portfolio content used to mean redeploying code for every text change. Built an auth-gated /dashboard with a single, reusable CollectionManager component driven by a field-schema config — the same component powers CRUD for Skills, Projects, and Experience by just changing which fields it's given, rather than writing three separate forms. Firestore handles storage, so content updates ship instantly without touching the codebase. Also includes a lightweight analytics view and an inbox for messages submitted through the site's contact form.",
    tech: ["Next.js", "Firebase Auth", "Firestore", "TypeScript"],
    image: "/images/projects/portfolio-cms.svg",
    featured: false,
    github: "https://github.com/siddhartho219/InitialPortfolio/tree/main/src/app/dashboard",
    status: "Live · Private",
    category: "Full-Stack",
  },
  {
    slug: "restaurant-robot",
    title: "Restaurant Delivery Robot",
    description:
      "Autonomous delivery robot built for an Electronics Lab course — obstacle avoidance and path-following on Arduino.",
    longDescription:
      "Built as a course project for Electronics Lab: an Arduino-based robot using ultrasonic and IR sensors for obstacle avoidance and basic path-following logic. The linked video demo shows the full system working end-to-end, both the hardware (sensors, motors, chassis) and the software (control logic) running together live.",
    tech: ["Arduino", "C++", "Sensors"],
    image: "/images/projects/restaurant-robot.svg",
    featured: false,
    video: "https://youtu.be/f3kyGRTmpDU?si=2mJFxcEOoo4LgCRj",
    status: "Course Project",
    category: "Robotics",
  },
  {
    slug: "green-computing-research",
    title: "Green Computing Research",
    description:
      "A research paper on reducing the environmental cost of running large language models, now being extended into a full paper for journal submission.",
    impact: "→ Full paper in progress for journal submission",
    longDescription:
      "Co-authored a research paper on green computing, focused on reducing the energy and compute footprint of running large language models. We are now extending the work into a full paper for journal submission.",
    tech: ["Research", "Academic Writing", "Green Computing"],
    image: "/images/projects/green-computing-research.svg",
    featured: false,
    status: "Journal paper in progress",
    category: "Research",
  },
  {
    slug: "ieee-template-crawler",
    title: "IEEE Template Crawler",
    description:
      "Manually hunting down the right IEEE template for each publication wastes real time. Built a Python + Selenium crawler that drives IEEE's official template selector across 200+ publications, with retry logic for flaky loads and structured JSON output per template.",
    impact: "→ 200+ publications, structured JSON output",
    longDescription:
      "A Python + Selenium tool that drives IEEE's template selector across roughly 200 publications, handling flaky page loads with retry logic, de-duplicating repeated templates, and exporting structured JSON metadata for each one. Built to save manual lookup time when preparing conference or journal submissions.",
    tech: ["Python", "Selenium", "Automation"],
    image: "/images/projects/ieee-template-crawler.svg",
    featured: false,
    github: "https://github.com/siddhartho219/ieee_template_crawler",
    category: "Tools",
  },
  {
    slug: "openshare",
    title: "OpenShare",
    description:
      "Phone-to-phone file transfer over local Wi-Fi, with no internet, accounts or ads.",
    outcome:
      "Phone-to-phone file transfer over local Wi-Fi, with no internet, accounts or ads.",
    impact: "→ direct device-to-device, resumable transfers",
    longDescription:
      "A Flutter app for transferring files between nearby devices over local Wi-Fi. Uses mDNS for automatic peer discovery with a QR-code fallback, HTTP range requests so interrupted transfers resume instead of restarting, and SHA-256 verification with automatic retry on corrupted chunks.",
    tech: ["Flutter", "Dart", "shelf", "mDNS", "dio", "QR codes", "SHA-256"],
    image: "/images/projects/openshare.svg",
    featured: false,
    github: "https://github.com/siddhartho219/OpenShare",
    status: "In development · V1",
    category: "Mobile",
    role: "Solo",
    timeline: "Jun 2026 – present",
    problem:
      "Most free file-sharing apps are full of ads and features nobody asked for. OpenShare does one thing: open it, pick a file, from a single photo to a full movie, and send it to a phone on the same Wi-Fi.",
    built: [
      "The sender picks files, starts a local HTTP server and announces itself on the network (mDNS).",
      "The receiver finds senders automatically, or scans a QR code with the address and a session token.",
      "Downloads resume after a dropped connection (HTTP range requests).",
      "Every file is checked against a SHA-256 manifest and retried automatically if it does not match.",
      "Devices get Pokémon-style names so people can tell them apart.",
    ],
    howItWorks:
      "The sender announces itself on the local network; the receiver fetches a manifest of files and hashes, downloads each file with resumable range requests, checks its hash, and retries or saves it.",
    diagram: "/images/projects/openshare-flow.svg",
  },
  {
    slug: "assistive-touch",
    title: "Assistive Touch",
    description:
      "My phone's physical volume button stopped working, and the existing AssistiveTouch apps I tried showed ads and lost their permissions after a few hours. Built a scoped-down replacement: a floating on-screen control, no ads, stable permission handling.",
    impact: "→ daily-use replacement, zero ads",
    longDescription:
      "After my phone's physical volume button stopped working, I tried an existing AssistiveTouch app from the Play Store, but it showed ads while online and had permission issues that made it stop working after a few hours. I built my own version scoped to exactly what I needed: a floating on-screen control, no ads, and stable permission handling.",
    tech: ["Flutter", "Dart", "Android"],
    image: "/images/projects/assistive-touch.svg",
    featured: false,
    github: "https://github.com/siddhartho219/Assistive_touch",
    status: "v1",
    category: "Mobile",
  },
  {
    slug: "bdletter",
    title: "BDletter",
    description:
      "Producing a properly formatted official Bangladeshi letter usually means re-fighting layout in Word every time. Built a LaTeX document class that handles mixed Bangla/English text, bundled fonts, and ready-made templates for school, bank, and government letter formats.",
    impact: "→ 3 official letter formats, reusable class",
    longDescription:
      "A custom LaTeX class that reproduces the specific formatting conventions of official Bangladeshi letters — mixed Bangla/English text, bundled fonts, and layout templates for school, bank, and government correspondence — so producing a properly formatted official letter doesn't mean manually fighting with layout in Word every time.",
    tech: ["LaTeX", "Typography"],
    image: "/images/projects/bdletter.svg",
    featured: false,
    github: "https://github.com/siddhartho219/BDletter",
    category: "Tools",
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    description:
      "A Chrome extension that shows where you left off on every project — community, academic, and personal — in one glance: tracks projects with category tags, parses markdown notes (paste/upload/connected local file), surfaces automatic \"checkpoint\" summaries, and shows progress bars with staleness indicators (fresh/aging/stale) via a toolbar badge and side panel.",
    longDescription:
      "A Chrome extension for keeping track of where you left off across every project — community, academic, and personal. It tracks projects with category tags, parses markdown notes (paste, upload, or a connected local file), and surfaces automatic \"checkpoint\" summaries so a half-finished thread never goes cold. Progress bars and staleness indicators (fresh / aging / stale) show the state of each project at a glance through a toolbar badge and a side panel. v1 (Phases 0-7) is complete per its own README status. Built with Vite, @crxjs/vite-plugin, and TypeScript, with chrome.storage.local for persistence and hand-rolled markdown checkpoint-heuristic parsing. Includes a full options page (editable staleness thresholds, default category, export/import as validated JSON, and a reset action), first-run onboarding, and 107 tests across 5 suites covering storage, parsing heuristics, time bucketing, the background file-poll worker, and staleness boundary logic.",
    tech: ["TypeScript", "Vite", "Chrome Extensions", "chrome.storage"],
    image: "/images/projects/breadcrumb.svg",
    featured: false,
    github: "https://github.com/siddhartho219/Breadcrumb",
    status: "v1 · Unpublished",
    category: "Tools",
  },
];
