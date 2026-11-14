"use client";

import { useEffect, useState } from "react";
import { GIFT_AMOUNTS } from "@/constants/gifts";
import { cashBalance } from "@/services/client/account";

// The gift form's cash: read when it opens, and the starting amount drops to the largest pick you can afford.
export function useGiftBalance(onKnown: (amount: number) => void) {
  const [balance, setBalance] = useState<number | null>(null);
  useEffect(() => {
    cashBalance()
      .then((cash) => {
        setBalance(cash);
        const fits = GIFT_AMOUNTS.filter((v) => v <= cash);
        if (fits.length) onKnown(Math.min(25, fits[fits.length - 1]));
      })
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read once when the form opens
  }, []);
  return balance;
}
