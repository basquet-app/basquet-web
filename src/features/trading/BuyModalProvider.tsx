"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import type { Basket } from "@/types/basket";
import { BuyFlow } from "./BuyFlow";
import { BuyModalContext } from "./buy-modal-context";

type BuyModalProviderProps = {
  baskets: Basket[];
  balance: number;
  children: ReactNode;
};

// One buy modal for the whole app; any BuyButton opens it for its basket.
export function BuyModalProvider({ baskets, balance, children }: BuyModalProviderProps) {
  const [basketId, setBasketId] = useState<string | null>(null);
  const value = useMemo(() => ({ open: (id: string) => setBasketId(id) }), []);
  const close = useCallback(() => setBasketId(null), []);
  const basket = basketId ? baskets.find((b) => b.id === basketId) : undefined;
  return (
    <BuyModalContext.Provider value={value}>
      {children}
      {basket ? <BuyFlow key={basket.id} basket={basket} balance={balance} onClose={close} /> : null}
    </BuyModalContext.Provider>
  );
}
