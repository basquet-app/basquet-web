"use client";

import { useLocalTime } from "@/hooks/useLocalTime";
import { dateTime } from "@/lib/activity-groups";

// "Nov 21, 2:14 PM" in the viewer's time zone once the page is in the browser.
export function useDateTime() {
  const local = useLocalTime();
  return (iso: string) => dateTime(iso, new Date(), !local);
}
