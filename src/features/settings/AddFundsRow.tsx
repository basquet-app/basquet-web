"use client";

import { Button } from "@/components/ui/Button";
import { DepositFlow } from "@/components/wallet/DepositFlow";
import { SettingsRow } from "./SettingsRow";

// Opens Add funds (USDC on Base); nothing is saved here.
export function AddFundsRow() {
  return (
    <DepositFlow>
      {(open) => (
        <SettingsRow
          icon="wallet"
          title="Add funds"
          detail="Send USDC on Base from any wallet or exchange"
          end={
            <Button variant="tertiary" size="sm" onClick={open}>
              Add funds
            </Button>
          }
        />
      )}
    </DepositFlow>
  );
}
