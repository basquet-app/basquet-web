"use client";

import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { PHONE_QUERY } from "@/constants/breakpoints";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const TOAST_MS = 5000;
// Stacked toasts stay expanded: collapsed, Sonner clips the older ones to the newest one's height and their text vanishes.
const DESKTOP_OFFSET = 32;
// Phones drop toasts from the top, clear of the tab bar, bottom bars and sheets
const MOBILE_OFFSET = { top: 16, left: 16, right: 16 };

export function ToastProvider({ children }: { children: ReactNode }) {
  const phone = useMediaQuery(PHONE_QUERY);
  return (
    <>
      {children}
      <Toaster
        position={phone ? "top-center" : "bottom-right"}
        theme="dark"
        offset={DESKTOP_OFFSET}
        mobileOffset={MOBILE_OFFSET}
        gap={10}
        visibleToasts={3}
        expand
        toastOptions={{ unstyled: true, duration: TOAST_MS }}
      />
    </>
  );
}
