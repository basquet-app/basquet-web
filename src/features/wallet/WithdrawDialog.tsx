"use client";

import { ExplorerLink } from "@/features/activity/ExplorerLink";
import { Dialog } from "@/components/dialogs/Dialog";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { Button } from "@/components/ui/Button";
import { formatUsd } from "@/lib/format";
import { shortAddress } from "@/lib/identity";
import { useWithdraw } from "./useWithdraw";
import { WithdrawForm } from "./WithdrawForm";

type WithdrawDialogProps = { open: boolean; onClose: () => void; cash: number };

// Send USDC out of your Basquet wallet to any Base address. A send can't be undone, so the address and amount are shown back
// for a second look before anything leaves.
export function WithdrawDialog({ open, onClose, cash }: WithdrawDialogProps) {
  const w = useWithdraw(cash);
  const close = () => {
    onClose();
    w.reset();
  };
  const amount = formatUsd(w.value);
  const details = [
    { label: "To", value: shortAddress(w.to.trim()) },
    { label: "Network", value: "Base" },
    { label: "Fee", value: "$0.00" },
  ];

  if (w.step === "signing") return null;
  if (w.step === "sent" || w.step === "pending")
    return (
      <StatusDialog
        open={open}
        onClose={close}
        kind={w.step === "sent" ? "ok" : "info"}
        icon={w.step === "sent" ? "check" : "arrow-up"}
        title={w.step === "sent" ? `${amount} sent` : `${amount} on its way`}
        description={w.step === "sent" ? "Your USDC has left your Basquet wallet." : "It’s taking longer than usual. We’ll notify you when it’s sent."}
        details={details}
        actions={<Button size="lg" onClick={close}>Done</Button>}
      >
        {w.step === "sent" && w.result?.txHash ? <ExplorerLink hash={w.result.txHash} size="sm" /> : null}
      </StatusDialog>
    );
  if (w.step === "failed")
    return (
      <StatusDialog
        open={open}
        onClose={close}
        kind="err"
        icon="alert"
        title="Withdrawal didn’t go through"
        description={w.error ?? "Nothing was sent. Your money is still in your balance."}
        actions={<Button size="lg" onClick={() => w.setStep("form")}>Try again</Button>}
      />
    );
  if (w.step === "confirm" || w.step === "sending")
    return (
      <StatusDialog
        open={open}
        onClose={close}
        kind="info"
        icon="arrow-up"
        title={`Send ${amount}?`}
        description="Check the address. USDC sent to the wrong address, or to one that isn’t on Base, can’t be recovered."
        details={details.slice(1)}
        dismissible={w.step !== "sending"}
        actions={
          <>
            <Button size="lg" variant="tertiary" disabled={w.step === "sending"} onClick={() => w.setStep("form")}>Back</Button>
            <Button size="lg" loading={w.step === "sending"} onClick={w.send}>Send {amount}</Button>
          </>
        }
      >
        {/* The whole address, wrapped, so every character can be checked against the destination. */}
        <p className="w-full rounded-md bg-glass-2 px-4 py-3 text-left text-small font-medium break-all">{w.to.trim()}</p>
      </StatusDialog>
    );
  return (
    <Dialog open={open} onClose={close} label="Withdraw">
      <WithdrawForm w={w} cash={cash} open={open} />
    </Dialog>
  );
}
