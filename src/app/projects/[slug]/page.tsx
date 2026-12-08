import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import type { Project } from "@/types";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GitBranch } from "lucide-react";

import { projects } from "@/data/projects";
import Container from "@/components/layout/Container";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return {};

  const description = project.outcome ?? project.description;
  const shareTitle = `${project.title} — Siddartho Sarker Bipro`;

  // openGraph/twitter replace the root layout's objects (shallow merge), so
  // the layout's other fields are repeated here. Images come from the
  // opengraph-image / twitter-image files next to this page.
  return {
    title: project.title,
    description,
    openGraph: {
      title: shareTitle,
      description,
      url: `/projects/${project.slug}`,
      siteName: "Siddartho Sarker Bipro",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
    },
  };
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="cs-section" aria-labelledby={`cs-${id}`}>
      <h2 id={`cs-${id}`} className="cs-section__title">
        {title}
      </h2>
      <div className="cs-section__body">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="cs-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const has = (list?: unknown[]) => Boolean(list && list.length > 0);

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project: Project | undefined = projects[index];

  if (!project) notFound();

  const prev = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  const glance = [
    { term: "Role", value: project.role },
    { term: "Timeline", value: project.timeline },
    { term: "Team", value: project.team },
  ].filter((cell): cell is { term: string; value: string } => Boolean(cell.value));

  const hasCaseStudy = Boolean(
    project.problem || has(project.built) || project.howItWorks,
  );
  const isLive = project.status?.startsWith("Live") ?? false;

  return (
    <main className="cs">
      <style>{`
        .cs {
          padding: 7.5rem 0 5rem;
          color: var(--text);
          font-family: var(--fb);
        }

        /* header */
        .cs-header {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 1.75rem;
          align-items: start;
        }
        @media (min-width: 1024px) {
          .cs-header {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
            column-gap: 4rem;
            row-gap: 2.25rem;
          }
          .cs-title {
            grid-column: 1 / -1;
          }
        }
        .cs-title {
          font-family: var(--fd);
          font-weight: 800;
          font-size: clamp(2.4rem, 9vw, 5.75rem);
          line-height: var(--lh-display);
          letter-spacing: var(--ls-display);
          margin: 0;
          overflow-wrap: anywhere;
        }
        .cs-outcome {
          margin: 0;
          max-width: 34ch;
          font-size: clamp(1.05rem, 2.2vw, 1.3rem);
          line-height: var(--lh-title);
          color: var(--text-s);
        }
        .cs-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          margin-top: 1.75rem;
        }
        .cs-chip {
          text-transform: none;
        }
        .cs-chip--live {
          color: var(--green);
          border-color: color-mix(in srgb, var(--green) 30%, transparent);
        }
        .cs-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: var(--fs-sm);
          padding: 6px 12px;
        }
        .cs-media {
          position: relative;
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          aspect-ratio: 16 / 10;
          background: linear-gradient(
            135deg,
            color-mix(in srgb, var(--accent) 7%, var(--bg)),
            color-mix(in srgb, var(--violet) 10%, var(--bg))
          );
        }
        .cs-media__img {
          object-fit: contain;
          padding: 8%;
        }

        /* at a glance: rows on phones, columns from 768px */
        .cs-glance {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          margin: 3.5rem 0 1rem;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }
        .cs-glance__item {
          display: grid;
          grid-template-columns: 5.5rem minmax(0, 1fr);
          gap: 1rem;
          padding: 1rem 0;
        }
        .cs-glance__item + .cs-glance__item {
          border-top: 1px solid var(--border);
        }
        @media (min-width: 768px) {
          .cs-glance {
            grid-template-columns: var(--glance-cols);
          }
          .cs-glance__item {
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
            padding: 1.1rem 1.25rem 1.25rem 0;
          }
          .cs-glance__item + .cs-glance__item {
            border-top: 0;
            padding-left: 1.25rem;
            border-left: 1px solid var(--border);
          }
        }
        .cs-glance__term {
          font-size: var(--fs-sm);
          color: var(--text-m);
          margin: 0;
        }
        .cs-glance__value {
          margin: 0;
          font-size: var(--fs-body);
          line-height: var(--lh-sm);
        }

        /* sections */
        .cs-section {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 1rem;
          padding: 2.75rem 0;
          border-bottom: 1px solid var(--border);
        }
        @media (min-width: 1024px) {
          .cs-section {
            grid-template-columns: 15rem minmax(0, 1fr);
            gap: 4rem;
          }
        }
        .cs-section__title {
          font-family: var(--fd);
          font-weight: 700;
          font-size: 1.35rem;
          line-height: var(--lh-heading);
          letter-spacing: var(--ls-heading);
          margin: 0;
        }
        .cs-section__body {
          max-width: 68ch;
          font-size: 1rem;
          line-height: var(--lh-body);
          color: var(--text-s);
        }
        .cs-section__body > p {
          margin: 0;
        }
        .cs-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .cs-section__body > p + .cs-list {
          margin-top: 1.25rem;
        }
        .cs-list li {
          position: relative;
          padding-left: 1.4rem;
          color: var(--text);
        }
        .cs-list li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.75em;
          width: 0.6rem;
          height: 1.5px;
          background: var(--accent);
        }
        .cs-challenge__title {
          margin: 0 0 0.6rem;
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text);
        }
        .cs-diagram {
          margin: 2rem 0 0;
          max-width: 380px;
        }
        .cs-diagram img {
          display: block;
          width: 100%;
          height: auto;
        }

        /* gallery */
        .cs-gallery {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .cs-gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        .cs-gallery figure {
          margin: 0;
        }
        .cs-gallery img {
          display: block;
          width: 100%;
          height: auto;
          border: 1px solid var(--border);
          border-radius: 10px;
        }
        .cs-gallery figcaption {
          margin-top: 0.6rem;
          font-size: var(--fs-sm);
          color: var(--text-m);
        }

        /* previous / next */
        .cs-pager {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          margin-top: 3rem;
        }
        @media (min-width: 768px) {
          .cs-pager {
            grid-template-columns: 1fr 1fr;
          }
        }
        .cs-pager__link {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          padding: 1.25rem 1.4rem;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--surface);
          text-decoration: none;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .cs-pager__link:hover {
          border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
          background: var(--surface-h);
        }
        .cs-pager__link--next {
          text-align: right;
        }
        @media (min-width: 768px) {
          .cs-pager__link--next {
            grid-column: 2;
          }
        }
        .cs-pager__dir {
          font-size: var(--fs-sm);
          color: var(--text-m);
        }
        .cs-pager__title {
          font-family: var(--fd);
          font-weight: 700;
          font-size: 1.2rem;
          color: var(--text);
        }
        .cs-all {
          display: flex;
          justify-content: center;
          margin-top: 2rem;
        }
        .cs-all a {
          font-size: var(--fs-sm);
          padding: 8px 16px;
        }
      `}</style>

      <Container>
        <header className="cs-header">
          <h1 className="cs-title">{project.title}</h1>
          <div>
            <p className="cs-outcome">{project.outcome ?? project.description}</p>
            <div className="cs-meta">
              {project.status ? (
                <span className={`pc__tag cs-chip${isLive ? " cs-chip--live" : ""}`}>
                  {project.status}
                </span>
              ) : null}
              {project.github ? (
                <a
                  className="pc__link-btn cs-link"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitBranch size={14} aria-hidden="true" />
                  GitHub
                </a>
              ) : null}
              {project.demo ? (
                <a
                  className="pc__link-btn cs-link"
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.demoLabel ?? "Live demo"}
                </a>
              ) : null}
              {project.video ? (
                <a
                  className="pc__link-btn cs-link"
                  href={project.video}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Video
                </a>
              ) : null}
            </div>
          </div>
          <div className="cs-media">
            <Image
              src={project.image}
              alt={`${project.title} illustration`}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="cs-media__img"
            />
          </div>
        </header>

        <dl
          className="cs-glance"
          style={
            {
              "--glance-cols": [
                ...glance.map(() => "minmax(0, 1fr)"),
                glance.length > 0 ? "minmax(0, 2fr)" : "minmax(0, 1fr)",
              ].join(" "),
            } as CSSProperties
          }
        >
          {glance.map((cell) => (
            <div key={cell.term} className="cs-glance__item">
              <dt className="cs-glance__term">{cell.term}</dt>
              <dd className="cs-glance__value">{cell.value}</dd>
            </div>
          ))}
          <div className="cs-glance__item">
            <dt className="cs-glance__term">Stack</dt>
            <dd className="cs-glance__value pc__stack">
              {project.tech.map((t) => (
                <span key={t} className="pc__pill">
                  {t}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        {!hasCaseStudy ? (
          <Section id="overview" title="Overview">
            <p>{project.longDescription}</p>
          </Section>
        ) : null}

        {project.problem ? (
          <Section id="problem" title="Problem">
            <p>{project.problem}</p>
          </Section>
        ) : null}

        {project.built && has(project.built) ? (
          <Section id="built" title="What I built">
            <List items={project.built} />
          </Section>
        ) : null}

        {project.howItWorks ? (
          <Section id="how" title="How it works">
            <p>{project.howItWorks}</p>
            {project.diagram ? (
              <figure className="cs-diagram">
                <Image
                  src={project.diagram}
                  alt={`${project.title}: how it works`}
                  width={360}
                  height={560}
                />
              </figure>
            ) : null}
          </Section>
        ) : null}

        {project.challenge ? (
          <Section id="hard" title="Hard part">
            <h3 className="cs-challenge__title">{project.challenge.title}</h3>
            <p>{project.challenge.body}</p>
          </Section>
        ) : null}

        {project.results && has(project.results) ? (
          <Section id="results" title="Results">
            <List items={project.results} />
          </Section>
        ) : null}

        {project.next && has(project.next) ? (
          <Section id="next" title="What's next">
            <List items={project.next} />
          </Section>
        ) : null}

        {project.gallery && has(project.gallery) ? (
          <Section id="gallery" title="Gallery">
            <div className="cs-gallery">
              {project.gallery.map((shot) => (
                <figure key={shot.src}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1200}
                    height={750}
                    sizes="(min-width: 768px) 34rem, 100vw"
                  />
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Section>
        ) : null}

        <nav className="cs-pager" aria-label="Other projects">
          {prev ? (
            <Link className="cs-pager__link" href={`/projects/${prev.slug}`}>
              <span className="cs-pager__dir">Previous project</span>
              <span className="cs-pager__title">{prev.title}</span>
            </Link>
          ) : null}
          {next ? (
            <Link
              className="cs-pager__link cs-pager__link--next"
              href={`/projects/${next.slug}`}
            >
              <span className="cs-pager__dir">Next project</span>
              <span className="cs-pager__title">{next.title}</span>
            </Link>
          ) : null}
        </nav>
        <div className="cs-all">
          <Link className="pc__link-btn" href="/projects">
            All projects
          </Link>
        </div>
      </Container>
    </main>
  );
}
