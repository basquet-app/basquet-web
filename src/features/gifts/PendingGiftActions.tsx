"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { TextButton } from "@/components/ui/TextButton";
import { formatUsdShort } from "@/lib/format";
import { cancelGift } from "@/services/client/gifts";
import { CopyGiftLink } from "./CopyGiftLink";

type PendingGiftActionsProps = { id: string; code: string; amount: number };

// A waiting gift: pass its link on again, or take it back (asked once more, since the link stops working).
export function PendingGiftActions({ id, code, amount }: PendingGiftActionsProps) {
  const [asking, setAsking] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const toast = useToast();
  const router = useRouter();

  async function cancel() {
    setCancelling(true);
    try {
      await cancelGift(id);
      toast({ kind: "ok", title: "Gift cancelled", description: `${formatUsdShort(amount)} is back in your balance.` });
      router.refresh();
    } catch (error) {
      toast({ kind: "err", title: "Couldn’t cancel this gift", description: errorMessage(error) });
    } finally {
      setCancelling(false);
      setAsking(false);
    }
  }

  if (asking)
    return (
      <span className="flex items-center gap-2">
        <Button variant="tertiary" size="sm" loading={cancelling} onClick={cancel}>Cancel gift</Button>
        <TextButton onClick={() => setAsking(false)}>Keep it</TextButton>
      </span>
    );
  return (
    <span className="flex items-center gap-2">
      <CopyGiftLink code={code} />
      <TextButton onClick={() => setAsking(true)}>Cancel</TextButton>
    </span>
  );
}
