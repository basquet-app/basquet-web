import { pct } from "@/lib/drift";
import type { HeldPosition, WeightPair } from "@/types/rebalance";

type Update = NonNullable<HeldPosition["update"]>;

// The stock furthest from its target, so a sentence can say what actually moved.
export const furthest = (rows: WeightPair[]): WeightPair | undefined =>
  rows.reduce<WeightPair | undefined>((a, b) => (!a || Math.abs(b.actualBps - b.targetBps) > Math.abs(a.actualBps - a.targetBps) ? b : a), undefined);

export function driftBody(rows: WeightPair[]) {
  const top = furthest(rows);
  return top ? `Prices moved, so ${top.ticker} is ${pct(top.actualBps)} of your basket instead of ${pct(top.targetBps)}.` : "Prices moved your mix away from the target weights.";
}

// The maker's note (or a plain line), then the stock that moved most against your mix now.
export function updateBody(update: Update, rows: WeightPair[]) {
  const top = furthest(rows);
  const why = update.note ? `The maker says: “${update.note.trim().replace(/[.!?]+$/, "")}”.` : "The maker changed the weights.";
  const moved = top ? ` ${top.ticker} is now ${pct(top.targetBps)} of the basket. Yours is ${pct(top.actualBps)}.` : "";
  return `${why}${moved} Your basket keeps its mix until you rebalance.`;
}
