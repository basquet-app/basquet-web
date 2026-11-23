export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const shortDate = (date: Date) => `${MONTHS[date.getMonth()]} ${date.getDate()}`;

// "now", "5m", "3h", "2d", then a date like "Nov 4": the short times posts and notifications show.
export function timeAgo(iso: string, now = Date.now()) {
  const date = new Date(iso);
  const minutes = Math.floor((now - date.getTime()) / 60_000);
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}h`;
  if (minutes < 60 * 24 * 7) return `${Math.floor(minutes / (60 * 24))}d`;
  return shortDate(date);
}

// Whether a time falls on today's calendar date, for Today / Earlier groups.
export function isToday(iso: string, now = new Date()) {
  return new Date(iso).toDateString() === now.toDateString();
}

// "Today", "Yesterday" or "Nov 4", for activity and gift rows.
export function dayLabel(iso: string, now = new Date()) {
  if (isToday(iso, now)) return "Today";
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  return new Date(iso).toDateString() === yesterday.toDateString() ? "Yesterday" : shortDate(new Date(iso));
}

// "Mon, Nov 10" for a next-run date.
export function shortDay(iso: string) {
  const date = new Date(iso);
  return `${DAYS[date.getDay()]}, ${shortDate(date)}`;
}
