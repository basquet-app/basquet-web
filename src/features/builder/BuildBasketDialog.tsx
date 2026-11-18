"use client";

import { Dialog } from "@/components/dialogs/Dialog";
import type { Stock } from "@/types/stock";
import { BasketWizard } from "./BasketWizard";
import { addToDraft } from "./draft";

type BuildBasketDialogProps = {
  open: boolean;
  onClose: () => void;
  /** Every stock you can pick, tradable ones first. */
  pool: Stock[];
  /** A stock already picked, e.g. building from that stock's page. */
  start?: Stock;
};

export function BuildBasketDialog({ open, onClose, pool, start }: BuildBasketDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} label="New basket" size="md">
      {open ? (
        <BasketWizard
          pool={pool}
          initialDraft={{ name: "", description: "", items: start ? addToDraft([], start) : [] }}
          onCreated={onClose}
        />
      ) : null}
    </Dialog>
  );
}
