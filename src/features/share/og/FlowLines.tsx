import { OG } from "@/constants/og-theme";

type FlowLinesProps = { width: number; height: number; from: { x: number; y: number }[]; to: { x: number; y: number } };

const DOT_GAP = 30;

// The dotted field that brightens toward the action pill, and one curve from each stock pill into it (grey fading to lime).
export function FlowLines({ width, height, from, to }: FlowLinesProps) {
  const dots: { x: number; y: number; o: number }[] = [];
  for (let x = DOT_GAP / 2; x < width; x += DOT_GAP) {
    for (let y = DOT_GAP / 2; y < height; y += DOT_GAP) {
      const d = Math.hypot(x - (to.x + 160), (y - to.y) * 1.6);
      const o = Math.max(0, 0.85 - d / 480);
      if (o > 0.04 && x > to.x - 260) dots.push({ x, y, o });
    }
  }
  const start = from[0]?.x ?? 0;
  const bend = start + (to.x - start) * 0.5;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="flow" gradientUnits="userSpaceOnUse" x1={start} y1="0" x2={to.x} y2="0">
          <stop offset="0" stopColor={OG.ink2} stopOpacity="0.75" />
          <stop offset="1" stopColor={OG.lime} />
        </linearGradient>
      </defs>
      {dots.map((d) => (
        <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r="2.6" fill={OG.stocks[3]} opacity={d.o} />
      ))}
      {from.map((p) => (
        <path key={p.y} d={`M ${p.x} ${p.y} C ${bend} ${p.y}, ${bend} ${to.y}, ${to.x - 40} ${to.y} L ${to.x} ${to.y}`} fill="none" stroke="url(#flow)" strokeWidth="2.2" />
      ))}
      {from.map((p) => (
        <circle key={`knob-${p.y}`} cx={p.x} cy={p.y} r="4" fill={OG.ink} />
      ))}
    </svg>
  );
}
