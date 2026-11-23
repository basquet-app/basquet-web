"use client";

import { useEffect, useState } from "react";
import { api } from "@/api/browser";
import type { PastWithdrawal } from "@/services/client/withdrawals";

// Your latest withdrawals, read after the page shows (or once `when` turns true) so nothing waits for them; empty until they
// arrive or if the read fails.
export function usePastWithdrawals(shown: number, when = true) {
  const [items, setItems] = useState<PastWithdrawal[]>([]);
  useEffect(() => {
    if (!when) return;
    let live = true;
    api<{ withdrawals: PastWithdrawal[] }>("/withdrawals")
      .then((r) => live && setItems(r.withdrawals.slice(0, shown)))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [shown, when]);
  return items;
}
