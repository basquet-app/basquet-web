"use client";

import { Button, type ButtonProps } from "@/components/ui/Button";
import { useGiftModal } from "./gift-modal-context";

type GiftButtonProps = Omit<ButtonProps, "onClick"> & {
  basketId?: string;
  to?: string;
  message?: string;
};

// Opens the send-a-gift modal, with this basket picked when one is given.
export function GiftButton({ basketId, to, message, icon = "gift", ...rest }: GiftButtonProps) {
  const gift = useGiftModal();
  return <Button icon={icon} onClick={() => gift.open({ basketId, to, message })} {...rest} />;
}
