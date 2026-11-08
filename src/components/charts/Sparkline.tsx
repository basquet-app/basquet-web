import { useId } from "react";
import { cn } from "@/lib/cn";
import { areaPath, scalePoints, smoothPath } from "@/lib/chart";

type SparklineProps = {
  values: number[];
  tone?: "ink" | "up" | "down";
  className?: string;
};

const VIEW_WIDTH = 200;
const VIEW_HEIGHT = 52;

const TONES = { ink: "stroke-ink", up: "stroke-up", down: "stroke-down" };
const FILLS = { ink: "var(--ink)", up: "var(--up)", down: "var(--down)" };

export function Sparkline({ values, tone = "ink", className }: SparklineProps) {
  const path = smoothPath(scalePoints(values, VIEW_WIDTH, VIEW_HEIGHT, 4));
  // Unique per sparkline: a shared id can point at a copy inside a hidden layout, which then paints nothing.
  const fill = `spark-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} preserveAspectRatio="none" aria-hidden className={cn("block h-13 w-full overflow-visible", className)}>
      <defs>
        <linearGradient id={fill} x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0%" stopColor={FILLS[tone]} stopOpacity={0.22} />
          <stop offset="100%" stopColor={FILLS[tone]} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaPath(path, VIEW_WIDTH, VIEW_HEIGHT)} fill={`url(#${fill})`} />
      <path d={path} fill="none" className={TONES[tone]} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
