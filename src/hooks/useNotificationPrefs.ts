"use client";

import { useState } from "react";
import { useToast } from "@/components/toasts/useToast";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { saveProfile } from "@/services/client/account";

// The price-move switch is your backend alerts setting; the others only live on this screen for now.
const ALERTS_KEY = "moves";

export function useNotificationPrefs(alerts: boolean) {
  const [values, setValues] = useState(() => Object.fromEntries(NOTIFICATION_PREFS.map((p) => [p.key, p.key === ALERTS_KEY ? alerts : p.on])));
  const toast = useToast();

  function set(key: string, on: boolean) {
    const before = values;
    setValues({ ...values, [key]: on });
    if (key !== ALERTS_KEY) return;
    saveProfile({ alerts: on }).catch(() => {
      setValues(before);
      toast({ kind: "err", title: "Couldn’t change price alerts", description: "Try again in a moment." });
    });
  }

  return { values, set };
}
