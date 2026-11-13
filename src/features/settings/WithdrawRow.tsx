"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { WithdrawDialog } from "@/features/wallet/WithdrawDialog";
import { SettingsRow } from "./SettingsRow";

// The way out, next to the way in: opens Withdraw for the balance shown above it.
// In a menu the whole row is the control, with the same arrow as the rows around it; in settings it has a button, like Add funds.
export function WithdrawRow({ balance, menu = false }: { balance: number; menu?: boolean }) {
  const [open, setOpen] = useState(false);
  const show = () => setOpen(true);
  return (
    <>
      <SettingsRow
        icon="arrow-up"
        title="Withdraw"
        detail="Send USDC to a wallet or exchange on Base"
        onClick={menu ? show : undefined}
        end={
          menu ? (
            <Icon name="chevron-right" size={18} className="text-ink-3" />
          ) : (
            <Button variant="tertiary" size="sm" onClick={show}>
              Withdraw
            </Button>
          )
        }
      />
      <WithdrawDialog open={open} onClose={() => setOpen(false)} cash={balance} />
    </>
  );
}
