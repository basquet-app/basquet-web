"use client";

import { useContext } from "react";
import { CurrentUserContext } from "@/hooks/useCurrentUser";
import { creatorFeeBpsFor, creatorFeeOf } from "@/lib/creator-fee";
import type { Basket } from "@/types/basket";

type FeeBasket = Pick<Basket, "creatorFee" | "curator">;

// The maker's share of a buy of someone else's basket, which comes out of the amount; null on your own or with no fee.
export function useCreatorFee(basket: FeeBasket, amount: number, payerHandle?: string | null) {
  return creatorFeeOf(basket, useContext(CurrentUserContext)?.handle, amount, payerHandle);
}

// The rate to send with the buy, so the backend never charges more than this screen showed.
export function useCreatorFeeBps(basket: FeeBasket) {
  return creatorFeeBpsFor(basket, useContext(CurrentUserContext)?.handle);
}
