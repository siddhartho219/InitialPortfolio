export default function Footer() {
  return (
    <>
      <style>{`
        .site-footer {
          border-top: 1px solid var(--border);
          text-align: center;
          padding: 2.2rem 1.2rem;
          font-family: var(--fm);
          font-size: var(--fs-label);
          color: var(--text-m);
        }
        .site-footer__line {
          margin: 0;
          line-height: 1.6;
        }
        .site-footer__name {
          color: color-mix(in srgb, var(--accent) 55%, transparent);
        }
        .site-footer__link {
          color: inherit;
          text-decoration: underline;
          text-underline-offset: 3px;
          text-decoration-color: color-mix(in srgb, var(--accent) 40%, transparent);
          transition: color 0.2s ease;
        }
        .site-footer__link:hover {
          color: var(--accent);
        }
      `}</style>

      <footer className="site-footer">
        <p className="site-footer__line">
          © 2026 <span className="site-footer__name">Siddartho Sarker Bipro</span> ·{" "}
          <a
            href="https://github.com/siddhartho219/InitialPortfolio"
            className="site-footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source on GitHub
          </a>
        </p>
      </footer>
    </>
  );
}
