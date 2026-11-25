"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const WAIT_SECONDS = 30;

// "Resend code" under the code field, locked for 30 seconds after each send so it can't be hammered.
export function ResendCode({ onResend }: { onResend: () => Promise<boolean> }) {
  const [left, setLeft] = useState(WAIT_SECONDS);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);
  async function resend() {
    setBusy(true);
    if (await onResend()) setLeft(WAIT_SECONDS);
    setBusy(false);
  }
  return (
    <Button variant="ghost" block disabled={left > 0} loading={busy} onClick={resend}>
      {left > 0 ? `Resend code in 0:${String(left).padStart(2, "0")}` : "Resend code"}
    </Button>
  );
}
