import { cn } from "@/lib/cn";
import { scalePoints, smoothPath } from "@/lib/chart";

type SparklineProps = {
  values: number[];
  tone?: "ink" | "up" | "down";
  className?: string;
};

const VIEW_WIDTH = 200;
const VIEW_HEIGHT = 52;

const TONES = { ink: "stroke-ink", up: "stroke-up", down: "stroke-down" };

export function Sparkline({ values, tone = "ink", className }: SparklineProps) {
  const path = smoothPath(scalePoints(values, VIEW_WIDTH, VIEW_HEIGHT, 4));
  return (
    <svg viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} preserveAspectRatio="none" aria-hidden className={cn("block h-13 w-full overflow-visible", className)}>
      <path d={path} fill="none" className={TONES[tone]} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
