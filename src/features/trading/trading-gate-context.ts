"use client";

import { createContext, useContext } from "react";

// Asks whether a trade may go ahead. Without the provider (pages outside the app shell) it says yes and the backend decides.
export const TradingGateContext = createContext<() => boolean>(() => true);

// Call before any trade that isn't behind the buy panel's own gate: false means the "Turn on trading" dialog opened instead.
export function useTradingGate() {
  return useContext(TradingGateContext);
}
