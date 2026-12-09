import { useEffect, useState } from "react";

// The order call only answers once it's finished, so the steps move on a clock (the swaps take a few seconds, then Base
// confirms) and, once the order is through, tick the rest one at a time instead of jumping to the success screen.
const SWAPS_MS = 5_000;
const TICK_MS = 350;

/** 0: trading, 1: confirming, 2: all done. */
export function useProgressStage(open: boolean, settled: boolean) {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => setStage((s) => Math.max(s, 1)), SWAPS_MS);
    return () => {
      clearTimeout(timer);
      setStage(0);
    };
  }, [open]);
  useEffect(() => {
    if (!open || !settled || stage >= 2) return;
    const timer = setTimeout(() => setStage((s) => s + 1), TICK_MS);
    return () => clearTimeout(timer);
  }, [open, settled, stage]);
  return stage;
}
