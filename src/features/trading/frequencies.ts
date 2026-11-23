import type { Cadence } from "@/api/types";

export const FREQUENCIES = [
  { value: "once", label: "One time" },
  { value: "Monday", label: "Weekly" },
  { value: "1st of the month", label: "Monthly" },
];

export function frequencyCta(frequency: string) {
  if (frequency === "Monday") return "every week";
  if (frequency === "1st of the month") return "every month";
  return "";
}

// The repeat each choice sets up; "once" has none.
export const CADENCE: Record<string, Cadence> = { Monday: "weekly", "1st of the month": "monthly" };
