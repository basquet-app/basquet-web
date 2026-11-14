"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { Dialog } from "@/components/dialogs/Dialog";
import { TextField } from "@/components/forms/TextField";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { nudgeWeight, wholeWeights } from "@/features/builder/draft";
import { WeightStep } from "@/features/builder/WeightStep";
import { updateWeights } from "@/services/client/rebalance";
import type { AllocationItem } from "@/types/stock";

type EditWeightsButtonProps = { basketId: string; allocation: AllocationItem[]; names: Record<string, string> };

// The maker's way to change their basket's weights. Holders are told and choose whether to follow; nobody's money moves.
export function EditWeightsButton({ basketId, allocation, names }: EditWeightsButtonProps) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(allocation);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const router = useRouter();
  const changed = wholeWeights(items).some((w) => w.weight !== Math.round(allocation.find((a) => a.label === w.ticker)?.weight ?? 0));

  async function save() {
    setBusy(true);
    try {
      await updateWeights(basketId, wholeWeights(items), note.trim() || undefined);
      toast({ kind: "ok", title: "Weights updated", description: "People who hold this basket have been told. New buys use these weights." });
      setOpen(false);
      router.refresh();
    } catch (error) {
      toast({ kind: "err", title: "Couldn’t update the weights", description: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button variant="tertiary" size="sm" icon="sliders" onClick={() => (setItems(allocation), setOpen(true))}>
        Edit weights
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} label="Edit weights" size="md">
        <h2 className="text-title">Edit weights</h2>
        <p className="text-ink-2">Holders get a note and choose whether to rebalance. You can change weights once a day.</p>
        <WeightStep items={items} names={names} onNudge={(ticker, delta) => setItems((now) => nudgeWeight(now, ticker, delta))} />
        <TextField label="What changed (optional)" placeholder="e.g. More AMD after its new chips" value={note} maxLength={200} onChange={(e) => setNote(e.target.value)} />
        <Button size="lg" block loading={busy} disabled={!changed} onClick={save}>
          Save new weights
        </Button>
      </Dialog>
    </>
  );
}
