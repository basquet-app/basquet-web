"use client";

import { useState } from "react";
import { useToast } from "@/components/toasts/useToast";
import { saveProfile } from "@/services/client/account";

// The price-move switch, saved to your profile; it flips back if the save fails.
export function usePriceAlerts(initial: boolean) {
  const [on, setOn] = useState(initial);
  const toast = useToast();

  function set(next: boolean) {
    setOn(next);
    saveProfile({ alerts: next }).catch(() => {
      setOn(!next);
      toast({ kind: "err", title: "Couldn’t change price alerts", description: "Try again in a moment." });
    });
  }

  return { on, set };
}
