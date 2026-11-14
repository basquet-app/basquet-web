// The return as a card shows it: "+12.4%" / "−3.1%" (a real minus).
export const pctHero = (pct: number) => ({ value: `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}%` });

// "+4.4% since Aug 5": always with its period, never a bare number.
export const pctLine = (pct: number, period: string) => `${pct >= 0 ? "+" : "−"}${Math.abs(pct).toFixed(1)}% ${period}`;
