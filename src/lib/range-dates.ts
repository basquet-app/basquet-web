const DAY = 86_400_000;

const RANGE_DAYS: Record<string, number> = { "1M": 30, "6M": 182, "1Y": 365, ALL: 730 };
const RANGE_MS: Record<string, number> = { "1H": 3_600_000, "1D": DAY };

const SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const LONG = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const TIME = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });

const parse = (day: string) => Date.parse(day.length > 10 ? day : `${day}T00:00:00Z`);
// Intraday points include timestamps, including the first day of an account.
const isTime = (point: string) => point.length > 10;

// One label per point, from the point's real date or time; the newest reads "Today", or "Now" on 1H and 1D.
export function dayLabels(days: string[], time = TIME): string[] {
  if (days[0] && isTime(days[0])) return days.map((t, i) => (i === days.length - 1 ? "Now" : time.format(new Date(t))));
  const spanDays = days.length > 1 ? (parse(days.at(-1)!) - parse(days[0]!)) / DAY : 0;
  const format = spanDays > 365 ? LONG : SHORT;
  return days.map((day, i) => (i === days.length - 1 ? "Today" : format.format(parse(day))));
}

// "Past 1Y" only when the data covers the range; otherwise say when it starts ("Since Aug 24"), so a 3-month
// history never reads as a year's return. A week of slack covers weekends and holidays at the start.
export function periodLabel(range: string, days: string[], now = Date.now()): string {
  if (range === "ALL") return "All time";
  if (range === "1H") return "Past hour";
  if (range === "1D") return "Past day";
  const first = days[0];
  const wanted = RANGE_DAYS[range] ?? 365;
  if (first && (now - parse(first)) / DAY < wanted - 7) return `Since ${SHORT.format(parse(first))}`;
  return `Past ${range}`;
}

// When a short range starts (now minus an hour or a day), as an ISO time; trade marks use it, longer ranges don't need it.
export const rangeStart = (range: string, now = Date.now()) => (RANGE_MS[range] ? new Date(now - RANGE_MS[range]).toISOString() : undefined);

// How much time a series covers, from its first to last point; a range's nominal length when it has under two.
export function seriesSpan(range: string, days: string[]) {
  if (days.length > 1) return parse(days.at(-1)!) - parse(days[0]!);
  return RANGE_MS[range] ?? (RANGE_DAYS[range] ?? 365) * DAY;
}
