"use client";

import { Button, type ButtonProps } from "@/components/ui/Button";
import { DepositFlow } from "./DepositFlow";

export function DepositButton(props: Omit<ButtonProps, "onClick">) {
  return (
    <DepositFlow>
      {(open) => (
        <Button variant="secondary" icon="arrow-down-left" onClick={open} {...props}>
          Add funds
        </Button>
      )}
    </DepositFlow>
  );
}
