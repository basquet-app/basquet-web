"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Re-reads the page's server data on a timer while the tab is in front, like the app's 60 s portfolio refetch; client state stays.
export function RefreshEvery({ ms = 60_000 }: { ms?: number }) {
  const router = useRouter();
  useEffect(() => {
    const tick = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, ms);
    return () => clearInterval(tick);
  }, [router, ms]);
  return null;
}
