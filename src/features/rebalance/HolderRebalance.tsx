"use client";

import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useTradingGate } from "@/features/trading/trading-gate-context";
import type { HeldPosition } from "@/types/rebalance";
import { pairsAgainst, pct, SHOW_DRIFT_BPS } from "@/lib/drift";
import { RebalanceDialog } from "./RebalanceDialog";
import { WeightsUpdateCard } from "./WeightsUpdateCard";

type HolderRebalanceProps = { basketId: string; basketName: string; position: HeldPosition };

// "Keep my current mix" is remembered on this device per update, so the card doesn't come back for the same change.
const keptKey = (id: string, version: number) => `basquet:kept-weights:${id}:${version}`;
const readKept = (key: string) => {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
};

// For holders on the basket page: a waiting weights update first, else how far the basket has drifted, with Rebalance.
export function HolderRebalance({ basketId, basketName, position }: HolderRebalanceProps) {
  const allowed = useTradingGate();
  const [open, setOpen] = useState<"drift" | "update" | null>(null);
  const key = keptKey(basketId, position.latestVersion);
  const [keptNow, setKeptNow] = useState(false);
  const kept = useSyncExternalStore(() => () => {}, () => readKept(key), () => false) || keptNow;
  const start = (which: "drift" | "update") => allowed() && setOpen(which);
  const keep = () => {
    try {
      localStorage.setItem(key, "1");
    } catch {}
    setKeptNow(true);
  };
  const drift = position.driftBps ?? 0;

  return (
    <>
      {position.update && !kept ? (
        <WeightsUpdateCard update={position.update} onAccept={() => start("update")} onKeep={keep} />
      ) : drift >= SHOW_DRIFT_BPS ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-glass-2 px-4 py-3">
          <p className="text-control">
            Your {basketName} is <span className="font-semibold">{pct(drift)} off target</span>
          </p>
          <Button size="sm" variant="secondary" icon="swap" onClick={() => start("drift")}>Rebalance</Button>
        </div>
      ) : position.driftBps !== null ? (
        <p className="flex items-center gap-2 text-small text-ink-2">
          <Icon name="check" size={14} /> Your {basketName} is on target
        </p>
      ) : null}
      <RebalanceDialog
        open={open !== null}
        onClose={() => setOpen(null)}
        basketId={basketId}
        basketName={basketName}
        rows={open === "update" && position.update ? pairsAgainst(position.weights, position.update.weights) : position.weights}
        targetVersion={open === "update" ? position.latestVersion : undefined}
        title={open === "update" ? "Move to the new weights?" : "Rebalance now?"}
        description="Sells and buys back inside this basket to match the target. No network fees. Prices can move a little while it runs."
      />
    </>
  );
}
