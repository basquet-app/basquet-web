import { returnPeriod } from "@/lib/return-period";
import type { Basket } from "@/types/basket";

// The hero number on a share card: "+12.4%" / "−3.1%" (a real minus), with the tone that colors it.
export const pctHero = (pct: number) => ({ value: `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}%`, tone: pct >= 0 ? ("up" as const) : ("down" as const) });

// "1Y return" / "Return if held since Aug 5": a return always says over what.
export const returnCaption = (b: Pick<Basket, "period" | "since" | "hypothetical">) => `Return, ${returnPeriod(b)}`;

// "↑ 4.4% since Aug 5": always with its period, never a bare number.
export const pctLine = (pct: number, period: string) => `${pct >= 0 ? "↑" : "↓"} ${Math.abs(pct).toFixed(1)}% ${period}`;
