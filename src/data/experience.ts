export type TimelineItem = {
  period: string;
  role: string;
  place: string;
  description: string;
  active?: boolean;
  hidden?: boolean;
};

export type WorkRole = {
  period: string;
  role: string;
  description: string;
  /** Optional inline link: `text` must occur in `description`. */
  link?: { text: string; href: string };
  active?: boolean;
};

export const WORK: { org: string; roles: WorkRole[] } = {
  org: "Ogro Projukti",
  // Newest first.
  roles: [
    {
      period: "2026 – present",
      role: "Software Engineer (L1)",
      description:
        "Responsible for the Latium desktop app. Integrated external AI coding agents into it, and built and published its v0.1.0 Windows release: local build from a pinned commit, checksums, and tests on two clean machines.",
      link: { text: "Latium", href: "https://latium.cloud/" },
      active: true,
    },
    {
      period: "2026",
      role: "Software Engineering Intern",
      description:
        "Joined the early team; learned production software architecture and full-stack development while shipping to team deadlines.",
    },
  ],
};

export const EDUCATION: TimelineItem[] = [
  {
    period: "2022 → PRESENT",
    role: "B.Sc. Computer Science & Engineering",
    place: "United International University · Dhaka BD",
    description: "Final-year design project (FYDP) in progress.",
    active: true,
  },
  {
    period: "2018 → 2020",
    role: "Higher Secondary Certificate",
    place: "University Laboratory School & College · Science",
    description: "GPA 5.00. Physics, Chemistry, Mathematics.",
  },
  {
    period: "2018",
    role: "Secondary School Certificate",
    place: "Shamsul Haque Khan School & College · Science",
    description: "GPA 5.00.",
  },
];

export const HIGHLIGHTS: TimelineItem[] = [
  {
    period: "Dec 2026",
    role: "Tech Transfer Day 2026",
    place: "[TBC after the event]",
    description: "[TBC]",
    hidden: true,
  },
  {
    period: "Nov 2026",
    role: "Bangladesh AI Business Summit 2026",
    place: "BCFCC, Dhaka",
    description: "Ogro Projukti's own stall, sponsored by UIU",
  },
  {
    period: "Sep 2026",
    role: "Bangladesh Innovation Fair 2026",
    place: "Novo Theatre, Dhaka",
    description: "Joint UIU stall of four projects, including Ogro Projukti",
  },
  {
    period: "2026",
    role: "12-Hour Online Hackathon",
    place: "UIU Developers Hub",
    description: "Stage-0 intra-university hackathon, 5 PM–7 AM overnight build.",
  },
  {
    period: "2025–26",
    role: "UIU HackDay",
    place: "UIU Developers Hub × UIU Computer Club",
    description: "First-ever UIU HackDay, 6-hour on-site build, mystery theme revealed at start.",
  },
  {
    period: "Ongoing",
    role: "Green Computing Research",
    place: "Course research",
    description: "Co-authoring a paper on reducing the energy cost of running large language models; a full journal paper is in progress.",
  },
  {
    period: "2024",
    role: "Embedded Systems Lab",
    place: "Microprocessor Lab · Arduino/ESP32",
    description: "Built a smart-dustbin prototype exploring sensor-triggered automation.",
  },
];
