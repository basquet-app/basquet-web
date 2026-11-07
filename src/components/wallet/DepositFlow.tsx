"use client";

import { useState, type ReactNode } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { PAYMENT_METHODS, type PaymentMethodId } from "@/constants/payment-methods";
import { useFlow } from "@/hooks/useFlow";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { requestDeposit } from "@/services/payments";
import { Dialog } from "@/components/dialogs/Dialog";
import { PaymentFailedDialog } from "./PaymentFailedDialog";
import { StatusDialog } from "@/components/dialogs/StatusDialog";

type Step = "idle" | "amount" | "paying" | "done" | "failed";

const MIN_DEPOSIT = 5;

type DepositFlowProps = {
  children: (open: () => void) => ReactNode;
};

export function DepositFlow({ children }: DepositFlowProps) {
  const flow = useFlow<Step>("idle");
  const [amount, setAmount] = useState("100");
  const [methodId, setMethodId] = useState<PaymentMethodId>("apple-pay");
  const method = PAYMENT_METHODS.find((m) => m.id === methodId) ?? PAYMENT_METHODS[0];
  const value = parseFloat(amount) || 0;

  async function pay() {
    flow.setStep("paying");
    const { ok } = await requestDeposit(value);
    flow.setStep(ok ? "done" : "failed");
  }

  return (
    <>
      {children(() => flow.setStep("amount"))}
      <Dialog open={flow.is("amount") || flow.is("paying")} onClose={flow.reset} label="Add funds" dismissible={!flow.is("paying")}>
        <h2 className="text-status">Add funds</h2>
        <AmountInput
          value={amount}
          onChange={setAmount}
          quick={[25, 100, 250, 500]}
          min={MIN_DEPOSIT}
          note="Arrives instantly as USDC on Base."
          className="w-full px-0 pt-2 pb-1"
        />
        <PaymentMethodList value={methodId} onChange={setMethodId} />
        <Button
          size="lg"
          block
          leading={methodId === "apple-pay" ? <BrandIcon name="apple" /> : undefined}
          loading={flow.is("paying")}
          disabled={value < MIN_DEPOSIT}
          onClick={pay}
          className="mt-2"
        >
          Add {formatUsdShort(value)} {method.cta}
        </Button>
      </Dialog>
      <PaymentFailedDialog open={flow.is("failed")} onClose={flow.reset} onRetry={() => flow.setStep("amount")} amount={value} method={method.title} />
      <StatusDialog
        open={flow.is("done")}
        onClose={flow.reset}
        kind="ok"
        icon="check"
        title={`${formatUsd(value)} added`}
        description="It’s ready to buy any basket."
        details={[{ label: "Paid with", value: method.title }, { label: "Fee", value: "$0.00" }]}
        actions={<Button size="lg" onClick={flow.reset}>Done</Button>}
      />
    </>
  );
}
