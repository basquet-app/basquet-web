"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage, isStatus } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { isNotEligible } from "@/hooks/useSignedIn";
import { intentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { useTradingGate } from "@/features/trading/trading-gate-context";
import { sendGift } from "@/services/client/gifts";

const HANDLE = /^@?[a-zA-Z0-9_]{3,20}$/;

export type SentSummary = { to: string; amount: number; basketName: string; code: string };

// Send to an @handle, or leave "To" empty for a link anyone can claim.
export function useSendGift(onSent: (summary: SentSummary) => void) {
  const [sending, setSending] = useState(false);
  const [keys] = useState(intentKeys);
  const toast = useToast();
  const router = useRouter();
  const allowed = useTradingGate();

  const toError = (to: string) => (to.trim() && !HANDLE.test(to.trim()) ? "Use an @handle, or leave it empty to send a link." : undefined);

  async function send({ basketId, basketName, amount, to, message }: { basketId: string; basketName: string; amount: number; to: string; message: string }) {
    const handle = to.trim().replace(/^@/, "");
    if (!allowed()) return;
    setSending(true);
    try {
      const gift = await sendGift({ basketId, amount, toHandle: handle, message: message.trim() }, keys);
      track("gift_sent", { basketId, amount, byLink: !handle });
      onSent({ to: handle ? `@${handle}` : "a link", amount, basketName, code: gift.code });
      router.refresh();
    } catch (error) {
      if (isNotEligible(error)) toast({ kind: "err", ...NOT_ELIGIBLE });
      else if (isStatus(error, 404)) toast({ kind: "err", title: `No one goes by @${handle}`, description: "Check the handle, or leave it empty to send a link." });
      else toast({ kind: "err", title: "Couldn’t send the gift", description: errorMessage(error) });
    } finally {
      setSending(false);
    }
  }

  return { sending, send, toError };
}
