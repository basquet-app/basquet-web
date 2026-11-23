"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { useToast } from "@/components/toasts/useToast";
import { useAuth } from "@/hooks/useAuth";
import { atHandle, shortAddress } from "@/lib/identity";
import { ROW_BUTTON } from "./row-button";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

type AccountLinksProps = {
  xHandle: string | null;
  wallet: string | null;
};

// Connected X account and the Base wallet tied to the profile.
export function AccountLinks({ xHandle, wallet }: AccountLinksProps) {
  const toast = useToast();
  const { linkX, unlinkX } = useAuth();
  const [busy, setBusy] = useState(false);

  async function disconnectX() {
    setBusy(true);
    try {
      await unlinkX();
      toast({ kind: "ok", title: "X disconnected" });
    } catch {
      toast({ kind: "err", title: "Couldn’t disconnect X", description: "Try again in a moment." });
    } finally {
      setBusy(false);
    }
  }

  function copyWallet() {
    if (!wallet) return;
    navigator.clipboard?.writeText(wallet).catch(() => undefined);
    toast({ kind: "ok", title: "Wallet address copied" });
  }

  return (
    <SettingsSection title="Connected" description="Your X account and the wallet that holds your stocks.">
      <ul className="flex flex-col">
        <SettingsRow
          icon="x-logo"
          title="X"
          detail={xHandle ? atHandle(xHandle) : "Show your X username and photo on Basquet"}
          end={
            xHandle ? (
              <span className="flex items-center gap-2">
                <Tag tone="up">Connected</Tag>
                <Button variant="tertiary" size="sm" disabled={busy} onClick={disconnectX} className={ROW_BUTTON}>
                  Disconnect
                </Button>
              </span>
            ) : (
              <Button variant="tertiary" size="sm" onClick={linkX} className={ROW_BUTTON}>
                Connect
              </Button>
            )
          }
        />
        <SettingsRow
          icon="wallet"
          title="Base wallet"
          detail={wallet ? shortAddress(wallet) : "Setting up…"}
          end={
            wallet ? (
              <Button variant="tertiary" size="sm" icon="copy" onClick={copyWallet} className={ROW_BUTTON}>
                Copy
              </Button>
            ) : null
          }
        />
      </ul>
    </SettingsSection>
  );
}
