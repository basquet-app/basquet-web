"use client";

import { useContext } from "react";
import { CurrentUserContext } from "@/hooks/useCurrentUser";
import { creatorFeeBpsFor, creatorFeeOf, feePercent } from "@/lib/creator-fee";
import { formatUsd } from "@/lib/format";
import type { Basket } from "@/types/basket";

// Shown before a buy of someone else's basket: the maker's share, which comes out of the amount.
export function CreatorFeeLine({ basket, amount }: { basket: Pick<Basket, "creatorFee" | "curator">; amount: number }) {
  const fee = creatorFeeOf(basket, useContext(CurrentUserContext)?.handle, amount);
  if (!fee) return null;
  return (
    <p className="text-center text-small text-ink-3">
      Includes a {feePercent(fee.bps)} creator fee ({formatUsd(fee.amount)}) to @{fee.handle}
    </p>
  );
}

// The rate to send with the buy, so the backend never charges more than this screen showed.
export function useCreatorFeeBps(basket: Pick<Basket, "creatorFee" | "curator">) {
  return creatorFeeBpsFor(basket, useContext(CurrentUserContext)?.handle);
}
