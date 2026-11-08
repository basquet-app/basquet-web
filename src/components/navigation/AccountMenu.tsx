"use client";

import { Avatar } from "@/components/ui/Avatar";
import { MenuItem } from "@/components/menus/MenuItem";
import { MenuPanel } from "@/components/menus/MenuPanel";
import { useDismissable } from "@/hooks/useDismissable";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";

// Phone app bar avatar: the way to the pages that aren't tabs (desktop has them in the sidebar).
export function AccountMenu({ me }: { me: Person }) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const close = () => setOpen(false);
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label="Account menu" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} className="block rounded-full focus-ring">
        <Avatar name={me.name} />
      </button>
      {open ? (
        <MenuPanel label="Account menu" className="top-14 right-0 min-w-60">
          <div className="flex items-center gap-3 px-4 pt-2.5 pb-3">
            <Avatar name={me.name} />
            <div className="min-w-0">
              <div className="truncate font-semibold">{me.name}</div>
              <div className="truncate text-small text-ink-2">{atHandle(me.handle)}</div>
            </div>
          </div>
          <MenuItem icon="trophy" href="/leaderboard" onSelect={close}>
            Leaderboard
          </MenuItem>
          <MenuItem icon="gift" href="/gifts" onSelect={close}>
            Gifts
          </MenuItem>
          <MenuItem icon="sliders" href="/settings" onSelect={close}>
            Settings
          </MenuItem>
        </MenuPanel>
      ) : null}
    </div>
  );
}
