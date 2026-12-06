"use client";

import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { useCallback, useEffect, useState } from "react";

import { getClientDb } from "@/firebase";

/**
 * SKILL_CARDS extracted from src/components/skills/Skills.tsx.
 * Flattened into individual Firestore docs: one doc per skill pill,
 * with `category` and `icon` carrying the parent card's metadata.
 */
const SKILL_CARDS = [
  { icon: "⚛", name: "Frontend", skills: ["Next.js", "React", "Tailwind", "TypeScript"] },
  { icon: "⚙", name: "Backend", skills: ["Django", "Flask", "MySQL", "REST APIs"] },
  { icon: "🧠", name: "AI/Research", skills: ["Python", "LLM Workflows", "Prompt Eng."] },
  { icon: "🔧", name: "Embedded", skills: ["Arduino", "C++", "Sensors", "Robotics"] },
  { icon: "🛠", name: "Tools", skills: ["Git", "Vercel", "Firebase", "Linux"] },
  { icon: "🎮", name: "Game Dev / 3D", skills: ["Unity", "Blender"] },
];

export default function SeedSkillsButton() {
  const [isEmpty, setIsEmpty] = useState<boolean | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const db = getClientDb();
    if (!db) {
      setIsEmpty(false);
      return;
    }
    getDocs(collection(db, "skills")).then((snap) => {
      setIsEmpty(snap.empty);
    });
  }, []);

  const handleSeed = useCallback(async () => {
    const db = getClientDb();
    if (!db || seeding || done) return;

    setSeeding(true);
    try {
      for (const card of SKILL_CARDS) {
        for (const skill of card.skills) {
          await addDoc(collection(db, "skills"), {
            name: skill,
            category: card.name,
            icon: card.icon,
            level: 0,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }
      setDone(true);
      setIsEmpty(false);
    } finally {
      setSeeding(false);
    }
  }, [seeding, done]);

  // Only render when the collection is empty and not yet seeded this session
  if (isEmpty !== true || done) return null;

  return (
    <div className="mt-4 rounded-lg border border-dashed border-amber-500/50 bg-amber-500/10 p-4">
      <p className="mb-3 text-sm text-amber-200">
        The skills collection is empty. Seed it with the current hardcoded data?
      </p>
      <button
        className="inline-flex items-center gap-2 rounded-md bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500 disabled:opacity-60"
        disabled={seeding}
        onClick={handleSeed}
        type="button"
      >
        {seeding ? "Seeding..." : `Seed ${SKILL_CARDS.reduce((n, c) => n + c.skills.length, 0)} skills`}
      </button>
    </div>
  );
}
