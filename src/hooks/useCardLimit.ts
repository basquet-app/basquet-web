"use client";

import { useEffect, useState } from "react";
import { cardLimit } from "@/services/client/funding";

// The card limit, read when Add funds opens; null until it's known (or if the read fails, when the backend still checks).
export function useCardLimit(open: boolean, onKnown?: (maxUsd: number) => void) {
  const [maxUsd, setMaxUsd] = useState<number | null>(null);
  useEffect(() => {
    if (!open) return;
    cardLimit()
      .then((limit) => {
        setMaxUsd(limit.maxUsd);
        onKnown?.(limit.maxUsd);
      })
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read once per opening, not when the callback changes
  }, [open]);
  return maxUsd;
}
