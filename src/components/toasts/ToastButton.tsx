"use client";

import { Button, type ButtonProps } from "@/components/ui/Button";
import { useToast, type ToastInput } from "@/components/toasts/useToast";

type ToastButtonProps = Omit<ButtonProps, "onClick"> & {
  toast: ToastInput;
};

export function ToastButton({ toast, ...rest }: ToastButtonProps) {
  const push = useToast();
  return <Button onClick={() => push(toast)} {...rest} />;
}
