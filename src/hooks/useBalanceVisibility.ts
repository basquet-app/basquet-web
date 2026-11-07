"use client";

import { createContext, useContext } from "react";

export type BalanceVisibility = {
  hidden: boolean;
  toggle: () => void;
};

export const BalanceVisibilityContext = createContext<BalanceVisibility>({ hidden: false, toggle: () => undefined });

export function useBalanceVisibility() {
  return useContext(BalanceVisibilityContext);
}
