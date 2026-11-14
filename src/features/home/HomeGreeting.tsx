"use client";

import { useSyncExternalStore } from "react";
import { greetingFor } from "@/lib/greeting";

const noop = () => () => {};

// Guests get a simple welcome. Signed in, the time of day comes from the browser (the server can't know the time zone).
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
          Welcome to <span className="text-ink">Basquet</span>
        </>
      )}
    </h1>
  );
}
