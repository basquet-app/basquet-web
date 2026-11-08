"use client";

import { Button, type ButtonProps } from "@/components/ui/Button";
import { useBuyModal } from "./buy-modal-context";

type BuyButtonProps = Omit<ButtonProps, "onClick"> & {
  basketId: string;
};

// Opens the buy modal for this basket.
export function BuyButton({ basketId, ...rest }: BuyButtonProps) {
  const buy = useBuyModal();
  return <Button onClick={() => buy.open(basketId)} {...rest} />;
}
