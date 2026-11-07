"use client";

import { useEffect, useRef, useState } from "react";
import { GiftIllustration } from "./GiftIllustration";

type GiftHeroArtProps = {
  tickers?: string[];
  tag?: string;
};

const REPLAY_AFTER_MS = 1600;

// Wraps the banner art so hovering it replays the opening, at most once per run.
export function GiftHeroArt({ tickers, tag }: GiftHeroArtProps) {
  const [run, setRun] = useState(0);
  const lastRun = useRef(0);

  // Count the first, automatic opening as a run so an early hover doesn't restart it.
  useEffect(() => {
    lastRun.current = Date.now();
  }, []);

  function replay() {
    const now = Date.now();
    if (now - lastRun.current < REPLAY_AFTER_MS) return;
    lastRun.current = now;
    setRun((n) => n + 1);
  }

  return (
    <div onMouseEnter={replay}>
      <GiftIllustration key={run} tickers={tickers} tag={tag} />
    </div>
  );
}
