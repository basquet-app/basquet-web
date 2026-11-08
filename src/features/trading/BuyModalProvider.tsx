"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import type { Basket } from "@/types/basket";
import { BuyFlow } from "./BuyFlow";
import { BuyModalContext, type BuyPreset } from "./buy-modal-context";

type BuyModalProviderProps = {
  baskets: Basket[];
  balance: number;
  children: ReactNode;
};

// One buy modal for the whole app; any BuyButton opens it for its basket.
export function BuyModalProvider({ baskets, balance, children }: BuyModalProviderProps) {
  const [request, setRequest] = useState<{ id: string; preset?: BuyPreset } | null>(null);
  const value = useMemo(() => ({ open: (id: string, preset?: BuyPreset) => setRequest({ id, preset }) }), []);
  const close = useCallback(() => setRequest(null), []);
  const basket = request ? baskets.find((b) => b.id === request.id) : undefined;
  return (
    <BuyModalContext.Provider value={value}>
      {children}
      {basket ? <BuyFlow key={basket.id} basket={basket} balance={balance} preset={request?.preset} onClose={close} /> : null}
    </BuyModalContext.Provider>
  );
}
