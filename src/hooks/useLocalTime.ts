"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// False on the server and during hydration, true after: times render in UTC first, then in the viewer's own time zone.
export function useLocalTime() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
