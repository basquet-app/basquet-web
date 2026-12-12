"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Point } from "@/lib/chart";
import { MORPH_MS, zoomFrame } from "@/lib/chart-morph";
import { useMediaQuery } from "./useMediaQuery";

/** The points to draw: when the data changes (a new range), the line zooms from the old range to the new one.
 * span is how much time the values cover, so 1H reads as the right end of 1D, 1D of 1M, and so on. */
export function useMorphPoints(target: Point[], values: number[], span?: number) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [frame, setFrame] = useState<Point[] | null>(null);
  const shown = frame ?? target;
  const key = values.join(",");
  const latest = useRef(target);
  const drawn = useRef(target);
  const lastKey = useRef(key);
  const lastSpan = useRef(span);
  const starting = useRef(false);

  useLayoutEffect(() => {
    latest.current = target;
  });

  // Before paint, so the new data never flashes in its final shape first.
  useLayoutEffect(() => {
    if (lastKey.current === key) return;
    lastKey.current = key;
    const ratio = span && lastSpan.current ? span / lastSpan.current : 1;
    lastSpan.current = span;
    // Mid-zoom the line can run past the left edge; start from the part on screen.
    const edge = latest.current[0]?.[0] ?? 0;
    const from = drawn.current.filter((p) => p[0] >= edge - 0.5);
    if (reduced || from.length < 2 || latest.current.length < 2) return;
    starting.current = true;
    setFrame(zoomFrame(from, latest.current, ratio, 0));
    const started = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const progress = (now - started) / MORPH_MS;
      setFrame(progress >= 1 ? null : zoomFrame(from, latest.current, ratio, progress));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // span changes with key, and is read from the render that changed it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, reduced]);

  // What is on screen, so a range picked mid-morph starts from where the line is.
  useLayoutEffect(() => {
    if (starting.current) starting.current = false;
    else drawn.current = shown;
  });

  return shown;
}
