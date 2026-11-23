"use client";

import { useState, useSyncExternalStore } from "react";
import { useTradingGate } from "@/features/trading/trading-gate-context";
import type { HeldPosition } from "@/types/rebalance";
import { pairsAgainst, SHOW_DRIFT_BPS } from "@/lib/drift";
import { rebalancePreview } from "@/lib/rebalance-preview";
import { DriftCard } from "./DriftCard";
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

// For holders on the basket page: a waiting weights update first, else how far the basket has drifted, with Rebalance. On target shows nothing.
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
  const value = Number(position.value);
  const updateRows = position.update ? pairsAgainst(position.weights, position.update.weights) : [];
  // Drift on a holding too small for any swap to clear the $1 minimum would trade nothing, so it isn't worth asking.
  const worthIt = drift >= SHOW_DRIFT_BPS && rebalancePreview(position.weights, value).length > 0;

  return (
    <>
      {position.update && !kept ? (
        <WeightsUpdateCard update={position.update} rows={updateRows} onAccept={() => start("update")} onKeep={keep} />
      ) : worthIt ? (
        <DriftCard driftBps={drift} weights={position.weights} onRebalance={() => start("drift")} />
      ) : null}
      <RebalanceDialog
        open={open !== null}
        onClose={() => setOpen(null)}
        basketId={basketId}
        basketName={basketName}
        rows={open === "update" && position.update ? updateRows : position.weights}
        value={value}
        targetVersion={open === "update" ? position.latestVersion : undefined}
        title={open === "update" ? "Move to the new weights?" : "Rebalance now?"}
        description="Sells and buys back inside this basket to match the target. No network fees. Prices can move a little while it runs."
      />
    </>
  );
}
