"use client";

import { Button } from "@/components/ui/Button";
import { MenuItem } from "@/components/menus/MenuItem";
import { MenuPanel } from "@/components/menus/MenuPanel";
import { useToast } from "@/components/toasts/useToast";
import { useDismissable } from "@/hooks/useDismissable";

type BasketShareMenuProps = {
  basketName: string;
};

// One quiet button for the hero: share the link, or copy the basket to edit it.
export function BasketShareMenu({ basketName }: BasketShareMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const toast = useToast();

  function choose(title: string, description: string) {
    setOpen(false);
    toast({ kind: "ok", title, description });
  }

  return (
    <div ref={ref} className="relative max-lg:hidden">
      <Button variant="tertiary" icon="share" aria-label="Share or copy basket" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      {open ? (
        <MenuPanel label="Share or copy basket" className="top-14 right-0">
          <MenuItem icon="share" onSelect={() => choose("Link copied", "Share it anywhere. It unfurls as a card.")}>
            Share link
          </MenuItem>
          <MenuItem icon="copy" onSelect={() => choose(`Copied ${basketName}`, "Edit it in Build a basket.")}>
            Copy basket
          </MenuItem>
        </MenuPanel>
      ) : null}
    </div>
  );
}
