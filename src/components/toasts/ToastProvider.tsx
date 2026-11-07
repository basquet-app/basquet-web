"use client";

import type { ReactNode } from "react";
import { Toaster } from "sonner";

const TOAST_MS = 5000;
const DESKTOP_OFFSET = 32;
// Phones keep toasts above the floating tab bar and the bottom action bars
const MOBILE_OFFSET = { bottom: 128, left: 16, right: 16 };

export function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="bottom-right"
        theme="dark"
        offset={DESKTOP_OFFSET}
        mobileOffset={MOBILE_OFFSET}
        gap={10}
        visibleToasts={3}
        toastOptions={{ unstyled: true, duration: TOAST_MS }}
      />
    </>
  );
}
