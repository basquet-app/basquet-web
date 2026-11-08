"use client";

import { Button } from "@/components/ui/Button";
import { NO_HOVER_FILL } from "@/components/ui/button-styles";
import { MenuItem } from "@/components/menus/MenuItem";
import { MenuPanel } from "@/components/menus/MenuPanel";
import { MenuSeparator } from "@/components/menus/MenuSeparator";
import { useDismissable } from "@/hooks/useDismissable";
import { useToast } from "@/components/toasts/useToast";

type PostMenuProps = {
  handle: string;
};

export function PostMenu({ handle }: PostMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const toast = useToast();

  function choose(title: string) {
    setOpen(false);
    toast({ kind: "ok", title });
  }

  return (
    <div ref={ref} className="relative">
      <Button variant="ghost" size="sm" icon="more" className={NO_HOVER_FILL} aria-label="Post options" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      {open ? (
        <MenuPanel label="Post options" className="top-11 right-0">
          <MenuItem onSelect={() => choose("Thanks. We’ll review this post.")}>Report post</MenuItem>
          <MenuSeparator />
          <MenuItem tone="danger" onSelect={() => choose(`Blocked ${handle}`)}>
            Block {handle}
          </MenuItem>
        </MenuPanel>
      ) : null}
    </div>
  );
}
