"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useRouter } from "next/navigation";
import { useContext, useState, type ReactNode } from "react";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { PAYMENT_METHODS, type PaymentMethodId } from "@/constants/payment-methods";
import { useFlow } from "@/hooks/useFlow";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { SessionContext, useSignedIn } from "@/hooks/useSignedIn";
import { useCardLimit } from "@/hooks/useCardLimit";
import { depositPicks, startingAmount } from "@/lib/deposit-amounts";
import { track } from "@/lib/observability/analytics";
import { addFunds } from "@/services/client/funding";
import { Dialog } from "@/components/dialogs/Dialog";
import { PaymentFailedDialog } from "./PaymentFailedDialog";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { UsdcAddress } from "./UsdcAddress";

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
  const [error, setError] = useState<string>();
  const value = parseFloat(amount) || 0;
  const signedIn = useSignedIn();
  const router = useRouter();
  const signIn = useSignInPrompt();
  const toast = useToast();
  const { wallet } = useContext(SessionContext);
  const maxUsd = useCardLimit(flow.is("amount"), (max) => setAmount(startingAmount(max)));
  const overLimit = maxUsd !== null && value > maxUsd;

  async function pay() {
    flow.setStep("paying");
    // Opened now, on the click: a tab opened after waiting for the backend is blocked by Safari and most popup blockers.
    const tab = window.open("", "_blank");
    try {
      track("deposit_started", { amount: value });
      const funding = await addFunds(value);
      if (funding.kind === "onramp") {
        // Cut the new tab's link back to this page before sending it to Coinbase; if it was blocked anyway, go there in this tab.
        if (tab) {
          tab.opener = null;
          tab.location.href = funding.url;
        } else window.location.assign(funding.url);
        flow.reset();
        return toast({ kind: "ok", title: "Finish in Coinbase", description: "Your USDC shows in your balance within a few minutes, and we’ll notify you when it does." });
      }
      tab?.close();
      track("deposit_completed", { amount: value, test: true });
      flow.setStep("done");
      router.refresh();
    } catch (e) {
      tab?.close();
      track("deposit_failed", { amount: value });
      setError(errorMessage(e, "The payment didn’t go through."));
      flow.setStep("failed");
    }
  }

  const start = () => (signedIn ? flow.setStep("amount") : signIn());

  return (
    <>
      {children(start)}
      <Dialog open={flow.is("amount") || flow.is("paying")} onClose={flow.reset} label="Add funds" dismissible={!flow.is("paying")}>
        <h2 className="text-status">Add funds</h2>
        <AmountInput
          value={amount}
          onChange={setAmount}
          quick={depositPicks(maxUsd)}
          min={MIN_DEPOSIT}
          note={overLimit ? `Card purchases are up to ${formatUsdShort(maxUsd)} each for now. For more, pay in USDC.` : "Arrives as USDC on Base, usually within a few minutes."}
          className="w-full px-0 pt-2 pb-1"
        />
        <PaymentMethodList value={methodId} onChange={setMethodId} />
        {methodId === "usdc" ? (
          <UsdcAddress wallet={wallet ?? null} />
        ) : (
          <Button
            size="lg"
            block
            leading={methodId === "apple-pay" ? <BrandIcon name="apple" /> : undefined}
            loading={flow.is("paying")}
            disabled={value < MIN_DEPOSIT || overLimit}
            onClick={pay}
            className="mt-2"
          >
            Add {formatUsdShort(value)} {method.cta}
          </Button>
        )}
      </Dialog>
      <PaymentFailedDialog open={flow.is("failed")} onClose={flow.reset} onRetry={() => flow.setStep("amount")} amount={value} method={method.title} reason={error} />
      <StatusDialog
        open={flow.is("done")}
        onClose={flow.reset}
        kind="ok"
        icon="check"
        title={`${formatUsd(value)} added`}
        description="It’s ready to buy any basket."
        details={[{ label: "Paid with", value: "Test funds" }, { label: "Fee", value: "$0.00" }]}
        actions={<Button size="lg" onClick={flow.reset}>Done</Button>}
      />
    </>
  );
}
