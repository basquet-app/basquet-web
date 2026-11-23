import type { ActivityKind } from "@/api/types";
import type { ActivityItem } from "@/types/portfolio";
import { MONTHS } from "./time-ago";

export type ActivityFilter = "All" | "Buys" | "Sells" | "Gifts" | "Deposits" | "Withdrawals";

// Rebalances are both a sell and a buy, so they only show under All.
const FILTER_KINDS: Record<Exclude<ActivityFilter, "All">, ActivityKind[]> = {
  Buys: ["buy"],
  Sells: ["sell"],
  Gifts: ["gift_sent", "gift_received", "gift_claimed"],
  Deposits: ["deposit"],
  Withdrawals: ["withdrawal"],
};

export const ACTIVITY_FILTERS: ActivityFilter[] = ["All", "Buys", "Sells", "Gifts", "Deposits", "Withdrawals"];

export const matchesFilter = (item: ActivityItem, filter: ActivityFilter) => filter === "All" || FILTER_KINDS[filter].includes(item.kind);

// utc: the server's render and the first browser render agree on UTC, then the browser switches to its own time zone.
const fields = (d: Date, utc: boolean) =>
  utc
    ? { year: d.getUTCFullYear(), month: d.getUTCMonth(), date: d.getUTCDate(), hours: d.getUTCHours(), minutes: d.getUTCMinutes() }
    : { year: d.getFullYear(), month: d.getMonth(), date: d.getDate(), hours: d.getHours(), minutes: d.getMinutes() };

const sameDay = (a: Date, b: Date, utc: boolean) => {
  const x = fields(a, utc);
  const y = fields(b, utc);
  return x.year === y.year && x.month === y.month && x.date === y.date;
};

// "2:14 PM".
export function clockTime(iso: string, utc = false) {
  const { hours, minutes } = fields(new Date(iso), utc);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`;
}

// "Today", "Yesterday", "Nov 18", or "Nov 18, 2025" for an earlier year.
export function dayLabel(iso: string, now = new Date(), utc = false) {
  const d = new Date(iso);
  if (sameDay(d, now, utc)) return "Today";
  const yesterday = new Date(now);
  if (utc) yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  else yesterday.setDate(yesterday.getDate() - 1);
  if (sameDay(d, yesterday, utc)) return "Yesterday";
  const f = fields(d, utc);
  const day = `${MONTHS[f.month]} ${f.date}`;
  return f.year === fields(now, utc).year ? day : `${day}, ${f.year}`;
}

// "Nov 21, 2:14 PM" for a detail row.
export function dateTime(iso: string, now = new Date(), utc = false) {
  const f = fields(new Date(iso), utc);
  const year = f.year === fields(now, utc).year ? "" : `, ${f.year}`;
  return `${MONTHS[f.month]} ${f.date}${year}, ${clockTime(iso, utc)}`;
}

// Newest-first items into day groups, keeping their order.
export function groupByDay(items: ActivityItem[], now = new Date(), utc = false) {
  const groups: { label: string; items: ActivityItem[] }[] = [];
  for (const item of items) {
    const label = dayLabel(item.createdAt, now, utc);
    const last = groups[groups.length - 1];
    if (last?.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  }
  return groups;
}
