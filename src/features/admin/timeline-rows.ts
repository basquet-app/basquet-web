import type { TimelineRow } from "@/types/admin";

const TIME = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", timeZone: "UTC" });

// Exact to the second and in UTC, so a line here matches the backend's own logs.
export const logTime = (iso: string) => `${TIME.format(new Date(iso))} UTC`;

// A Timeline page link that keeps only the parameters that are set.
export const timelineHref = (params: Record<string, string | undefined>) => {
  const query = new URLSearchParams(Object.entries(params).filter((entry): entry is [string, string] => Boolean(entry[1]))).toString();
  return query ? `/admin/timeline?${query}` : "/admin/timeline";
};

export const isFailure = (row: TimelineRow) => row.type === "request" && row.status >= 400;

// What happened, in one line: the event's kind, or the request's method and route.
export const rowTitle = (row: TimelineRow) => (row.type === "event" ? row.kind : `${row.method} ${row.route}`);

// The request's outcome, or where the event came from.
export const rowOutcome = (row: TimelineRow) => (row.type === "event" ? row.source : [row.status, row.errorCode].filter(Boolean).join(" "));

// The context after the time: who asked and how long it took, or what the event was about.
export function rowContext(row: TimelineRow) {
  if (row.type === "event") return row.subject ? [row.subject] : [];
  return [[row.client, row.clientVersion].filter(Boolean).join(" "), `${row.durationMs.toLocaleString("en-US")} ms`, row.country ?? ""].filter(Boolean);
}
