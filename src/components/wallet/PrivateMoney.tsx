"use client";

import { Money } from "@/components/ui/Money";
import { HIDDEN_AMOUNT } from "@/constants/copy";
import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";

export function PrivateMoney({ value }: { value: number }) {
  const { hidden } = useBalanceVisibility();
  if (!hidden) return <Money value={value} />;
  return (
    <span aria-label="Hidden amount" className="tabular-nums">
      {"$" + HIDDEN_AMOUNT}
    </span>
  );
}
