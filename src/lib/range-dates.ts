const DAY = 86_400_000;

const RANGE_DAYS: Record<string, number> = { "1M": 30, "6M": 182, "1Y": 365, ALL: 730 };

const SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const LONG = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

const parse = (day: string) => Date.parse(`${day}T00:00:00Z`);

// One label per point, from the point's real date; the newest reads "Today".
export function dayLabels(days: string[]): string[] {
  const spanDays = days.length > 1 ? (parse(days.at(-1)!) - parse(days[0]!)) / DAY : 0;
  const format = spanDays > 365 ? LONG : SHORT;
  return days.map((day, i) => (i === days.length - 1 ? "Today" : format.format(parse(day))));
}

// "Past 1Y" only when the data covers the range; otherwise say when it starts ("Since Aug 24"), so a 3-month
// history never reads as a year's return. A week of slack covers weekends and holidays at the start.
export function periodLabel(range: string, days: string[], now = Date.now()): string {
  if (range === "ALL") return "All time";
  const first = days[0];
  const wanted = RANGE_DAYS[range] ?? 365;
  if (first && (now - parse(first)) / DAY < wanted - 7) return `Since ${SHORT.format(parse(first))}`;
  return `Past ${range}`;
}
