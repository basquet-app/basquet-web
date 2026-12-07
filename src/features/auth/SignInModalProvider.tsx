"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { SignInGate } from "./SignInGate";
import { SIGN_IN_EVENT } from "@/constants/sign-in";
import { SignInModalContext } from "./sign-in-modal-context";

// One sign-in modal for the whole app: email, then the code, over whatever page the guest was on. Signing in refreshes that
// page as them. The form only mounts while the modal is open, so a signed-in person browsing never runs its redirect.
export function SignInModalProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState<{ next: string } | null>(null);
  // Read where the guest is when it opens, not while rendering, so the layout holding this can stay static.
  const open = useCallback((next?: string) => setOpened({ next: next ?? window.location.pathname + window.location.search }), []);
  const close = useCallback(() => setOpened(null), []);
  const value = useMemo(() => ({ open }), [open]);
  useEffect(() => {
    const onAsk = () => open();
    window.addEventListener(SIGN_IN_EVENT, onAsk);
    return () => window.removeEventListener(SIGN_IN_EVENT, onAsk);
  }, [open]);
  return (
    <SignInModalContext.Provider value={value}>
      {children}
      <Dialog open={opened !== null} onClose={close} label="Sign in" focusField>
        {opened ? <SignInGate bare next={opened.next} onDone={close} /> : null}
      </Dialog>
    </SignInModalContext.Provider>
  );
}
