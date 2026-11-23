import { Button } from "@/components/ui/Button";
import { TextButton } from "@/components/ui/TextButton";
import type { HeldPosition, WeightPair } from "@/types/rebalance";
import { pct } from "@/lib/drift";
import { updateBody } from "@/lib/rebalance-copy";

type WeightsUpdateCardProps = { update: NonNullable<HeldPosition["update"]>; rows: WeightPair[]; onAccept: () => void; onKeep: () => void };

const day = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

// The maker changed the weights: their note, the stock that moved most against your mix, every change, and the holder's choice. Nothing trades until they accept.
export function WeightsUpdateCard({ update, rows, onAccept, onKeep }: WeightsUpdateCardProps) {
  const tickers = [...new Set([...update.weights.map((w) => w.ticker), ...update.previous.map((w) => w.ticker)])];
  const was = (t: string) => update.previous.find((w) => w.ticker === t)?.weightBps ?? 0;
  const now = (t: string) => update.weights.find((w) => w.ticker === t)?.weightBps ?? 0;
  return (
    <section className="glass glass-rim flex flex-col gap-4 rounded-lg p-5" aria-label="Weights updated">
      <div className="flex flex-col gap-1">
        <p className="text-caption font-semibold tracking-label text-lime uppercase">Weights updated {day(update.createdAt)}</p>
        <p className="text-ink-2">{updateBody(update, rows)}</p>
      </div>
      <ul className="flex flex-col gap-1.5 text-small tabular-nums">
        {tickers.map((t) => (
          <li key={t} className="flex justify-between gap-3">
            <span className="font-semibold tracking-ticker">{t}</span>
            <span className={now(t) === was(t) ? "text-ink-3" : "text-ink"}>
              {pct(was(t))} → {pct(now(t))}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-4">
        <Button icon="swap" onClick={onAccept}>Rebalance to new weights</Button>
        <TextButton onClick={onKeep}>Keep my current mix</TextButton>
      </div>
    </section>
  );
}
