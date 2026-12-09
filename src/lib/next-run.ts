import type { Cadence } from "@/api/types";
import { shortDay } from "./time-ago";

// Same rule as the backend's scheduler: 14:30 UTC on the coming Monday (weekly) or the 1st (monthly), strictly after `from`.
export function nextRun(cadence: Cadence, from = new Date()): Date {
  const at = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d, 14, 30));
  const y = from.getUTCFullYear();
  const m = from.getUTCMonth();
  if (cadence === "monthly") {
    const thisMonth = at(y, m, 1);
    return thisMonth > from ? thisMonth : at(y, m + 1, 1);
  }
  const day = from.getUTCDate() + ((1 - from.getUTCDay() + 7) % 7);
  const candidate = at(y, m, day);
  return candidate > from ? candidate : at(y, m, day + 7);
}

// "Mon, Dec 14": the next run as people read it.
export const nextRunDay = (cadence: Cadence, from = new Date()) => shortDay(nextRun(cadence, from).toISOString());
