"use client";

import { useState } from "react";
import { useToast } from "@/components/toasts/useToast";
import { ALL_PUSH, NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { saveProfile } from "@/services/client/account";

export type NotificationSettingsOf = { alerts: boolean; notifications: Record<string, boolean> };

// Every switch saves to your account: price moves to the alerts setting, the rest as notification kinds, like the app.
// A failed save puts the switch back.
export function useNotificationPrefs({ alerts, notifications }: NotificationSettingsOf) {
  const [values, setValues] = useState<Record<string, boolean>>(() => ({
    ...Object.fromEntries(NOTIFICATION_PREFS.map((p) => [p.key, p.key === "alerts" ? alerts : notifications[p.key] !== false])),
    [ALL_PUSH.key]: notifications[ALL_PUSH.key] !== false,
  }));
  const toast = useToast();

  function set(key: string, on: boolean) {
    const before = values;
    setValues({ ...values, [key]: on });
    saveProfile(key === "alerts" ? { alerts: on } : { notifications: { [key]: on } }).catch(() => {
      setValues(before);
      toast({ kind: "err", title: "Couldn’t save that", description: "Try again in a moment." });
    });
  }

  return { values, set };
}
