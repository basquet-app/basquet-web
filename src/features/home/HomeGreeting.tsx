"use client";

import { useSyncExternalStore } from "react";
import { greetingFor } from "@/lib/greeting";

const noop = () => () => {};

// The server can't know the visitor's time zone, so it says "Hi" and the browser swaps in the time of day.
export function HomeGreeting({ firstName }: { firstName: string | null }) {
  const hello = useSyncExternalStore(noop, () => greetingFor(new Date().getHours()), () => "Hi");
  return (
    <h1 className="text-title font-medium text-ink-2">
      {firstName ? (
        <>
          {hello}, <span className="text-ink">{firstName}</span>
        </>
      ) : (
        <>
          {hello}, welcome to <span className="text-ink">Basquet</span>
        </>
      )}
    </h1>
  );
}
