"use client";

import { createContext, useContext } from "react";

export type BuyPreset = { amount?: number; frequency?: string };

type BuyModal = {
  /** Opens the buy modal for one basket, optionally starting at an amount and frequency (e.g. from the What if calculator). */
  open: (basketId: string, preset?: BuyPreset) => void;
};

export const BuyModalContext = createContext<BuyModal | null>(null);

export function useBuyModal() {
  const ctx = useContext(BuyModalContext);
  if (!ctx) throw new Error("useBuyModal must be used inside BuyModalProvider");
  return ctx;
}
