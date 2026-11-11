"use client";

import { Button } from "@/components/ui/Button";
import { NO_HOVER_FILL } from "@/components/ui/button-styles";
import { cn } from "@/lib/cn";
import { MenuItem } from "@/components/menus/MenuItem";
import { MenuPanel } from "@/components/menus/MenuPanel";
import { useGiftModal } from "@/features/gifts/gift-modal-context";
import { useDismissable } from "@/hooks/useDismissable";
import { useBasketShare } from "./useBasketShare";

type BasketShareMenuProps = {
  basketId: string;
  basketName: string;
  stockCount: number;
  /** Quiet in the desktop hero; a round button in the phone app bar, next to Back. */
  variant?: "ghost" | "tertiary";
  className?: string;
};

// One quiet button for the hero: share the link, copy the basket to edit it, or gift it.
export function BasketShareMenu({ basketId, basketName, stockCount, variant = "ghost", className }: BasketShareMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const gift = useGiftModal();
  const share = useBasketShare({ basketId, basketName, stockCount });
  const choose = (action: () => void) => () => {
    setOpen(false);
    action();
  };

  return (
    <div ref={ref} className={cn("relative", className)}>
      <Button variant={variant} icon="more" className={NO_HOVER_FILL} aria-label="Share, copy or gift basket" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      {open ? (
        <MenuPanel label="Share, copy or gift basket" className="top-14 right-0">
          <MenuItem icon="share" onSelect={choose(share.shareLink)}>
            Share link
          </MenuItem>
          <MenuItem icon="x-logo" onSelect={choose(share.shareToX)}>
            Share to X
          </MenuItem>
          <MenuItem icon="copy" onSelect={choose(share.copy)}>
            {share.copying ? "Copying…" : "Copy basket"}
          </MenuItem>
          <MenuItem
            icon="gift"
            onSelect={choose(() => gift.open({ basketId }))}
          >
            Gift this basket
          </MenuItem>
        </MenuPanel>
      ) : null}
    </div>
  );
}
