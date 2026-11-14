"use client";

import { useEffect, useState } from "react";
import { searchCatalog } from "@/services/client/search";
import type { SearchHit } from "@/types/search";

// Waits for a pause in typing so each keystroke doesn't hit the backend.
const DEBOUNCE_MS = 180;

// Results for the query, keeping the last ones on screen while the next arrive.
export function useSearch(query: string, enabled: boolean) {
  // null until the first answer arrives, so the window can tell "still loading" from "no matches".
  const [hits, setHits] = useState<SearchHit[] | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    const timer = setTimeout(() => {
      searchCatalog(query)
        .then((next) => live && setHits(next))
        .catch(() => live && setHits([]));
    }, DEBOUNCE_MS);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [query, enabled]);
  return hits;
}
