// Shared mark for src/app/icon.tsx and src/app/apple-icon.tsx.
// Rounded square, white "S" in the display font (Syne 800), accent dot.
const BG = "#050816";
const ACCENT = "#00e5ff"; // --accent in src/app/globals.css

// Loaded the same way as src/app/preview/og: Google Fonts serves TTF to
// non-browser clients, which Satori can read (it cannot read woff2).
export async function loadSyne800() {
  try {
    const css = await (
      await fetch("https://fonts.googleapis.com/css2?family=Syne:wght@800")
    ).text();
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!match) return [];
    const data = await (await fetch(match[1])).arrayBuffer();
    return [{ name: "Syne", data, weight: 800 as const, style: "normal" as const }];
  } catch {
    return [];
  }
}

export function BrandMark({ size }: { size: number }) {
  const dot = Math.max(5, Math.round(size * 0.17));
  const inset = Math.round(size * 0.1);
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.22),
        background: BG,
        color: "#ffffff",
        fontFamily: "Syne",
        fontWeight: 800,
        fontSize: Math.round(size * 0.6),
        lineHeight: 1,
      }}
    >
      <span style={{ marginTop: -Math.round(size * 0.06), marginLeft: -Math.round(size * 0.06) }}>
        S
      </span>
      <div
        style={{
          position: "absolute",
          right: inset,
          bottom: inset,
          width: dot,
          height: dot,
          borderRadius: dot,
          background: ACCENT,
        }}
      />
    </div>
  );
}
