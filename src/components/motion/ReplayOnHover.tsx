"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ReplayOnHoverProps = {
  children: ReactNode;
  /** Minimum gap between runs, so a quick hover doesn't cut the animation short. */
  cooldownMs?: number;
};

// Remounts its art on hover so a one-time CSS animation plays again.
export function ReplayOnHover({ children, cooldownMs = 1600 }: ReplayOnHoverProps) {
  const [run, setRun] = useState(0);
  const lastRun = useRef(0);

  // Count the first, automatic run so an early hover doesn't restart it.
  useEffect(() => {
    lastRun.current = Date.now();
  }, []);

  function replay() {
    const now = Date.now();
    if (now - lastRun.current < cooldownMs) return;
    lastRun.current = now;
    setRun((n) => n + 1);
  }

  return (
    <div onMouseEnter={replay}>
      <div key={run}>{children}</div>
    </div>
  );
}
