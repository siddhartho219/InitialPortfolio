// Redraws the ghchart.rshah.org contribution chart with dark empty cells and
// the site accent, instead of its light-grey grid. Only numbers (positions,
// levels) and its month labels are read from the SVG; nothing is injected as
// HTML. If the chart cannot be fetched or parsed, the original image is shown.
import { GH_USER } from "@/data/contact";

const SOURCE = `https://ghchart.rshah.org/00e5ff/${GH_USER}`;
const ALT = `${GH_USER} GitHub contribution chart`;

type Cell = { x: number; y: number; level: number; date: string };
type Label = { x: number; text: string };

async function loadChart() {
  try {
    const res = await fetch(SOURCE, { next: { revalidate: 86400 } });
    if (!res.ok) return null;
    const svg = await res.text();

    const cells: Cell[] = [];
    for (const m of svg.matchAll(/<rect\b([^>]*)\/?>/g)) {
      const attrs = m[1];
      const level = attrs.match(/data-score="(\d+)"/);
      const date = attrs.match(/data-date="([^"]+)"/);
      const x = attrs.match(/\bx="(\d+(?:\.\d+)?)"/);
      const y = attrs.match(/\by="(\d+(?:\.\d+)?)"/);
      if (level && date && x && y) {
        cells.push({ level: Number(level[1]), date: date[1], x: Number(x[1]), y: Number(y[1]) });
      }
    }

    // Month labels are the <text> elements on the top row (y="10").
    const labels: Label[] = [];
    for (const m of svg.matchAll(/<text\b[^>]*\bx="(\d+)"[^>]*\by="10"[^>]*>([A-Za-z]{3})<\/text>/g)) {
      labels.push({ x: Number(m[1]), text: m[2] });
    }

    return cells.length > 0 ? { cells, labels } : null;
  } catch {
    return null;
  }
}

const LEVEL_OPACITY = [0, 0.32, 0.55, 0.78, 1];

export default async function GithubActivity() {
  const chart = await loadChart();
  // Crop to the cells (the source leaves room for weekday labels on the left).
  const minX = chart ? Math.min(...chart.cells.map((c) => c.x)) : 0;
  const maxX = chart ? Math.max(...chart.cells.map((c) => c.x)) + 10 : 0;
  const maxY = chart ? Math.max(...chart.cells.map((c) => c.y)) + 10 : 0;

  return (
    <div className="experience__github">
      <p className="experience__github-label">GITHUB ACTIVITY</p>
      {chart ? (
        <svg
          className="experience__github-chart"
          viewBox={`${minX} 0 ${maxX - minX} ${maxY}`}
          role="img"
          aria-label={ALT}
        >
          {chart.labels.map((l) => (
            <text key={`${l.x}-${l.text}`} x={l.x} y={10} className="experience__github-month">
              {l.text}
            </text>
          ))}
          {chart.cells.map((c) => (
            <rect
              key={c.date}
              x={c.x}
              y={c.y}
              width={10}
              height={10}
              rx={2}
              className={
                c.level > 0
                  ? "experience__github-cell experience__github-cell--on"
                  : "experience__github-cell"
              }
              style={c.level > 0 ? { opacity: LEVEL_OPACITY[Math.min(c.level, 4)] } : undefined}
            />
          ))}
        </svg>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={SOURCE} alt={ALT} loading="lazy" className="experience__github-chart" />
      )}
    </div>
  );
}
