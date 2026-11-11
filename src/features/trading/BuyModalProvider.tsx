"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useMemo, useState, type ReactNode } from "react";
import { NotEligibleDialog } from "@/components/dialogs/NotEligibleDialog";
import { useBlocked, useSignedIn } from "@/hooks/useSignedIn";
import type { Basket } from "@/types/basket";
import { BuyFlow } from "./BuyFlow";
import { BuyModalContext, type BuyOptions } from "./buy-modal-context";

type BuyModalProviderProps = {
  baskets: Basket[];
  balance: number;
  children: ReactNode;
};

type Opened = BuyOptions & { basketId: string };

// One buy modal for the whole app; any BuyButton opens it for its basket. Guests sign in first; people who can't trade see why.
export function BuyModalProvider({ baskets, balance, children }: BuyModalProviderProps) {
  const [opened, setOpened] = useState<Opened | null>(null);
  const [blockedOpen, setBlockedOpen] = useState(false);
  const signedIn = useSignedIn();
  const blocked = useBlocked();
  const router = useRouter();
  const pathname = usePathname();
  const open = useCallback(
    (basketId: string, options: BuyOptions = {}) => {
      if (!signedIn) return router.push(`/sign-in?next=${encodeURIComponent(pathname)}`);
      if (blocked) return setBlockedOpen(true);
      setOpened({ basketId, ...options });
    },
    [signedIn, blocked, router, pathname],
  );
  const value = useMemo(() => ({ open }), [open]);
  const close = useCallback(() => setOpened(null), []);
  const basket = opened ? (opened.basket ?? baskets.find((b) => b.id === opened.basketId)) : undefined;
  return (
    <BuyModalContext.Provider value={value}>
      {children}
      {basket ? <BuyFlow key={basket.id} basket={basket} balance={balance} initialAmount={opened?.amount} onClose={close} /> : null}
      <NotEligibleDialog open={blockedOpen} onClose={() => setBlockedOpen(false)} />
    </BuyModalContext.Provider>
  );
}
