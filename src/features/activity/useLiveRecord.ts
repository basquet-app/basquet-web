"use client";

import { useEffect, useState } from "react";
import { api } from "@/api/browser";

const POLL_MS = 1500;
// About a minute of watching; after that the page stays as it was and coming back to it shows the result.
const MAX_POLLS = 40;

// An order or withdrawal read again every 1.5 s while it's still settling. A failed check isn't a failed record, so it waits for the next.
export function useLiveRecord<T>(initial: T | undefined, path: string | null, key: string, pending: (record: T) => boolean) {
  const [record, setRecord] = useState(initial);
  const live = Boolean(path) && record !== undefined && pending(record);
  useEffect(() => {
    if (!live || !path) return;
    let polls = 0;
    let stopped = false;
    const timer = setInterval(() => {
      if (++polls >= MAX_POLLS) clearInterval(timer);
      api<Record<string, T>>(path)
        .then((r) => !stopped && r[key] && setRecord(r[key]))
        .catch(() => undefined);
    }, POLL_MS);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [live, path, key]);
  return record;
}
