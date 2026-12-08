"use client";

import { motion } from "framer-motion";

import AnimateSection from "@/components/ui/AnimateSection";
import { fadeUp } from "@/lib/motion";
import { GH_USER } from "@/data/contact";

type TimelineItem = {
  period: string;
  role: string;
  place: string;
  description: string;
  active?: boolean;
  hidden?: boolean;
};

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

function TimelineColumn({
  title,
  items,
  showGithub,
}: {
  title: string;
  items: TimelineItem[];
  showGithub?: boolean;
}) {
  return (
    <motion.div className="experience__column" variants={fadeUp}>
      <h3 className="experience__column-title">{title}</h3>
      <ul className="experience__timeline">
        {items.filter((item) => !item.hidden).map((item) => (
          <li
            key={`${item.period}-${item.role}`}
            className={`experience__item${item.active ? " experience__item--active" : ""}`}
          >
            <span className="experience__dot" aria-hidden="true" />
            <div className="experience__content">
              <span className="experience__year">{item.period}</span>
              <p className="experience__role">{item.role}</p>
              <p className="experience__place">{item.place}</p>
              <p className="experience__desc">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
      {showGithub ? (
        <div className="experience__github">
          <p className="experience__github-label">GITHUB ACTIVITY</p>
          <img
            src={`https://ghchart.rshah.org/00e5ff/${GH_USER}`}
            alt={`${GH_USER} GitHub contribution chart`}
            loading="lazy"
            className="experience__github-chart"
          />
        </div>
      ) : null}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <>
      <style>{`
        .experience {
          padding: var(--section-pad);
        }
        .experience__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-8);
          max-width: 1120px;
          margin: 0 auto;
        }
        @media (max-width: 767px) {
          .experience__grid {
            grid-template-columns: 1fr;
          }
        }
        .experience__column-title {
          font-family: var(--fm);
          font-size: var(--fs-label);
          letter-spacing: var(--ls-wide);
          color: var(--text-s);
          margin: 0 0 var(--space-5);
        }
        .experience__timeline {
          list-style: none;
          margin: 0;
          padding: 0 0 0 1.25rem;
          position: relative;
        }
        .experience__timeline::before {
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
        .experience__item {
          position: relative;
          padding: 0 0 1.75rem 1.25rem;
        }
        .experience__item:last-child {
          padding-bottom: 0;
        }
        .experience__dot {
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
        .experience__item--active .experience__dot {
          border-color: var(--accent);
        }
        .experience__year {
          display: block;
          font-family: var(--fm);
          font-size: var(--fs-caption);
          color: var(--accent);
          letter-spacing: var(--ls-label);
          margin-bottom: 0.35rem;
        }
        .experience__role {
          font-family: var(--fb);
          font-size: var(--fs-title);
          font-weight: 600;
          color: var(--text);
          margin: 0 0 0.25rem;
          line-height: var(--lh-title);
        }
        .experience__place {
          font-family: var(--fm);
          font-size: var(--fs-caption);
          color: var(--text-s);
          margin: 0 0 0.5rem;
          text-transform: uppercase;
          letter-spacing: var(--ls-label);
        }
        .experience__desc {
          font-family: var(--fb);
          font-size: var(--fs-sm);
          color: var(--text-m);
          line-height: var(--lh-body);
          margin: 0;
        }
        .experience__github {
          margin-top: var(--space-6);
        }
        .experience__github-label {
          font-family: var(--fm);
          font-size: var(--fs-caption);
          color: var(--text-m);
          letter-spacing: var(--ls-wide);
          margin: 0 0 0.75rem;
        }
        .experience__github-chart {
          width: 100%;
          border-radius: 8px;
          border: 1px solid var(--border);
          filter: hue-rotate(200deg) saturate(1.4) brightness(0.85);
        }
      `}</style>

      <section id="experience" className="experience">
        <AnimateSection className="experience__grid" variant="fade">
          <TimelineColumn title="EDUCATION" items={EDUCATION} />
          <TimelineColumn title="HIGHLIGHTS" items={HIGHLIGHTS} showGithub />
        </AnimateSection>
      </section>
    </>
  );
}
