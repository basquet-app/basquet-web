"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { SessionSync } from "./SessionSync";

// If Privy never loads (blocked script, offline), the guest page shows after this rather than a skeleton forever.
const GIVE_UP_MS = 8000;

type SessionRestoreProps = { restoring: boolean; fallback: ReactNode; children: ReactNode };

// A returning visitor whose sign-in token expired is rendered as a guest; show the skeleton while Privy renews it and the page
// reloads as them, instead of a signed-out page for a moment. If the session turns out to be gone, the guest page shows.
export function SessionRestore({ restoring, fallback, children }: SessionRestoreProps) {
  const { ready, authenticated } = useAuth();
  const [gaveUp, setGaveUp] = useState(false);
  useEffect(() => {
    if (!restoring) return;
    const timer = setTimeout(() => setGaveUp(true), GIVE_UP_MS);
    return () => clearTimeout(timer);
  }, [restoring]);
  if (restoring && !gaveUp && (!ready || authenticated)) {
    return (
      <>
        <SessionSync signedIn={false} />
        {fallback}
      </>
    );
  }
  return children;
}
