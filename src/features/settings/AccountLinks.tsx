"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { useToast } from "@/components/toasts/useToast";
import { useAuth } from "@/hooks/useAuth";
import { atHandle, shortAddress } from "@/lib/identity";
import { WithdrawDialog } from "@/features/wallet/WithdrawDialog";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

type AccountLinksProps = {
  xHandle: string | null;
  wallet: string | null;
  cash: number;
};

// Same height as the Connected tag, so the rows line up.
const ROW_BUTTON = "h-6.5 gap-1 px-2.5 text-caption";

// Connected X account and the Base wallet tied to the profile.
export function AccountLinks({ xHandle, wallet, cash }: AccountLinksProps) {
  const toast = useToast();
  const [withdrawing, setWithdrawing] = useState(false);
  const { linkX } = useAuth();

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
          detail={xHandle ? atHandle(xHandle) : "Show your X handle and photo on Basquet"}
          end={xHandle ? <Tag tone="up">Connected</Tag> : <Button variant="tertiary" size="sm" onClick={linkX} className={ROW_BUTTON}>Connect</Button>}
        />
        <SettingsRow
          icon="wallet"
          title="Base wallet"
          detail={wallet ? shortAddress(wallet) : "Being created"}
          end={
            wallet ? (
              <span className="flex items-center gap-2">
                <Button variant="tertiary" size="sm" icon="arrow-up" onClick={() => setWithdrawing(true)} className={ROW_BUTTON}>
                  Withdraw
                </Button>
                <Button variant="tertiary" size="sm" icon="copy" onClick={copyWallet} className={ROW_BUTTON}>
                  Copy
                </Button>
              </span>
            ) : null
          }
        />
      </ul>
      <WithdrawDialog open={withdrawing} onClose={() => setWithdrawing(false)} cash={cash} />
    </SettingsSection>
  );
}
