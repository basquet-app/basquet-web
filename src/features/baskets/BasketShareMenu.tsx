"use client";

import { Button } from "@/components/ui/Button";
import { NO_HOVER_FILL } from "@/components/ui/button-styles";
import { cn } from "@/lib/cn";
import { MenuItem } from "@/components/menus/MenuItem";
import { MenuPanel } from "@/components/menus/MenuPanel";
import { useToast } from "@/components/toasts/useToast";
import { useGiftModal } from "@/features/gifts/gift-modal-context";
import { useDismissable } from "@/hooks/useDismissable";

type BasketShareMenuProps = {
  basketId: string;
  basketName: string;
  /** Quiet in the desktop hero; a round button in the phone app bar, next to Back. */
  variant?: "ghost" | "tertiary";
  className?: string;
};

// One quiet button for the hero: share the link, copy the basket to edit it, or gift it.
export function BasketShareMenu({ basketId, basketName, variant = "ghost", className }: BasketShareMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const toast = useToast();
  const gift = useGiftModal();

  function choose(title: string, description: string) {
    setOpen(false);
    toast({ kind: "ok", title, description });
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <Button variant={variant} icon="more" className={NO_HOVER_FILL} aria-label="Share, copy or gift basket" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      {open ? (
        <MenuPanel label="Share, copy or gift basket" className="top-14 right-0">
          <MenuItem icon="share" onSelect={() => choose("Link copied", "Share it anywhere. It unfurls as a card.")}>
            Share link
          </MenuItem>
          <MenuItem icon="copy" onSelect={() => choose(`Copied ${basketName}`, "Edit it in Build a basket.")}>
            Copy basket
          </MenuItem>
          <MenuItem
            icon="gift"
            onSelect={() => {
              setOpen(false);
              gift.open({ basketId });
            }}
          >
            Gift this basket
          </MenuItem>
        </MenuPanel>
      ) : null}
    </div>
  );
}
