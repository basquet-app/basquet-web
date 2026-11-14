import { returnPeriod } from "@/lib/return-period";
import type { Basket } from "@/types/basket";

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

// "Seven stocks." reads better than "7 stocks." on a card; past ten, digits.
export const countWord = (n: number) => WORDS[n] ?? String(n);

// "↑ 4.4% since Aug 5": always with its period, never a bare number.
export const pctLine = (pct: number, period: string) => `${pct >= 0 ? "↑" : "↓"} ${Math.abs(pct).toFixed(1)}% ${period}`;

export const returnLine = (b: Pick<Basket, "returnPct" | "period" | "since">) => pctLine(b.returnPct, returnPeriod(b));
