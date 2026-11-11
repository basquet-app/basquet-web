"use client";

import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/toasts/useToast";
import { giftLink } from "@/services/client/gifts";

// Anyone with the link can claim, so a waiting gift can be passed on again.
export function CopyGiftLink({ code }: { code: string }) {
  const toast = useToast();
  function copy() {
    navigator.clipboard?.writeText(giftLink(code)).catch(() => undefined);
    toast({ kind: "ok", title: "Gift link copied", description: "Send it to them anywhere." });
  }
  return (
    <Button variant="tertiary" size="sm" onClick={copy}>
      Copy link
    </Button>
  );
}
