import { OG } from "@/constants/og-theme";

// The return as a card shows it: "+12.4%" / "−3.1%" (a real minus), lime when up and coral when down.
export const pctHero = (pct: number) => ({ value: `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}%`, color: pct < 0 ? OG.down : OG.up });

// "+4.4% since Aug 5": always with its period, never a bare number.
// A losing basket's card leads with what's inside instead of a red number: these cards go out at happy moments, like the app's.
export const basketHero = (pct: number, stocks: number, period: string) =>
  pct < 0 ? { value: `${stocks} stocks`, color: OG.ink, suffix: "in one basket" } : { ...pctHero(pct), suffix: period };

export const pctLine = (pct: number, period: string) => `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}% ${period}`;

// Under any card that shows a return: where to buy, and that past returns don't promise future ones.
export const RETURN_FOOTER = "From $5 on basquet.trade · Past returns aren’t a guide";

// Under a tenth of a percent reads as "+0.0%", which looks broken; such a card shows the action instead.
export const showsReturn = (pct: number) => Math.abs(pct) >= 0.05;
