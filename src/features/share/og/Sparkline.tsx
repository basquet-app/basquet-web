const POINTS = 48;

// Down to about 48 points, each the average of its stretch, so a year of daily noise reads as one calm trend.
function smooth(values: number[]) {
  if (values.length <= POINTS) return values;
  const step = values.length / POINTS;
  return Array.from({ length: POINTS }, (_, i) => {
    const part = values.slice(Math.floor(i * step), Math.max(Math.floor((i + 1) * step), Math.floor(i * step) + 1));
    return part.reduce((a, b) => a + b, 0) / part.length;
  }).concat(values[values.length - 1]!);
}

// The basket's line as a soft area chart, drawn as plain SVG so next/og can render it; nothing when there's too little history.
export function Sparkline({ values: raw, width, height, color }: { values: number[]; width: number; height: number; color: string }) {
  if (raw.length < 2) return null;
  const values = smooth(raw);
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * width, height - 8 - ((v - min) / span) * (height - 16)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [lx, ly] = pts[pts.length - 1]!;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.28" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${width} ${height} L0 ${height} Z`} fill="url(#fill)" />
      <path d={line} fill="none" stroke={color} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={lx} cy={ly} r="9" fill={color} fillOpacity="0.25" />
      <circle cx={lx} cy={ly} r="5" fill={color} />
    </svg>
  );
}
