"use client";

import { useEffect, useState } from "react";
import { searchCatalog } from "@/services/client/search";
import type { SearchHit } from "@/types/search";

// Waits for a pause in typing so each keystroke doesn't hit the backend.
const DEBOUNCE_MS = 180;

// Only let Enter select a match for the current query, including during the debounce.
export function useSearch(query: string, enabled: boolean) {
  // null until the first answer arrives, so the window can tell "still loading" from "no matches".
  const [result, setResult] = useState<{ query: string; hits: SearchHit[] }>();
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    const timer = setTimeout(() => {
      searchCatalog(query)
        .then((next) => live && setResult({ query, hits: next }))
        .catch(() => live && setResult({ query, hits: [] }));
    }, DEBOUNCE_MS);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [query, enabled]);
  return enabled && result?.query === query ? result.hits : null;
}
