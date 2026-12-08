// Shared link-preview (Open Graph / Twitter) image: "variant A" from
// src/app/preview/og/[variant]/route.tsx, copied here so the preview stays
// untouched. Fonts, colours and layout match that file.
import type { ReactNode } from "react";

import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Colours from src/app/globals.css (:root)
const C = {
  bg: "#060610",
  text: "#f1f5f9",
  textS: "#94a3b8",
  textM: "#7f8ea3",
  accent: "#00e5ff",
};

const URL_LABEL = "siddartho.vercel.app";

type FontSpec = { name: string; family: string; weight: 400 | 500 | 800 };
const FONT_SPECS: FontSpec[] = [
  { name: "Syne", family: "Syne", weight: 800 },
  { name: "JetBrains Mono", family: "JetBrains+Mono", weight: 400 },
  { name: "JetBrains Mono", family: "JetBrains+Mono", weight: 500 },
  { name: "Inter", family: "Inter", weight: 400 },
];

// Same families the site loads in globals.css. Google Fonts serves TTF to
// non-browser clients, which Satori can read (it cannot read woff2).
async function loadFont(spec: FontSpec) {
  const css = await (
    await fetch(
      `https://fonts.googleapis.com/css2?family=${spec.family}:wght@${spec.weight}`,
    )
  ).text();
  const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!match) throw new Error(`no ttf for ${spec.name} ${spec.weight}`);
  const data = await (await fetch(match[1])).arrayBuffer();
  return { name: spec.name, data, weight: spec.weight, style: "normal" as const };
}

async function loadFonts() {
  const results = await Promise.allSettled(FONT_SPECS.map(loadFont));
  return results
    .filter(
      (r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof loadFont>>> =>
        r.status === "fulfilled",
    )
    .map((r) => r.value);
}

// Deterministic starfield (same image on every build).
function stars(count: number, seed: number) {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  return Array.from({ length: count }, (_, i) => {
    const r = rand();
    const d = r > 0.94 ? 3 : r > 0.75 ? 2 : 1;
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: Math.round(rand() * OG_SIZE.width),
          top: Math.round(rand() * OG_SIZE.height),
          width: d,
          height: d,
          borderRadius: d,
          background: d === 3 ? C.accent : C.text,
          opacity: 0.25 + rand() * 0.55,
        }}
      />
    );
  });
}

/** Variant A frame: background, stars, glow, centred column, URL label. */
function VariantAFrame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        height: "100%",
        background: C.bg,
        color: C.text,
        fontFamily: "Inter",
      }}
    >
      {stars(150, 7)}
      <div
        style={{
          position: "absolute",
          left: 250,
          top: 40,
          width: 700,
          height: 520,
          borderRadius: 520,
          background: `radial-gradient(circle, rgba(0,229,255,0.10), rgba(124,58,237,0.06) 45%, rgba(6,6,16,0) 70%)`,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          right: 56,
          bottom: 44,
          fontFamily: "JetBrains Mono",
          fontSize: 22,
          color: C.textM,
        }}
      >
        {URL_LABEL}
      </div>
    </div>
  );
}

const eyebrowStyle = {
  fontFamily: "JetBrains Mono",
  fontWeight: 500,
  fontSize: 24,
  letterSpacing: "0.12em",
  color: C.accent,
} as const;

/** The site-wide card: exactly variant A. */
function SiteCard() {
  return (
    <VariantAFrame>
      <div style={eyebrowStyle}>{"// SOFTWARE ENGINEER · DHAKA, BANGLADESH"}</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 28,
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1.03,
          letterSpacing: "-0.02em",
        }}
      >
        <div style={{ color: C.text }}>Siddartho</div>
        <div style={{ color: C.accent }}>Sarker Bipro</div>
      </div>
      <div style={{ marginTop: 34, fontSize: 30, color: C.textS }}>
        Desktop apps · AI agent tools · Full-stack
      </div>
    </VariantAFrame>
  );
}

/** A project card in the variant A style: name as eyebrow, project title, summary. */
function ProjectCard({ title, summary }: { title: string; summary: string }) {
  const titleSize = title.length > 26 ? 72 : title.length > 16 ? 88 : 104;
  return (
    <VariantAFrame>
      <div style={eyebrowStyle}>{"// SIDDARTHO SARKER BIPRO"}</div>
      <div
        style={{
          marginTop: 28,
          maxWidth: 1040,
          textAlign: "center",
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: titleSize,
          lineHeight: 1.03,
          letterSpacing: "-0.02em",
          color: C.text,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "block",
          marginTop: 34,
          maxWidth: 920,
          textAlign: "center",
          fontSize: summary.length > 120 ? 26 : 30,
          lineHeight: 1.4,
          color: C.textS,
          lineClamp: 3,
        }}
      >
        {summary}
      </div>
    </VariantAFrame>
  );
}

export async function siteOgImage() {
  return new ImageResponse(<SiteCard />, {
    ...OG_SIZE,
    fonts: await loadFonts(),
  });
}

export async function projectOgImage(title: string, summary: string) {
  return new ImageResponse(<ProjectCard title={title} summary={summary} />, {
    ...OG_SIZE,
    fonts: await loadFonts(),
  });
}
