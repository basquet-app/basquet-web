"use client";

import { Button } from "@/components/ui/Button";
import { DepositFlow } from "@/components/wallet/DepositFlow";
import { SettingsRow } from "./SettingsRow";

// Opens Deposit (by card, or USDC on Base); nothing is saved here.
export function AddFundsRow() {
  return (
    <DepositFlow>
      {(open) => (
        <SettingsRow
          icon="wallet"
          title="Deposit"
          detail="Pay by card, or send USDC on Base from any wallet or exchange"
          end={
            <Button variant="tertiary" size="sm" onClick={open}>
              Deposit
            </Button>
          }
        />
      )}
    </DepositFlow>
  );
}
