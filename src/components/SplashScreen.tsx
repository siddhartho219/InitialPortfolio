"use client";

import { useEffect, useRef, useState } from "react";

// The splash is server-rendered so it covers the page from the very first
// paint (it used to be a client-only dynamic import, so the page flashed until
// its chunk loaded). Its whole timeline is CSS, starting when the HTML is
// first painted — same look and timing as before:
//   0 → 1.4s   "SB." scales/fades in and out (spIn)
//   1.8 → 2.6s overlay fades out (splash-out), ending visibility: hidden
// Reduced motion: hidden by a media query from the first paint (no JS needed,
// so there is no flash of a blank overlay), then unmounted after hydration.
export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    let cancelled = false;
    const done = () => {
      if (!cancelled) setVisible(false);
    };

    // Unmount once the CSS fade-out has finished. `finished` also resolves
    // when the animation already ended before hydration (slow JS).
    const fadeOut = ref.current
      ?.getAnimations?.()
      .find(
        (animation) =>
          animation instanceof CSSAnimation &&
          animation.animationName === "splash-out",
      );
    let fallback = 0;
    if (fadeOut) {
      fadeOut.finished.then(done, done);
    } else {
      fallback = window.setTimeout(done, 2600);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes spIn {
          0% {
            opacity: 0;
            transform: scale(0.85);
          }
          40% {
            opacity: 1;
            transform: scale(1);
          }
          75% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: scale(1.08);
          }
        }
        @keyframes splash-out {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
            visibility: hidden;
          }
        }
        .splash-screen {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #000;
          animation: splash-out 0.8s ease 1.8s forwards;
        }
        .splash-screen__text {
          font-family: var(--fd);
          font-weight: 800;
          font-size: 3.5rem;
          color: var(--accent);
          animation: spIn 1.4s ease forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .splash-screen {
            display: none;
          }
        }
      `}</style>
      <div ref={ref} className="splash-screen" aria-hidden="true">
        <span className="splash-screen__text">SB.</span>
      </div>
    </>
  );
}
