"use client";

import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { useToast } from "@/components/toasts/useToast";
import { atHandle, shortAddress } from "@/lib/identity";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

type AccountLinksProps = {
  handle: string;
  wallet: string;
};

// Connected X account and the Base wallet tied to the profile.
export function AccountLinks({ handle, wallet }: AccountLinksProps) {
  const toast = useToast();

  function copyWallet() {
    navigator.clipboard?.writeText(wallet).catch(() => undefined);
    toast({ kind: "ok", title: "Wallet address copied" });
  }

  return (
    <SettingsSection title="Connected" description="Your X account and the wallet that holds your stocks.">
      <ul className="flex flex-col">
        <SettingsRow icon="x-logo" title="X" detail={atHandle(handle)} end={<Tag tone="up">Connected</Tag>} />
        <SettingsRow
          icon="wallet"
          title="Base wallet"
          detail={shortAddress(wallet)}
          end={
            // Same height as the Connected tag above, so the two rows line up.
            <Button variant="tertiary" size="sm" icon="copy" onClick={copyWallet} className="h-6.5 gap-1 px-2.5 text-caption">
              Copy
            </Button>
          }
        />
      </ul>
    </SettingsSection>
  );
}
