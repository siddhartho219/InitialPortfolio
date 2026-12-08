// Experience section: Work (one organisation, its roles newest first) across
// the top, then Education with GitHub activity | Highlights.
// Layout from src/app/preview/experience-v1b. Server component, so the
// GitHub chart is fetched on the server; the columns and the Highlights
// toggle are small client components.
import AnimateSection from "@/components/ui/AnimateSection";
import { EDUCATION, HIGHLIGHTS, WORK, type WorkRole } from "@/data/experience";

import ExperienceColumn from "./ExperienceColumn";
import GithubActivity from "./GithubActivity";
import HighlightsList from "./HighlightsList";

function RoleDescription({ role }: { role: WorkRole }) {
  const link = role.link;
  const at = link ? role.description.indexOf(link.text) : -1;
  if (!link || at < 0) return <>{role.description}</>;
  return (
    <>
      {role.description.slice(0, at)}
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.text}
      </a>
      {role.description.slice(at + link.text.length)}
    </>
  );
}

export default function Experience() {
  const education = EDUCATION.filter((item) => !item.hidden);
  const highlights = HIGHLIGHTS.filter((item) => !item.hidden);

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
        .experience__column--work {
          grid-column: 1 / -1;
          padding-bottom: var(--space-8);
          border-bottom: 1px solid var(--border);
        }
        @media (max-width: 767px) {
          .experience__grid {
            grid-template-columns: 1fr;
          }
        }

        /* ── Timeline ──────────────────────────────────────── */
        .experience__column-title {
          font-family: var(--fm);
          font-size: var(--fs-label);
          letter-spacing: var(--ls-wide);
          text-transform: uppercase;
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
          max-width: 62ch;
        }
        .experience__desc a {
          color: var(--accent);
          text-decoration: underline;
          text-underline-offset: 3px;
          text-decoration-color: color-mix(in srgb, var(--accent) 45%, transparent);
        }
        .experience__desc a:hover {
          text-decoration-color: var(--accent);
        }
        .experience__desc a:focus-visible {
          outline: 2px solid color-mix(in srgb, var(--accent) 70%, transparent);
          outline-offset: 2px;
          border-radius: 2px;
        }

        /* ── Work: one organisation, its roles ─────────────── */
        .experience__column--work .experience__column-title {
          color: var(--accent);
        }
        .experience__org {
          font-family: var(--fd);
          font-weight: 800;
          font-size: var(--fs-title-lg);
          line-height: var(--lh-heading);
          letter-spacing: var(--ls-heading);
          color: var(--text);
          margin: 0 0 var(--space-5);
        }
        .experience__roles {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: var(--space-8);
        }
        @media (max-width: 767px) {
          .experience__roles {
            grid-template-columns: 1fr;
          }
          .experience__roles .experience__item {
            padding-bottom: 1.75rem;
          }
          .experience__roles .experience__item:last-child {
            padding-bottom: 0;
          }
        }
        @media (min-width: 768px) {
          .experience__roles .experience__item {
            padding-bottom: 0;
          }
        }
        .experience__column--work .experience__timeline::before {
          width: 2px;
          left: -0.5px;
          background: linear-gradient(
            to bottom,
            var(--accent),
            color-mix(in srgb, var(--accent) 25%, transparent)
          );
        }
        .experience__column--work .experience__dot {
          width: 13px;
          height: 13px;
          top: 0.2rem;
          border-color: var(--accent);
          transform: translateX(calc(-50% + 0.5px));
        }
        .experience__column--work .experience__item--active .experience__dot {
          background: var(--accent);
          box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent),
            0 0 18px color-mix(in srgb, var(--accent) 45%, transparent);
        }
        .experience__role-line {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 0.25rem 0.6rem;
          margin: 0 0 0.6rem;
        }
        .experience__column--work .experience__role {
          font-size: var(--fs-body);
          font-weight: 600;
          color: var(--violet-s);
          margin: 0;
        }
        .experience__column--work .experience__year {
          display: inline;
          font-size: var(--fs-label);
          margin: 0;
        }
        .experience__sep {
          color: var(--text-m);
        }
        .experience__column--work .experience__desc {
          font-size: var(--fs-body);
          color: var(--text-s);
        }

        /* ── Highlights toggle ─────────────────────────────── */
        .experience__item--revealed {
          animation: experience-reveal 0.28s ease both;
        }
        @keyframes experience-reveal {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
        }
        .experience__more {
          margin: var(--space-5) 0 0 1.25rem;
          padding: 8px 14px;
          font-family: var(--fm);
          font-size: var(--fs-sm);
          color: var(--text);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 999px;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .experience__more:hover {
          border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
          background: var(--surface-h);
        }
        .experience__more:focus-visible {
          outline: 2px solid color-mix(in srgb, var(--accent) 70%, transparent);
          outline-offset: 3px;
        }

        /* ── GitHub activity, dark cells ───────────────────── */
        .experience__github {
          margin-top: var(--space-7);
        }
        .experience__github-label {
          font-family: var(--fm);
          font-size: var(--fs-caption);
          color: var(--text-m);
          letter-spacing: var(--ls-wide);
          margin: 0 0 0.75rem;
        }
        .experience__github-chart {
          display: block;
          width: 100%;
          height: auto;
          padding: 0.75rem;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: color-mix(in srgb, var(--bg) 70%, transparent);
          box-sizing: border-box;
        }
        .experience__github-cell {
          fill: rgba(255, 255, 255, 0.06);
        }
        .experience__github-cell--on {
          fill: var(--accent);
        }
        .experience__github-month {
          font-family: var(--fm);
          font-size: 9px;
          fill: var(--text-m);
        }
      `}</style>

      <section id="experience" className="experience">
        <AnimateSection className="experience__grid" variant="fade">
          <ExperienceColumn className="experience__column--work">
            <h3 className="experience__column-title">Work</h3>
            <p className="experience__org">{WORK.org}</p>
            <ul className="experience__timeline experience__roles">
              {WORK.roles.map((r) => (
                <li
                  key={r.role}
                  className={`experience__item${r.active ? " experience__item--active" : ""}`}
                >
                  <span className="experience__dot" aria-hidden="true" />
                  <p className="experience__role-line">
                    <span className="experience__role">{r.role}</span>
                    <span className="experience__sep" aria-hidden="true">
                      ·
                    </span>
                    <span className="experience__year">{r.period}</span>
                  </p>
                  <p className="experience__desc">
                    <RoleDescription role={r} />
                  </p>
                </li>
              ))}
            </ul>
          </ExperienceColumn>

          <ExperienceColumn>
            <h3 className="experience__column-title">Education</h3>
            <ul className="experience__timeline">
              {education.map((item) => (
                <li
                  key={`${item.period}-${item.role}`}
                  className={`experience__item${item.active ? " experience__item--active" : ""}`}
                >
                  <span className="experience__dot" aria-hidden="true" />
                  <span className="experience__year">{item.period}</span>
                  <p className="experience__role">{item.role}</p>
                  <p className="experience__place">{item.place}</p>
                  <p className="experience__desc">{item.description}</p>
                </li>
              ))}
            </ul>
            <GithubActivity />
          </ExperienceColumn>

          <ExperienceColumn>
            <h3 className="experience__column-title">Highlights</h3>
            <HighlightsList items={highlights} />
          </ExperienceColumn>
        </AnimateSection>
      </section>
    </>
  );
}
