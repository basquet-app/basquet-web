"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { AmountInput } from "@/components/forms/AmountInput";
import { useFlow } from "@/hooks/useFlow";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { useSignedIn } from "@/hooks/useSignedIn";
import { track } from "@/lib/observability/analytics";
import { addFunds } from "@/services/client/funding";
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
  const [error, setError] = useState<string>();
  const value = parseFloat(amount) || 0;
  const signedIn = useSignedIn();
  const router = useRouter();
  const pathname = usePathname();
  const toast = useToast();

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
      setError(errorMessage(e, "We couldn’t start the payment."));
      flow.setStep("failed");
    }
  }

  const start = () => (signedIn ? flow.setStep("amount") : router.push(`/sign-in?next=${encodeURIComponent(pathname)}`));

  return (
    <>
      {children(start)}
      <Dialog open={flow.is("amount") || flow.is("paying")} onClose={flow.reset} label="Add funds" dismissible={!flow.is("paying")}>
        <h2 className="text-status">Add funds</h2>
        <AmountInput
          value={amount}
          onChange={setAmount}
          quick={[25, 100, 250, 500]}
          min={MIN_DEPOSIT}
          note="Arrives as USDC on Base, usually within a few minutes."
          className="w-full px-0 pt-2 pb-1"
        />
        <p className="text-center text-small text-ink-2">Pay by card or Apple Pay on Coinbase’s secure page.</p>
        <Button
          size="lg"
          block
          loading={flow.is("paying")}
          disabled={value < MIN_DEPOSIT}
          onClick={pay}
          className="mt-2"
        >
          Add {formatUsdShort(value)}
        </Button>
      </Dialog>
      <PaymentFailedDialog open={flow.is("failed")} onClose={flow.reset} onRetry={() => flow.setStep("amount")} amount={value} reason={error} />
      <StatusDialog
        open={flow.is("done")}
        onClose={flow.reset}
        kind="ok"
        icon="check"
        title={`${formatUsd(value)} in test funds added`}
        description="This is test money for trying Basquet. It isn’t real."
        details={[{ label: "Paid with", value: "Test funds" }, { label: "Fee", value: "$0.00" }]}
        actions={<Button size="lg" onClick={flow.reset}>Done</Button>}
      />
    </>
  );
}
