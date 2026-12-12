"use client";

import { useLayoutEffect, useRef, useState } from "react";

// Measures the selected tab so an underline can slide to it; tabs differ in width, so CSS alone can't place it.
export function useTabIndicator<T extends HTMLElement>(active: string, enabled: boolean) {
  const ref = useRef<T>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const place = () => {
      const tab = el.querySelector<HTMLElement>('[aria-checked="true"]');
      if (!tab) return;
      el.style.setProperty("--tab-x", `${tab.offsetLeft}px`);
      el.style.setProperty("--tab-w", `${tab.offsetWidth}px`);
    };
    place();
    const frame = requestAnimationFrame(() => setReady(true));
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(place);
    observer?.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [active, enabled]);

  return [ref, ready] as const;
}
