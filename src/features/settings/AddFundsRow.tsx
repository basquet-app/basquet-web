"use client";

import { Button } from "@/components/ui/Button";
import { DepositFlow } from "@/components/wallet/DepositFlow";
import { SettingsRow } from "./SettingsRow";

// Card and Apple Pay go through Coinbase's on-ramp; nothing is saved here, so this just opens Add funds.
export function AddFundsRow() {
  return (
    <DepositFlow>
      {(open) => (
        <SettingsRow
          icon="card"
          title="Add funds"
          detail="Card or Apple Pay, through Coinbase"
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
