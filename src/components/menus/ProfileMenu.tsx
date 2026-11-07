"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { MenuItem } from "@/components/menus/MenuItem";
import { MenuPanel } from "@/components/menus/MenuPanel";
import { MenuSeparator } from "@/components/menus/MenuSeparator";
import { SUPPORT_EMAIL } from "@/constants/copy";
import { useDismissable } from "@/hooks/useDismissable";
import { useToast } from "@/components/toasts/useToast";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";

type ProfileMenuProps = {
  me: Person;
};

export function ProfileMenu({ me }: ProfileMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const toast = useToast();
  const close = () => setOpen(false);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-2.5 rounded-full p-2 text-left transition-colors hover:bg-glass-2 focus-ring"
      >
        <Avatar name={me.name} size="md" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-control font-semibold">{me.name}</span>
          <span className="block text-small text-ink-2">{atHandle(me.handle)}</span>
        </span>
        <Icon name="more" size={18} className="text-ink-3" />
      </button>
      {open ? (
        <MenuPanel label="Account" className="right-0 bottom-15 left-0">
          <MenuItem icon="sliders" href="/settings" onSelect={close}>Settings</MenuItem>
          <MenuItem icon="bell" href="/notifications" onSelect={close}>Notifications</MenuItem>
          <MenuItem icon="copy" onSelect={() => { close(); toast({ kind: "ok", title: "Profile link copied" }); }}>Copy profile link</MenuItem>
          <MenuItem icon="help" href={`mailto:${SUPPORT_EMAIL}`} onSelect={close}>Help and support</MenuItem>
          <MenuSeparator />
          <MenuItem icon="log-out" tone="danger" href="/sign-in" onSelect={close}>Sign out</MenuItem>
        </MenuPanel>
      ) : null}
    </div>
  );
}
