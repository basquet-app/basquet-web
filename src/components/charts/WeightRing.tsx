import { cn } from "@/lib/cn";

type WeightRingProps = {
  value: number;
  className?: string;
};

const R = 8;
const C = 2 * Math.PI * R;

// Share of the whole (0–100) drawn as an arc starting at 12 o'clock.
export function WeightRing({ value, className }: WeightRingProps) {
  const arc = (Math.min(100, Math.max(0, value)) / 100) * C;
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("size-5 flex-none -rotate-90", className)}>
      <circle cx="10" cy="10" r={R} fill="none" strokeWidth="3" className="stroke-glass-3" />
      <circle cx="10" cy="10" r={R} fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${arc} ${C}`} className="stroke-lime" />
    </svg>
  );
}
