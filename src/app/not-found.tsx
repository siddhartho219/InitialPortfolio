import type { Metadata } from "next";
import Link from "next/link";

import StardustCanvas from "@/components/notfound/StardustCanvas";

export const metadata: Metadata = {
  title: "Page not found — Siddartho Sarker Bipro",
};

export default function NotFound() {
  return (
    <main className="nf">
      <style>{`
        .nf {
          position: relative;
          min-height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 1.5rem 4rem;
          overflow: hidden;
        }
        .nf__inner {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 36rem;
        }
        /* Reserves the space the canvas draws "404" into (font-size
           min(32vw, 190px), plus room for the ring). */
        .nf__stage {
          width: 100%;
          height: calc(min(32vw, 190px) * 1.25);
        }
        .nf__title {
          margin: 1.25rem 0 0;
          font-family: var(--fd);
          font-weight: 800;
          font-size: clamp(1.6rem, 3.4vw, 2.4rem);
          line-height: var(--lh-heading);
          letter-spacing: var(--ls-heading);
          color: var(--text);
        }
        .nf__line {
          margin: 0.9rem 0 0;
          font-family: var(--fm);
          font-size: var(--fs-sm);
          line-height: var(--lh-body);
          color: var(--text-m);
        }
        .nf__home {
          margin-top: 2rem;
          display: inline-flex;
          align-items: center;
          padding: 0.7rem 1.4rem;
          border-radius: 999px;
          background: var(--accent);
          color: var(--bg);
          font-family: var(--fm);
          font-size: var(--fs-sm);
          font-weight: 500;
          text-decoration: none;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }
        .nf__home:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 28px -8px color-mix(in srgb, var(--accent) 60%, transparent);
        }
      `}</style>
      <StardustCanvas anchorId="nf-stage" />
      <div className="nf__inner">
        <div id="nf-stage" className="nf__stage" aria-hidden="true" />
        <p className="sr-only">404 — page not found</p>
        <h1 className="nf__title">This page drifted off.</h1>
        <p className="nf__line">
          Stir the dust. Click for a shockwave. It always finds its way back,
          and so can you.
        </p>
        <Link href="/" className="nf__home">
          ← Back to base
        </Link>
      </div>
    </main>
  );
}
