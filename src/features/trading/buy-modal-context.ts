"use client";

import { createContext, useContext } from "react";
import type { Basket } from "@/types/basket";

export type BuyOptions = {
  /** Prefilled amount, e.g. $5 for a first buy. */
  amount?: number;
  /** The basket itself, for ones not in the catalog list (your own or copied baskets). */
  basket?: Basket;
};

type BuyModal = {
  /** Opens the buy modal for one basket. */
  open: (basketId: string, options?: BuyOptions) => void;
};

export const BuyModalContext = createContext<BuyModal | null>(null);

export function useBuyModal() {
  const ctx = useContext(BuyModalContext);
  if (!ctx) throw new Error("useBuyModal must be used inside BuyModalProvider");
  return ctx;
}
