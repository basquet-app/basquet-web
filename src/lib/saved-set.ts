"use client";

import { useCallback, useSyncExternalStore } from "react";

// A small set of ids kept in this browser (bookmarks, follows), shared across tabs; stands in for the API until it exists.
export function createSavedSet(key: string, initial: string[]) {
  const event = `${key}-change`;
  // Holds the set only while storage refuses writes, so changes still show for this session.
  let unsaved: string | null = null;
  const read = () => {
    if (unsaved !== null) return unsaved;
    try {
      const raw = window.localStorage.getItem(key);
      return raw ?? JSON.stringify(initial);
    } catch {
      return JSON.stringify(initial);
    }
  };
  const subscribe = (onChange: () => void) => {
    window.addEventListener("storage", onChange);
    window.addEventListener(event, onChange);
    return () => {
      window.removeEventListener("storage", onChange);
      window.removeEventListener(event, onChange);
    };
  };
  const server = JSON.stringify(initial);

  return function useSavedSet() {
    // The raw string is the snapshot so React sees a stable value between changes.
    const raw = useSyncExternalStore(subscribe, read, () => server);
    const items: string[] = JSON.parse(raw);
    const toggle = useCallback((id: string) => {
      const current: string[] = JSON.parse(read());
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
        unsaved = null;
      } catch {
        unsaved = JSON.stringify(next);
      }
      window.dispatchEvent(new Event(event));
      return next.includes(id);
    }, []);
    return { items, toggle };
  };
}
