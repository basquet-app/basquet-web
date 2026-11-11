"use client";

import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { xIntentUrl } from "@/lib/share";

type ShareToXButtonProps = Omit<ButtonProps, "onClick" | "children"> & { text: string; path: string };

// Opens X's composer in a new tab with the text and this page's link.
export function ShareToXButton({ text, path, ...button }: ShareToXButtonProps) {
  function share() {
    window.open(xIntentUrl(text, `${window.location.origin}${path}`), "_blank", "noopener,noreferrer");
  }
  return (
    <Button variant="secondary" leading={<BrandIcon name="x" size={16} />} onClick={share} {...button}>
      Share to X
    </Button>
  );
}
