"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { useDismissable } from "@/hooks/useDismissable";
import { cn } from "@/lib/cn";
import { MenuPanel } from "./MenuPanel";

type OptionsMenuProps = {
  label: string;
  className?: string;
  /** The menu's items; call close after picking one. */
  children: (close: () => void) => ReactNode;
};

// A quiet ⋯ button that opens a small menu under it, for a post's or profile's extra actions.
export function OptionsMenu({ label, className, children }: OptionsMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("relative flex-none", className)}>
      <Button variant="tertiary" size="sm" icon="more" aria-label={label} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      {open ? (
        <MenuPanel label={label} className="top-full right-0 mt-2 w-max">
          {children(() => setOpen(false))}
        </MenuPanel>
      ) : null}
    </div>
  );
}
