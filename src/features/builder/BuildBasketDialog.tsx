"use client";

import { Dialog } from "@/components/dialogs/Dialog";
import type { Stock } from "@/types/stock";
import { BasketWizard } from "./BasketWizard";

type BuildBasketDialogProps = {
  open: boolean;
  onClose: () => void;
  /** Every stock you can pick, tradable ones first. */
  pool: Stock[];
};

export function BuildBasketDialog({ open, onClose, pool }: BuildBasketDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} label="New basket" size="md">
      {open ? (
        <BasketWizard
          pool={pool}
          initialDraft={{ name: "", description: "", items: [] }}
          onCreated={onClose}
        />
      ) : null}
    </Dialog>
  );
}
