"use client";

import { AmountInput } from "@/components/forms/AmountInput";
import { Button } from "@/components/ui/Button";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { AddressField } from "./AddressField";
import { RecentAddresses } from "./RecentAddresses";
import { MIN_WITHDRAWAL, type WithdrawState } from "./useWithdraw";

const QUICK = [10, 25, 100];

// Laid out like Deposit: the amount big in the middle with quick picks, then where it goes (pasted, or a recent address), then one button.
export function WithdrawForm({ w, cash, open }: { w: WithdrawState; cash: number; open: boolean }) {
  return (
    <>
      <h2 className="text-status">Withdraw</h2>
      <AmountInput
        value={w.amount}
        onChange={w.setAmount}
        quick={QUICK.filter((q) => q < cash)}
        max={w.max >= MIN_WITHDRAWAL ? w.max : undefined}
        balance={w.max}
        min={MIN_WITHDRAWAL}
        side="Withdraw"
        neutral
        note={`${formatUsd(cash)} available · No network fees`}
        className="w-full px-0 pt-2 pb-1"
      />
      <AddressField value={w.to} onChange={w.setTo} error={w.addressError} />
      <RecentAddresses open={open} onPick={w.setTo} />
      <Button size="lg" block disabled={!w.ready} onClick={() => w.setStep("confirm")} className="mt-2">
        {w.ready ? `Review ${formatUsdShort(w.value)}` : "Review"}
      </Button>
    </>
  );
}
