"use client";

import { Button, type ButtonProps } from "@/components/ui/Button";
import type { Basket } from "@/types/basket";
import { useBuyModal, type BuyOptions } from "./buy-modal-context";

type BuyButtonProps = Omit<ButtonProps, "onClick"> & {
  basketId: string;
  /** Pass the basket when it may not be in the catalog list (your own or a copy). */
  basket?: Basket;
  amount?: BuyOptions["amount"];
};

// Opens the buy modal for this basket.
export function BuyButton({ basketId, basket, amount, ...rest }: BuyButtonProps) {
  const buy = useBuyModal();
  return <Button onClick={() => buy.open(basketId, { basket, amount })} {...rest} />;
}
