"use client";

import { useId, useState, type PointerEvent } from "react";
import { useElementWidth } from "@/hooks/useElementWidth";
import { useMorphPoints } from "@/hooks/useMorphPoints";
import { areaPath, scalePoints, smoothPath } from "@/lib/chart";
import { cn } from "@/lib/cn";
import type { ChartMark } from "@/lib/trade-marks";
import { ChartMarks } from "./ChartMarks";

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
  /** Marker, guide and price tag turn red, for a range that ended in a loss. */
  down?: boolean;
  /** B, S and G badges on the points where you traded. */
  marks?: ChartMark[];
};

const PAD = 14;
const GRID = [0.25, 0.5, 0.75];
const TIP_BOX = { width: 200, height: 28, edge: 56, gap: 14 };
const TICKS = 4;

export function LineChart({ values, height = "md", tip, label, labels, formatValue, down = false, marks = [] }: LineChartProps) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const uid = useId().replace(/:/g, "");
  const h = HEIGHTS[height].px;
  const target = scalePoints(values, width, h, PAD);
  const points = useMorphPoints(target, values);
  const line = smoothPath(points);
  const active = hover ?? points.length - 1;
  const point = points[active];
  const text = hover != null && formatValue ? `${formatValue(values[hover])}${labels ? ` · ${labels[hover]}` : ""}` : tip;
  const tipX = point ? Math.min(Math.max(point[0], TIP_BOX.edge), width - TIP_BOX.edge) - TIP_BOX.width / 2 : 0;
  const tipBelow = point ? point[1] < TIP_BOX.edge : false;
  const tipY = point ? (tipBelow ? point[1] + TIP_BOX.gap : point[1] - TIP_BOX.gap - TIP_BOX.height) : 0;
  const ticks = labels && labels.length > 1 ? Array.from({ length: TICKS }, (_, i) => labels[Math.round((i / (TICKS - 1)) * (labels.length - 1))]) : [];

  function track(event: PointerEvent<SVGSVGElement>) {
    if (!formatValue || target.length < 2) return;
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left;
    setHover(target.reduce((best, p, i) => (Math.abs(p[0] - x) < Math.abs(target[best][0] - x) ? i : best), 0));
  }

  return (
    <div className="flex flex-col gap-2">
      <div ref={ref} className={cn("relative w-full", HEIGHTS[height].className)}>
        {width > 0 ? (
          <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block touch-pan-y overflow-visible" onPointerMove={track} onPointerLeave={() => setHover(null)}>
            <defs>
              <linearGradient id={`area${uid}`} x1={0} y1={0} x2={0} y2={1}>
                <stop offset="0%" stopColor={down ? "var(--down)" : "var(--up)"} stopOpacity={0.18} />
                <stop offset="100%" stopColor={down ? "var(--down)" : "var(--up)"} stopOpacity={0} />
              </linearGradient>
            </defs>
            {GRID.map((f) => (
              <line key={f} x1={0} x2={width} y1={Math.round(h * f) + 0.5} y2={Math.round(h * f) + 0.5} className="stroke-line" strokeDasharray="3 5" />
            ))}
            <path d={areaPath(line, width, h)} fill={`url(#area${uid})`} />
            <path d={line} fill="none" className={down ? "stroke-down" : "stroke-up"} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            {point ? <line x1={point[0]} x2={point[0]} y1={point[1]} y2={h} className={down ? "stroke-down" : "stroke-lime"} strokeWidth={1.5} strokeDasharray="3 4" /> : null}
            {point ? <circle cx={point[0]} cy={point[1]} r={5} className={cn(down ? "fill-down" : "fill-lime", "stroke-canvas")} strokeWidth={2} /> : null}
            {/* Over the end dot, so a trade made today still shows. */}
            <ChartMarks marks={marks} points={points} width={width} />
            {point && text ? (
              <foreignObject x={tipX} y={tipY} width={TIP_BOX.width} height={TIP_BOX.height} className="pointer-events-none overflow-visible">
                <div className="flex justify-center">
                  <span className={cn("rounded-full px-2.5 py-1 text-caption font-semibold whitespace-nowrap tabular-nums", down ? "bg-down text-on-down" : "bg-lime text-on-lime")}>{text}</span>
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
