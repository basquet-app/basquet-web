"use client";

import { Dialog } from "@/components/dialogs/Dialog";
import { Button } from "@/components/ui/Button";
import { formatUsd } from "@/lib/format";
import { ProgressSteps, type ProgressStep } from "./progress/ProgressSteps";
import { useSettleSteps } from "./progress/useSettleSteps";

type ProcessingDialogProps = {
  open: boolean;
  onClose: () => void;
  basketName: string;
  amount: number;
  stockCount: number;
  side?: "Buy" | "Sell";
  /** The order came back filled: tick the remaining steps before the receipt. */
  settled?: boolean;
};

const stocks = (n: number) => `${n} ${n === 1 ? "stock" : "stocks"}`;

function stepsFor(side: "Buy" | "Sell", amount: number, stockCount: number): ProgressStep[] {
  const buy = side === "Buy";
  return [
    { title: "Order sent", detail: buy ? `${formatUsd(amount)} from your cash` : `${formatUsd(amount)} of your holding` },
    { title: `${buy ? "Buying" : "Selling"} ${stocks(stockCount)}`, detail: "Swapping on Base, gas-free" },
    { title: "Settled on Base", detail: "Recorded on chain" },
    { title: buy ? "In your portfolio" : "Cash in your balance", detail: buy ? "Ready to view or sell any time" : "Ready to spend or withdraw" },
  ];
}

// An order in flight: what's moving, then each step ticking off as it really happens.
export function ProcessingDialog({ open, onClose, basketName, amount, stockCount, side = "Buy", settled = false }: ProcessingDialogProps) {
  const steps = stepsFor(side, amount, stockCount);
  const active = useSettleSteps(open, settled, steps.length);
  return (
    <Dialog open={open} onClose={onClose} label={`${side === "Sell" ? "Selling" : "Buying"} ${basketName}`} footer={<Button size="lg" variant="tertiary" block onClick={onClose}>Close</Button>}>
      <div className="relative flex flex-col gap-2 text-left">
        <h2 className="text-title">{settled ? "Almost done" : "Transaction in progress"}</h2>
        <p className="text-control text-ink-2">
          {side === "Sell" ? "Selling" : "Buying"} {formatUsd(amount)} of {basketName}
        </p>
        <div className="mt-6">
          <ProgressSteps steps={steps} active={active} />
        </div>
        <p role="status" className="mt-5 text-small text-ink-3">Waiting for confirmation. You can follow this order in Activity.</p>
      </div>
    </Dialog>
  );
}
