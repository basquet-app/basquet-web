import { cn } from "@/lib/cn";
import { nextRunDay } from "@/lib/next-run";
import { CADENCE } from "./frequencies";

// Under How often, for a repeating buy: when the next one runs (the backend's schedule), and that it can be stopped.
export function NextBuyLine({ frequency, className }: { frequency: string; className?: string }) {
  const cadence = CADENCE[frequency];
  if (!cadence) return null;
  return <p className={cn("text-center text-small text-ink-2", className)}>Next buy {nextRunDay(cadence)}. Pause or cancel any time.</p>;
}
