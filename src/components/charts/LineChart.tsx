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
  /** How much time the values cover, in ms; a range change zooms by the ratio of old to new. */
  span?: number;
};

const PAD = 14;
const GRID = [0.25, 0.5, 0.75];
const TIP_BOX = { width: 200, height: 28, edge: 56, gap: 14 };
const TICKS = 4;

export function LineChart({ values, height = "md", tip, label, labels, formatValue, down = false, marks = [], span }: LineChartProps) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const uid = useId().replace(/:/g, "");
  const h = HEIGHTS[height].px;
  const target = scalePoints(values, width, h, PAD);
  const points = useMorphPoints(target, values, span);
  // Marks follow the data by index, so they wait out the zoom rather than ride a line with extra points.
  const moving = points !== target;
  const line = smoothPath(points);
  // The data can refresh or switch ranges while a pointer is over the plot.
  const inspecting = !moving && hover != null && hover < values.length;
  const active = inspecting ? hover : points.length - 1;
  const point = points[active];
  const text = inspecting && formatValue ? `${formatValue(values[hover])}${labels ? ` · ${labels[hover]}` : ""}` : tip;
  const edge = Math.min(width / 2, inspecting ? TIP_BOX.width / 2 : TIP_BOX.edge);
  const tipX = point ? Math.min(Math.max(point[0], edge), width - edge) - TIP_BOX.width / 2 : 0;
  const tipBelow = point ? point[1] < TIP_BOX.edge : false;
  const tipY = point ? (tipBelow ? point[1] + TIP_BOX.gap : point[1] - TIP_BOX.gap - TIP_BOX.height) : 0;
  const tickCount = Math.min(TICKS, labels?.length ?? 0);
  const ticks = labels && tickCount > 1 ? Array.from({ length: tickCount }, (_, i) => labels[Math.round((i / (tickCount - 1)) * (labels.length - 1))]) : [];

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
                <stop offset="0%" stopColor={down ? "var(--down)" : "var(--up)"} stopOpacity={0.28} />
                <stop offset="100%" stopColor={down ? "var(--down)" : "var(--up)"} stopOpacity={0} />
              </linearGradient>
            </defs>
            {GRID.map((f) => (
              <line key={f} x1={0} x2={width} y1={Math.round(h * f) + 0.5} y2={Math.round(h * f) + 0.5} className="stroke-line" strokeDasharray="2 5" />
            ))}
            <clipPath id={`clip${uid}`}>
              <rect x={0} y={-8} width={width} height={h + 16} />
            </clipPath>
            <path d={areaPath(line, width, h)} fill={`url(#area${uid})`} clipPath={`url(#clip${uid})`} />
            <path d={line} clipPath={`url(#clip${uid})`} fill="none" className={down ? "stroke-down" : "stroke-up"} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            {point ? <line x1={point[0]} x2={point[0]} y1={point[1]} y2={h} className={down ? "stroke-down" : "stroke-up"} opacity={0.6} strokeWidth={1} strokeDasharray="3 4" /> : null}
            {point ? <circle cx={point[0]} cy={point[1]} r={5} className={cn(down ? "fill-down stroke-down" : "fill-up stroke-up")} strokeOpacity=".2" strokeWidth={9} /> : null}
            {/* Over the end dot, so a trade made today still shows. */}
            {moving ? null : <ChartMarks marks={marks} points={points} width={width} />}
            {point && text ? (
              <foreignObject x={tipX} y={tipY} width={TIP_BOX.width} height={TIP_BOX.height} className="pointer-events-none overflow-visible">
                <div className="flex justify-center">
                  <span className={cn("rounded-[7px] px-2.5 py-1 text-caption font-semibold whitespace-nowrap tabular-nums", down ? "bg-down text-on-down" : "bg-lime text-on-lime")}>{text}</span>
                </div>
              </foreignObject>
            ) : null}
          </svg>
        ) : null}
      </div>
      {ticks.length ? (
        <div aria-hidden className="flex justify-between text-caption text-ink-2 tabular-nums">
          {ticks.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
