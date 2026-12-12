import { groupMarks, type ChartMark } from "@/lib/trade-marks";
import type { Point } from "@/lib/chart";

const FILL = { buy: "fill-lime", sell: "fill-down", gift: "fill-ink" } as const;
const R = 7.5;
const STEP = 2 * R + 2;

type ChartMarksProps = { marks: ChartMark[]; points: Point[]; width: number };

// B, S and G badges on the days you bought, sold or got a gift; same-day marks sit side by side, kept inside the chart's edges.
export function ChartMarks({ marks, points, width }: ChartMarksProps) {
  const shown = groupMarks(marks, (i) => {
    const point = points[i];
    // Cluster at the rendered edges too, where badge groups are shifted inwards.
    return point && Math.max(STEP * 1.5, Math.min(width - STEP * 1.5, point[0]));
  }, STEP * 3);
  return shown.map((m, i) => {
    const at = points[m.index];
    if (!at) return null;
    const shared = shown.filter((o) => o.index === m.index);
    const edge = R + ((shared.length - 1) * STEP) / 2;
    const centre = Math.min(Math.max(at[0], edge), width - edge);
    const x = centre + (shared.indexOf(m) - (shared.length - 1) / 2) * STEP;
    return (
      <g key={`${m.index}-${m.label}-${i}`} aria-hidden>
        <circle cx={x} cy={at[1]} r={R} className={`${FILL[m.tone]} stroke-canvas`} strokeWidth={1.5} />
        <text x={x} y={at[1] + 3.5} textAnchor="middle" className="fill-on-lime text-[10px] font-bold">
          {m.label}
        </text>
      </g>
    );
  });
}
