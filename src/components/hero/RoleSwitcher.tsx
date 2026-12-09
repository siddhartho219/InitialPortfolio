"use client";

import { useEffect, useState } from "react";

import { useReducedMotion } from "framer-motion";

const ROLES = [
  "Software Engineer",
  "Desktop App Developer",
  "Full Stack Developer",
  "AI Agent Tooling",
] as const;

const PAUSE_MS = 2200;
const TYPE_MS = 60;
const DELETE_MS = 40;

export default function RoleSwitcher() {
  const shouldReduceMotion = useReducedMotion();
  // Always start empty: the server can't know the motion preference
  // (useReducedMotion is null there), so seeding from it made the reduced-motion
  // client render different text than the server HTML (React #418). The effect
  // below fills in the static role for reduced-motion users after hydration.
  const [text, setText] = useState("");

  useEffect(() => {
    if (shouldReduceMotion) {
      setText(ROLES[0]);
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId = 0;

    const schedule = (fn: () => void, ms: number) => {
      timeoutId = window.setTimeout(fn, ms);
    };

    const tick = () => {
      const role = ROLES[roleIndex];

      if (!deleting) {
        charIndex += 1;
        setText(role.slice(0, charIndex));

        if (charIndex >= role.length) {
          deleting = true;
          schedule(tick, PAUSE_MS);
          return;
        }

        schedule(tick, TYPE_MS);
        return;
      }

      charIndex -= 1;
      setText(role.slice(0, charIndex));

      if (charIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        schedule(tick, TYPE_MS);
        return;
      }

      schedule(tick, DELETE_MS);
    };

    schedule(tick, TYPE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [shouldReduceMotion]);

  return (
    <p className="hero-typewriter" aria-live="polite">
      <span>{text}</span>
      <span className="hero-typewriter__cursor" aria-hidden="true" />
    </p>
  );
}
