"use client";

import { createContext, useContext } from "react";

type BuyModal = {
  /** Opens the buy modal for one basket. */
  open: (basketId: string) => void;
};

export const BuyModalContext = createContext<BuyModal | null>(null);

export function useBuyModal() {
  const ctx = useContext(BuyModalContext);
  if (!ctx) throw new Error("useBuyModal must be used inside BuyModalProvider");
  return ctx;
}
