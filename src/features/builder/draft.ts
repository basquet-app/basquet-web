import type { AllocationItem, Stock, StockColor } from "@/types/stock";

// What the builder is editing: name, description and the picked stocks with weights.
export type Draft = {
  name: string;
  description: string;
  items: AllocationItem[];
};

export const MAX_STOCKS = 10;
const NEW_STOCK_WEIGHT = 10;

export function addToDraft(items: AllocationItem[], stock: Stock): AllocationItem[] {
  if (items.length >= MAX_STOCKS || items.some((i) => i.label === stock.ticker)) return items;
  const color = (items.length < 6 ? items.length + 1 : "other") as StockColor;
  return [...items, { label: stock.ticker, weight: NEW_STOCK_WEIGHT, color }];
}

export function removeFromDraft(items: AllocationItem[], ticker: string) {
  return items.filter((i) => i.label !== ticker);
}

export function weightPct(items: AllocationItem[], item: AllocationItem) {
  const total = items.reduce((sum, i) => sum + i.weight, 0) || 1;
  return Math.round((item.weight / total) * 100);
}

// Whole percents that add to exactly 100: round down, then the biggest weight takes what's left.
export function wholeWeights(items: AllocationItem[]) {
  const total = items.reduce((sum, i) => sum + i.weight, 0) || 1;
  const floored = items.map((i) => Math.floor((i.weight / total) * 100));
  const top = floored.indexOf(Math.max(...floored));
  const left = 100 - floored.reduce((a, b) => a + b, 0);
  return items.map((i, n) => ({ ticker: i.label, weight: floored[n] + (n === top ? left : 0) }));
}

// Change one stock's raw weight; percentages re-normalise across the basket.
export function nudgeWeight(items: AllocationItem[], ticker: string, delta: number): AllocationItem[] {
  return items.map((i) => (i.label === ticker ? { ...i, weight: Math.max(5, i.weight + delta) } : i));
}
