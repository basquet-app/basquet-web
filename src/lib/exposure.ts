import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";

// By stock shows the five biggest holdings, then the rest as one "Other" slice.
const TOP_STOCKS = 5;

export function toExposure(rows: { ticker: string; weight: number }[]): AllocationItem[] {
  const top = rows.slice(0, TOP_STOCKS).map((r, i) => ({ label: r.ticker, weight: Math.round(r.weight), color: colorAt(i) }));
  const rest = rows.slice(TOP_STOCKS).reduce((sum, r) => sum + r.weight, 0);
  return rest > 0 ? [...top, { label: "Other", weight: Math.round(rest), color: "other" as const }] : top;
}
