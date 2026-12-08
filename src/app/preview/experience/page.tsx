// PREVIEW ONLY — proposed Experience layout with a Work group.
// Not linked from the site. Experience.tsx is unchanged; Education and
// Highlights below mirror its data (Part A) because it does not export them.
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { GH_USER } from "@/data/contact";

export const metadata: Metadata = {
  title: "Preview: Experience layout",
  robots: { index: false, follow: false, nocache: true },
};

type TimelineItem = {
  period: string;
  role: string;
  place: string;
  description: ReactNode;
  active?: boolean;
  hidden?: boolean;
};

const WORK: TimelineItem[] = [
  {
    period: "2026 – present",
    role: "Software Engineer (L1)",
    place: "Ogro Projukti",
    description: (
      <>
        Responsible for the{" "}
        <a href="https://latium.cloud/" target="_blank" rel="noopener noreferrer">
          Latium
        </a>{" "}
        desktop app. Integrated external AI coding agents into it, and built and
        published its v0.1.0 Windows release: local build from a pinned commit,
        checksums, and tests on two clean machines.
      </>
    ),
    active: true,
  },
  {
    period: "2026",
    role: "Software Engineering Intern",
    place: "Ogro Projukti",
    description:
      "Joined the early team; learned production software architecture and full-stack development while shipping to team deadlines.",
  },
];

const EDUCATION: TimelineItem[] = [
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

const HIGHLIGHTS: TimelineItem[] = [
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
    active: true,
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
    place: "Course research, ICCIT (in review)",
    description: "Co-authored paper prepared for short/blind-review submission.",
  },
  {
    period: "2024",
    role: "Embedded Systems Lab",
    place: "Microprocessor Lab · Arduino/ESP32",
    description: "Built a smart-dustbin prototype exploring sensor-triggered automation.",
  },
];

function Timeline({
  title,
  items,
  work,
  showGithub,
  className = "",
}: {
  title: string;
  items: TimelineItem[];
  work?: boolean;
  showGithub?: boolean;
  className?: string;
}) {
  return (
    <div className={`xp__column${work ? " xp__column--work" : ""} ${className}`}>
      <h3 className="xp__column-title">{title}</h3>
      <ul className="xp__timeline">
        {items
          .filter((item) => !item.hidden)
          .map((item) => (
            <li
              key={`${item.period}-${item.role}`}
              className={`xp__item${item.active ? " xp__item--active" : ""}`}
            >
              <span className="xp__dot" aria-hidden="true" />
              <span className="xp__year">{item.period}</span>
              {work ? (
                <>
                  <p className="xp__org">{item.place}</p>
                  <p className="xp__role">{item.role}</p>
                </>
              ) : (
                <>
                  <p className="xp__role">{item.role}</p>
                  <p className="xp__place">{item.place}</p>
                </>
              )}
              <p className="xp__desc">{item.description}</p>
            </li>
          ))}
      </ul>
      {showGithub ? (
        <div className="xp__github">
          <p className="xp__github-label">GITHUB ACTIVITY</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/00e5ff/${GH_USER}`}
            alt={`${GH_USER} GitHub contribution chart`}
            loading="lazy"
            className="xp__github-chart"
          />
        </div>
      ) : null}
    </div>
  );
}

export default function ExperiencePreview() {
  return (
    <main className="xp-preview">
      <style>{`
        .xp-preview {
          padding-top: 4.5rem;
        }
        .xp-variant {
          padding: var(--section-pad);
        }
        .xp-variant + .xp-variant {
          border-top: 1px dashed var(--border-h);
        }
        .xp-variant__label {
          max-width: 1120px;
          margin: 0 auto var(--space-7);
          font-family: var(--fd);
          font-weight: 800;
          font-size: var(--fs-h2);
          line-height: var(--lh-heading);
          letter-spacing: var(--ls-heading);
          color: var(--violet-s);
        }
        @media (max-width: 767px) {
          .xp-variant {
            padding: 4rem 1.25rem;
          }
        }

        /* ── Layouts ───────────────────────────────────────── */
        .xp-grid {
          display: grid;
          gap: var(--space-8);
          max-width: 1120px;
          margin: 0 auto;
        }
        /* Variant 1: Work full width, then Education | Highlights */
        .xp-grid--stacked {
          grid-template-columns: 1fr 1fr;
        }
        .xp-grid--stacked .xp__column--work {
          grid-column: 1 / -1;
          padding-bottom: var(--space-8);
          border-bottom: 1px solid var(--border);
        }
        .xp-grid--stacked .xp__column--work .xp__timeline {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: var(--space-8);
        }
        .xp-grid--stacked .xp__column--work .xp__item {
          padding-bottom: 0;
        }
        /* Variant 2: three columns, Work first and widest */
        .xp-grid--columns {
          grid-template-columns: 1.35fr 1fr 1fr;
          gap: var(--space-7);
        }
        @media (max-width: 1023px) {
          .xp-grid--columns {
            grid-template-columns: 1fr 1fr;
          }
          .xp-grid--columns .xp__column--work {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 767px) {
          .xp-grid--stacked,
          .xp-grid--columns,
          .xp-grid--stacked .xp__column--work .xp__timeline {
            grid-template-columns: 1fr;
          }
          .xp-grid--stacked .xp__column--work .xp__item {
            padding-bottom: 1.75rem;
          }
          .xp-grid--stacked .xp__column--work .xp__item:last-child {
            padding-bottom: 0;
          }
        }

        /* ── Timeline (same as Experience.tsx) ─────────────── */
        .xp__column-title {
          font-family: var(--fm);
          font-size: var(--fs-label);
          letter-spacing: var(--ls-wide);
          text-transform: uppercase;
          color: var(--text-s);
          margin: 0 0 var(--space-5);
        }
        .xp__timeline {
          list-style: none;
          margin: 0;
          padding: 0 0 0 1.25rem;
          position: relative;
        }
        .xp__timeline::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 1px;
          background: linear-gradient(
            to bottom,
            color-mix(in srgb, var(--accent) 50%, transparent),
            transparent
          );
        }
        .xp__item {
          position: relative;
          padding: 0 0 1.75rem 1.25rem;
        }
        .xp__item:last-child {
          padding-bottom: 0;
        }
        .xp__dot {
          position: absolute;
          left: -1.25rem;
          top: 0.15rem;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          transform: translateX(calc(-50% - 0.5px));
          background: var(--bg);
          border: 2px solid var(--text-m);
          box-sizing: border-box;
        }
        .xp__item--active .xp__dot {
          border-color: var(--accent);
        }
        .xp__year {
          display: block;
          font-family: var(--fm);
          font-size: var(--fs-caption);
          color: var(--accent);
          letter-spacing: var(--ls-label);
          margin-bottom: 0.35rem;
        }
        .xp__role {
          font-family: var(--fb);
          font-size: var(--fs-title);
          font-weight: 600;
          color: var(--text);
          margin: 0 0 0.25rem;
          line-height: var(--lh-title);
        }
        .xp__place {
          font-family: var(--fm);
          font-size: var(--fs-caption);
          color: var(--text-s);
          margin: 0 0 0.5rem;
          text-transform: uppercase;
          letter-spacing: var(--ls-label);
        }
        .xp__desc {
          font-family: var(--fb);
          font-size: var(--fs-sm);
          color: var(--text-m);
          line-height: var(--lh-body);
          margin: 0;
          max-width: 62ch;
        }
        .xp__github {
          margin-top: var(--space-6);
        }
        .xp__github-label {
          font-family: var(--fm);
          font-size: var(--fs-caption);
          color: var(--text-m);
          letter-spacing: var(--ls-wide);
          margin: 0 0 0.75rem;
        }
        .xp__github-chart {
          width: 100%;
          border-radius: 8px;
          border: 1px solid var(--border);
          filter: hue-rotate(200deg) saturate(1.4) brightness(0.85);
        }

        /* ── Work: the strongest group ─────────────────────── */
        .xp__column--work .xp__column-title {
          color: var(--accent);
        }
        .xp__column--work .xp__timeline::before {
          width: 2px;
          left: -0.5px;
          background: linear-gradient(
            to bottom,
            var(--accent),
            color-mix(in srgb, var(--accent) 25%, transparent)
          );
        }
        .xp__column--work .xp__dot {
          width: 13px;
          height: 13px;
          top: 0.05rem;
          border-color: var(--accent);
          transform: translateX(calc(-50% + 0.5px));
        }
        .xp__column--work .xp__item--active .xp__dot {
          background: var(--accent);
          box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent),
            0 0 18px color-mix(in srgb, var(--accent) 45%, transparent);
        }
        .xp__column--work .xp__year {
          font-size: var(--fs-label);
        }
        .xp__org {
          font-family: var(--fd);
          font-weight: 800;
          font-size: var(--fs-title-lg);
          line-height: var(--lh-heading);
          letter-spacing: var(--ls-heading);
          color: var(--text);
          margin: 0 0 0.2rem;
        }
        .xp__column--work .xp__role {
          font-size: var(--fs-body);
          font-weight: 500;
          color: var(--violet-s);
          margin-bottom: 0.6rem;
        }
        .xp__column--work .xp__desc {
          font-size: var(--fs-body);
          color: var(--text-s);
        }
        .xp__desc a {
          color: var(--accent);
          text-decoration: underline;
          text-underline-offset: 3px;
          text-decoration-color: color-mix(in srgb, var(--accent) 45%, transparent);
        }
        .xp__desc a:hover {
          text-decoration-color: var(--accent);
        }
        .xp__desc a:focus-visible {
          outline: 2px solid color-mix(in srgb, var(--accent) 70%, transparent);
          outline-offset: 2px;
          border-radius: 2px;
        }
      `}</style>

      <section className="xp-variant" aria-labelledby="xp-v1">
        <h2 id="xp-v1" className="xp-variant__label">
          Variant 1
        </h2>
        <div className="xp-grid xp-grid--stacked">
          <Timeline title="Work" items={WORK} work />
          <Timeline title="Education" items={EDUCATION} />
          <Timeline title="Highlights" items={HIGHLIGHTS} showGithub />
        </div>
      </section>

      <section className="xp-variant" aria-labelledby="xp-v2">
        <h2 id="xp-v2" className="xp-variant__label">
          Variant 2
        </h2>
        <div className="xp-grid xp-grid--columns">
          <Timeline title="Work" items={WORK} work />
          <Timeline title="Education" items={EDUCATION} />
          <Timeline title="Highlights" items={HIGHLIGHTS} showGithub />
        </div>
      </section>
    </main>
  );
}
