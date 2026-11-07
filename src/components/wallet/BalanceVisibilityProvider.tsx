"use client";

import { useCallback, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { BalanceVisibilityContext } from "@/hooks/useBalanceVisibility";

const STORAGE_KEY = "basquet:hide-balance";
const CHANGE_EVENT = "basquet:hide-balance-change";

function read() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function BalanceVisibilityProvider({ children }: { children: ReactNode }) {
  const hidden = useSyncExternalStore(subscribe, read, () => false);

  const toggle = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, read() ? "0" : "1");
    } catch {
      // Storage blocked (private mode): the toggle can't persist, so it has no effect
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const value = useMemo(() => ({ hidden, toggle }), [hidden, toggle]);
  return <BalanceVisibilityContext.Provider value={value}>{children}</BalanceVisibilityContext.Provider>;
}
