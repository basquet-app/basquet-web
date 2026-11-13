"use client";

import { useState } from "react";
import { api } from "@/api/browser";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { MenuItem } from "@/components/menus/MenuItem";
import { MenuPanel } from "@/components/menus/MenuPanel";
import { MenuSeparator } from "@/components/menus/MenuSeparator";
import { SUPPORT_EMAIL } from "@/constants/copy";
import { SITE_URL } from "@/constants/env";
import { useAuth } from "@/hooks/useAuth";
import { useDismissable } from "@/hooks/useDismissable";
import { useToast } from "@/components/toasts/useToast";
import { WithdrawDialog } from "@/features/wallet/WithdrawDialog";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";

type ProfileMenuProps = {
  me: Person;
};

export function ProfileMenu({ me }: ProfileMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const toast = useToast();
  const { logout } = useAuth();
  const [cash, setCash] = useState<number | null>(null);
  const close = () => setOpen(false);

  // The menu only knows who you are, so the balance to withdraw from is read when you ask.
  function withdraw() {
    close();
    api<{ user: { cash: string } }>("/me")
      .then(({ user }) => setCash(Number(user.cash)))
      .catch(() => toast({ kind: "err", title: "Couldn’t open Withdraw. Try again." }));
  }

  function copyProfile() {
    close();
    navigator.clipboard?.writeText(`${SITE_URL}/people/${me.handle}`).catch(() => undefined);
    toast({ kind: "ok", title: "Profile link copied" });
  }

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
        <Avatar name={me.name} src={me.avatar} size="md" />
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
          <MenuItem icon="arrow-up" onSelect={withdraw}>Withdraw</MenuItem>
          <MenuItem icon="copy" onSelect={copyProfile}>Copy profile link</MenuItem>
          <MenuItem icon="help" href={`mailto:${SUPPORT_EMAIL}`} onSelect={close}>Help and support</MenuItem>
          <MenuSeparator />
          <MenuItem icon="log-out" tone="danger" onSelect={() => { close(); logout(); }}>Sign out</MenuItem>
        </MenuPanel>
      ) : null}
      <WithdrawDialog open={cash !== null} onClose={() => setCash(null)} cash={cash ?? 0} />
    </div>
  );
}
