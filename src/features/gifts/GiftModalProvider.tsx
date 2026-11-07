"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { GIFT_BASKET_IDS } from "@/constants/gifts";
import type { Basket } from "@/types/basket";
import { GiftForm, type SentSummary } from "./GiftForm";
import { GiftSentDialog } from "./GiftSentDialog";
import { GiftModalContext, type GiftPrefill } from "./gift-modal-context";

type GiftModalProviderProps = {
  baskets: Basket[];
  children: ReactNode;
};

// One send-a-gift modal for the whole app; any GiftButton opens it.
export function GiftModalProvider({ baskets, children }: GiftModalProviderProps) {
  const [prefill, setPrefill] = useState<GiftPrefill>({});
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState<SentSummary | null>(null);
  const value = useMemo(() => ({ open: (p: GiftPrefill = {}) => { setPrefill(p); setOpen(true); } }), []);
  const defaults = GIFT_BASKET_IDS.flatMap((id) => baskets.find((b) => b.id === id) ?? []);
  const picked = prefill.basketId;
  const extra = picked && !GIFT_BASKET_IDS.includes(picked) ? baskets.find((b) => b.id === picked) : undefined;
  const options = extra ? [extra, ...defaults.slice(0, 2)] : defaults;

  return (
    <GiftModalContext.Provider value={value}>
      {children}
      <Dialog open={open} onClose={() => setOpen(false)} label="Send a gift" size="md">
        {open ? (
          <GiftForm
            baskets={options}
            initialBasketId={picked ?? options[0]?.id}
            initialTo={prefill.to}
            initialMessage={prefill.message}
            onSent={(summary) => {
              setOpen(false);
              setSent(summary);
            }}
          />
        ) : null}
      </Dialog>
      <GiftSentDialog open={sent !== null} onClose={() => setSent(null)} to={sent?.to ?? ""} amount={sent?.amount ?? 0} basketName={sent?.basketName ?? ""} />
    </GiftModalContext.Provider>
  );
}
