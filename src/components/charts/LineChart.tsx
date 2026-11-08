"use client";

import { useId, useState, type PointerEvent } from "react";
import { useElementWidth } from "@/hooks/useElementWidth";
import { areaPath, scalePoints, smoothPath } from "@/lib/chart";
import { cn } from "@/lib/cn";

const HEIGHTS = {
  md: { px: 170, className: "h-42.5" },
  lg: { px: 220, className: "h-55" },
};

export type ChartHeight = keyof typeof HEIGHTS;

type LineChartProps = {
  values: number[];
  height?: ChartHeight;
  tip?: string;
  label: string;
  /** One label per point; enables the date axis and hover readout. */
  labels?: string[];
  formatValue?: (value: number) => string;
  /** Tints the fill under the line: lime when up, red when down. Neutral when unset. */
  tone?: "up" | "down";
};

const AREA = { up: { color: "var(--up)", opacity: 0.16 }, down: { color: "var(--down)", opacity: 0.16 }, none: { color: "var(--ink)", opacity: 0.07 } };

const PAD = 14;
const GRID = [0.25, 0.5, 0.75];
const TIP_BOX = { width: 200, height: 28, edge: 56, gap: 14 };
const TICKS = 4;

export function LineChart({ values, height = "md", tip, label, labels, formatValue, tone }: LineChartProps) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const uid = useId().replace(/:/g, "");
  const h = HEIGHTS[height].px;
  const area = AREA[tone ?? "none"];
  const points = scalePoints(values, width, h, PAD);
  const line = smoothPath(points);
  const active = hover ?? points.length - 1;
  const point = points[active];
  const text = hover != null && formatValue ? `${formatValue(values[hover])}${labels ? ` · ${labels[hover]}` : ""}` : tip;
  const tipX = point ? Math.min(Math.max(point[0], TIP_BOX.edge), width - TIP_BOX.edge) - TIP_BOX.width / 2 : 0;
  const tipBelow = point ? point[1] < TIP_BOX.edge : false;
  const tipY = point ? (tipBelow ? point[1] + TIP_BOX.gap : point[1] - TIP_BOX.gap - TIP_BOX.height) : 0;
  const ticks = labels && labels.length > 1 ? Array.from({ length: TICKS }, (_, i) => labels[Math.round((i / (TICKS - 1)) * (labels.length - 1))]) : [];

  function track(event: PointerEvent<SVGSVGElement>) {
    if (!formatValue || points.length < 2) return;
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left;
    setHover(points.reduce((best, p, i) => (Math.abs(p[0] - x) < Math.abs(points[best][0] - x) ? i : best), 0));
  }

  return (
    <div className="flex flex-col gap-2">
      <div ref={ref} className={cn("relative w-full", HEIGHTS[height].className)}>
        {width > 0 ? (
          <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block touch-pan-y overflow-visible" onPointerMove={track} onPointerLeave={() => setHover(null)}>
            <defs>
              <linearGradient id={`area${uid}`} x1={0} y1={0} x2={0} y2={1}>
                <stop offset="0%" stopColor={area.color} stopOpacity={area.opacity} />
                <stop offset="100%" stopColor={area.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            {GRID.map((f) => (
              <line key={f} x1={0} x2={width} y1={Math.round(h * f) + 0.5} y2={Math.round(h * f) + 0.5} className="stroke-line" strokeDasharray="3 5" />
            ))}
            <path d={areaPath(line, width, h)} fill={`url(#area${uid})`} />
            <path d={line} fill="none" className="stroke-ink" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            {point ? <line x1={point[0]} x2={point[0]} y1={point[1]} y2={h} className="stroke-lime" strokeWidth={1.5} strokeDasharray="3 4" /> : null}
            {point ? <circle cx={point[0]} cy={point[1]} r={5} className="fill-lime stroke-canvas" strokeWidth={2} /> : null}
            {point && text ? (
              <foreignObject x={tipX} y={tipY} width={TIP_BOX.width} height={TIP_BOX.height} className="pointer-events-none overflow-visible">
                <div className="flex justify-center">
                  <span className="rounded-full bg-lime px-2.5 py-1 text-caption font-semibold whitespace-nowrap text-on-lime tabular-nums">{text}</span>
                </div>
              </foreignObject>
            ) : null}
          </svg>
        ) : null}
      </div>
      {ticks.length ? (
        <div aria-hidden className="flex justify-between text-caption text-ink-3 tabular-nums">
          {ticks.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
