"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { WithdrawDialog } from "@/features/wallet/WithdrawDialog";
import { SettingsRow } from "./SettingsRow";

// The way out, next to the way in: opens Withdraw for the balance shown above it.
export function WithdrawRow({ balance }: { balance: number }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <SettingsRow
        icon="arrow-up"
        title="Withdraw"
        detail="Send USDC to a wallet or exchange on Base"
        end={
          <Button variant="tertiary" size="sm" onClick={() => setOpen(true)}>
            Withdraw
          </Button>
        }
      />
      <WithdrawDialog open={open} onClose={() => setOpen(false)} cash={balance} />
    </>
  );
}
