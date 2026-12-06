/**
 * Server-side data fetch for the skills collection.
 *
 * Uses the Firestore REST API (public endpoint, requires only the project's
 * API key — which is already NEXT_PUBLIC) so it works inside Server Components
 * without a Firebase Admin SDK or a separate server-init.
 *
 * Revalidation: 300 seconds (5 minutes). Rationale: skills change rarely
 * (maybe once a month), so 5 min gives the dashboard near-instant updates
 * while keeping the homepage statically served. This is a low-traffic
 * portfolio — the revalidate window is a comfort knob, not a performance
 * lever. Tune up if you want stricter caching, down if you find stale data
 * lingering after dashboard edits.
 */

/* eslint-disable @typescript-eslint/no-unused-vars -- env vars read via string interpolation for Next.js inlining */

import { skills as LOCAL_SKILLS } from "@/data/skills";

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  timestampValue?: string;
  arrayValue?: { values: FirestoreValue[] };
  mapValue?: { fields: Record<string, FirestoreValue> };
};

type FirestoreDoc = {
  name: string;
  fields: Record<string, FirestoreValue>;
};

export type SkillCard = {
  icon: string;
  name: string;
  skills: string[];
};

function extractString(val: FirestoreValue | undefined): string {
  if (!val) return "";
  if (val.stringValue !== undefined) return val.stringValue;
  if (val.integerValue !== undefined) return val.integerValue;
  if (val.doubleValue !== undefined) return String(val.doubleValue);
  return "";
}

/** Category order matches the original SKILL_CARDS layout exactly. */
const CATEGORY_ORDER = [
  "Frontend",
  "Backend",
  "AI/Research",
  "Embedded",
  "Tools",
  "Game Dev / 3D",
];

/** Icons from the original SKILL_CARDS, used by the local fallback. */
const CATEGORY_ICONS: Record<string, string> = {
  Frontend: "⚛",
  Backend: "⚙",
  "AI/Research": "🧠",
  Embedded: "🔧",
  Tools: "🛠",
  "Game Dev / 3D": "🎮",
};

/** Order grouped cards by CATEGORY_ORDER, then any extra categories. */
function toOrderedCards(
  grouped: Map<string, { icon: string; skills: string[] }>,
): SkillCard[] {
  const result: SkillCard[] = [];
  const remaining = new Map(grouped);

  for (const cat of CATEGORY_ORDER) {
    const entry = remaining.get(cat);
    if (entry) {
      result.push({ icon: entry.icon, name: cat, skills: entry.skills });
      remaining.delete(cat);
    }
  }

  for (const [cat, entry] of remaining) {
    result.push({ icon: entry.icon, name: cat, skills: entry.skills });
  }

  return result;
}

/**
 * Skill cards built from src/data/skills.ts. Used when Firestore is
 * unconfigured, unreachable, or empty, so the homepage grid is never empty.
 */
export function getFallbackSkillCards(): SkillCard[] {
  const grouped = new Map<string, { icon: string; skills: string[] }>();
  for (const { name, category } of LOCAL_SKILLS) {
    if (!grouped.has(category)) {
      grouped.set(category, { icon: CATEGORY_ICONS[category] ?? "", skills: [] });
    }
    grouped.get(category)!.skills.push(name);
  }
  return toOrderedCards(grouped);
}

/**
 * Read Firebase config directly from env (avoids importing from
 * firebase.js which carries the "use client" directive).
 */
function getServerFirebaseConfig() {
  return {
    projectId:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ??
      process.env.REACT_APP_FIREBASE_PROJECT_ID,
    apiKey:
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY ??
      process.env.REACT_APP_FIREBASE_API_KEY,
  };
}

/**
 * Fetch skills from Firestore, grouped into the per-category shape
 * that Skills.tsx expects: { icon, name, skills[] }[].
 *
 * Returns null if Firebase is unconfigured or the fetch fails —
 * the caller must handle this (app/page.tsx falls back to
 * getFallbackSkillCards()).
 */
export async function getSkillCards(): Promise<SkillCard[] | null> {
  const { projectId, apiKey } = getServerFirebaseConfig();

  if (!projectId || !apiKey) {
    // Firebase not configured — return null so the homepage degrades gracefully
    return null;
  }

  try {
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/skills?key=${apiKey}`;

    const res = await fetch(url, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      console.warn(`[getSkills] Firestore REST returned ${res.status}`);
      return null;
    }

    const data = await res.json();
    const documents: FirestoreDoc[] = data.documents ?? [];

    // Group by category, preserving CATEGORY_ORDER
    const grouped = new Map<string, { icon: string; skills: string[] }>();

    for (const doc of documents) {
      const fields = doc.fields ?? {};
      const name = extractString(fields.name);
      const category = extractString(fields.category);
      const icon = extractString(fields.icon);

      if (!name || !category) continue;

      if (!grouped.has(category)) {
        grouped.set(category, { icon, skills: [] });
      }
      grouped.get(category)!.skills.push(name);
    }

    // Same order as the original SKILL_CARDS, then any categories Firestore
    // has that aren't in the predefined order.
    return toOrderedCards(grouped);
  } catch (err) {
    console.warn("[getSkills] Firestore fetch failed:", err);
    return null;
  }
}
