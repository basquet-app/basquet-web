"use client";

import { Dialog } from "@/components/dialogs/Dialog";
import type { AllocationItem, Stock } from "@/types/stock";
import { BasketWizard } from "./BasketWizard";

export type BuilderSeed = {
  items: AllocationItem[];
  names: Record<string, string>;
  results: Stock[];
  pool: Stock[];
  tags: string[];
};

type BuildBasketDialogProps = {
  open: boolean;
  onClose: () => void;
  seed: BuilderSeed;
};

export function BuildBasketDialog({ open, onClose, seed }: BuildBasketDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} label="New basket" size="md">
      {open ? (
        <BasketWizard
          pool={seed.pool}
          initialDraft={{ name: "AI Picks & Shovels", description: "The chips, clouds and power behind every model.", isPublic: true, items: seed.items }}
          onCreated={onClose}
        />
      ) : null}
    </Dialog>
  );
}
