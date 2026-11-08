// What regular buys into a basket would be worth today, replayed on its past prices.

export type Cadence = "once" | "weekly" | "monthly";

/** How much time each chart range covers, so buys land on the right days. */
export const RANGE_YEARS: Record<string, number> = { "1M": 1 / 12, "6M": 0.5, "1Y": 1 };

const BUYS_PER_YEAR: Record<Exclude<Cadence, "once">, number> = { weekly: 52, monthly: 12 };

/** Maps the buy flow's frequency values ("once", "Monday", "1st of the month") to a cadence. */
export function cadenceOf(frequency: string): Cadence {
  if (frequency === "Monday") return "weekly";
  if (frequency === "1st of the month") return "monthly";
  return "once";
}

export type Backtest = { invested: number; value: number; pct: number; buys: number };

export function backtest(prices: number[], years: number, amount: number, cadence: Cadence): Backtest | null {
  if (prices.length < 2 || amount <= 0) return null;
  // Points between buys: the series spans `years`, and a weekly plan buys 52 times a year.
  const gap = cadence === "once" ? prices.length : prices.length / (years * BUYS_PER_YEAR[cadence]);
  let units = 0;
  let buys = 0;
  for (let t = 0; t < prices.length; t += Math.max(gap, 1)) {
    units += amount / prices[Math.floor(t)];
    buys += 1;
  }
  const invested = amount * buys;
  const value = units * prices[prices.length - 1];
  return { invested, value, pct: (value / invested - 1) * 100, buys };
}
