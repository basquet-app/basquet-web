"use client";

import { Button, type ButtonProps } from "@/components/ui/Button";
import { DepositFlow } from "./DepositFlow";

type DepositButtonProps = Omit<ButtonProps, "onClick"> & {
  /** A round + with no label, e.g. beside the balance on phone Home. */
  compact?: boolean;
};

export function DepositButton({ compact, ...props }: DepositButtonProps) {
  return (
    <DepositFlow>
      {(open) =>
        compact ? (
          <Button variant="secondary" icon="plus" aria-label="Deposit" onClick={open} {...props} />
        ) : (
          <Button variant="secondary" icon="arrow-down-left" onClick={open} {...props}>
            Deposit
          </Button>
        )
      }
    </DepositFlow>
  );
}
