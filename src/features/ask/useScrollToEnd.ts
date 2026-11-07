"use client";

import { useEffect, useRef } from "react";

export function useScrollToEnd<T extends HTMLElement>(trigger: unknown) {
  const ref = useRef<T>(null);
  const mounted = useRef(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ref.current?.scrollIntoView({ block: "end", behavior: mounted.current && !reduce ? "smooth" : "auto" });
    mounted.current = true;
  }, [trigger]);
  return ref;
}
