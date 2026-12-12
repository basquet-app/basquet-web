import { useEffect, useState } from "react";

// How long each remaining step spins before its tick, so every step is seen even when an order fills instantly.
const STEP_MS = 450;
const STEPS = 4;
/** How long to keep the progress screen up after the order is through: every step ticked, then a beat on the last. */
export const SETTLE_MS = (STEPS - 1) * STEP_MS + 400;

export const settlePause = () => new Promise((r) => setTimeout(r, SETTLE_MS));

// The order call answers only once it's done, so nothing past "sent" is ticked on a timer: the step after it spins
// while we wait, and only once the order is really through do the rest tick off one by one.
export function useSettleSteps(open: boolean, settled: boolean, count: number) {
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    if (!open || !settled) return;
    const timer = setInterval(() => setTicks((t) => t + 1), STEP_MS);
    return () => {
      clearInterval(timer);
      setTicks(0);
    };
  }, [open, settled]);
  return open && settled ? Math.min(1 + ticks, count) : 1;
}
