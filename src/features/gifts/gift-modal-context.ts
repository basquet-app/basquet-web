"use client";

import { createContext, useContext } from "react";

export type GiftPrefill = { basketId?: string; to?: string; message?: string };

type GiftModal = {
  /** Opens the send-a-gift modal, optionally with a basket, recipient or message filled in. */
  open: (prefill?: GiftPrefill) => void;
};

export const GiftModalContext = createContext<GiftModal | null>(null);

export function useGiftModal() {
  const ctx = useContext(GiftModalContext);
  if (!ctx) throw new Error("useGiftModal must be used inside GiftModalProvider");
  return ctx;
}
