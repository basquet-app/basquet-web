"use client";

import { usePathname } from "next/navigation";
import { useCallback, useMemo, useState, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { SignInGate } from "./SignInGate";
import { SignInModalContext } from "./sign-in-modal-context";

// One sign-in modal for the whole app: email, then the code, over whatever page the guest was on. Signing in refreshes that
// page as them. The form only mounts while the modal is open, so a signed-in person browsing never runs its redirect.
export function SignInModalProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [opened, setOpened] = useState<{ next?: string } | null>(null);
  const open = useCallback((next?: string) => setOpened({ next }), []);
  const close = useCallback(() => setOpened(null), []);
  const value = useMemo(() => ({ open }), [open]);
  return (
    <SignInModalContext.Provider value={value}>
      {children}
      <Dialog open={opened !== null} onClose={close} label="Sign in" focusField>
        {opened ? <SignInGate bare next={opened.next ?? pathname} onDone={close} /> : null}
      </Dialog>
    </SignInModalContext.Provider>
  );
}
