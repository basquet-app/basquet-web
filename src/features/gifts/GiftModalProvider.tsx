"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { GIFT_BASKET_IDS } from "@/constants/gifts";
import type { Basket } from "@/types/basket";
import { NotEligibleDialog } from "@/components/dialogs/NotEligibleDialog";
import { useBlocked, useSignedIn } from "@/hooks/useSignedIn";
import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { GiftForm } from "./GiftForm";
import type { SentSummary } from "./useSendGift";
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
  const signedIn = useSignedIn();
  const signIn = useSignInPrompt();
  // Sending a gift spends your cash, so guests sign in first instead of filling in a form they can't send.
  const value = useMemo(() => ({ open: (p: GiftPrefill = {}) => (signedIn ? (setPrefill(p), setOpen(true)) : signIn()) }), [signedIn, signIn]);
  const blocked = useBlocked();
  const picks = GIFT_BASKET_IDS.flatMap((id) => baskets.find((b) => b.id === id) ?? []);
  const defaults = picks.length ? picks : baskets.slice(0, 3);
  const picked = prefill.basketId;
  const extra = picked && !GIFT_BASKET_IDS.includes(picked) ? baskets.find((b) => b.id === picked) : undefined;
  const options = extra ? [extra, ...defaults.slice(0, 2)] : defaults;

  return (
    <GiftModalContext.Provider value={value}>
      {children}
      <NotEligibleDialog open={open && blocked} onClose={() => setOpen(false)} />
      <Dialog open={open && !blocked} onClose={() => setOpen(false)} label="Send a gift" size="md">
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
      <GiftSentDialog open={sent !== null} onClose={() => setSent(null)} to={sent?.to ?? ""} amount={sent?.amount ?? 0} basketName={sent?.basketName ?? ""} code={sent?.code ?? ""} />
    </GiftModalContext.Provider>
  );
}
