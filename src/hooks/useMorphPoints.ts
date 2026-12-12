"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Point } from "@/lib/chart";
import { MORPH_MS, morphFrame } from "@/lib/chart-morph";
import { useMediaQuery } from "./useMediaQuery";

/** The points to draw: when the data changes (a new range), the line glides from its old shape to the new one. */
export function useMorphPoints(target: Point[], values: number[]) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [frame, setFrame] = useState<Point[] | null>(null);
  const shown = frame ?? target;
  const key = values.join(",");
  const latest = useRef(target);
  const drawn = useRef(target);
  const lastKey = useRef(key);
  const starting = useRef(false);

  useLayoutEffect(() => {
    latest.current = target;
  });

  // Before paint, so the new data never flashes in its final shape first.
  useLayoutEffect(() => {
    if (lastKey.current === key) return;
    lastKey.current = key;
    const from = drawn.current;
    if (reduced || from.length < 2 || latest.current.length < 2) return;
    starting.current = true;
    setFrame(morphFrame(from, latest.current, 0));
    const started = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const progress = (now - started) / MORPH_MS;
      setFrame(progress >= 1 ? null : morphFrame(from, latest.current, progress));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [key, reduced]);

  // What is on screen, so a range picked mid-morph starts from where the line is.
  useLayoutEffect(() => {
    if (starting.current) starting.current = false;
    else drawn.current = shown;
  });

  return shown;
}
