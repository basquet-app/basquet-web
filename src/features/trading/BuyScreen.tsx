"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { MobileDock } from "@/components/layout/MobileDock";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import type {
  PaymentMethod,
  PaymentMethodId,
} from "@/constants/payment-methods";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { FREQUENCIES, frequencyCta } from "./frequencies";
import { OrderDialogs } from "./OrderDialogs";
import { BuySplit, type SplitItem } from "./BuySplit";
import { useBuyOrder } from "./useBuyOrder";

type BuyScreenProps = {
  basketId: string;
  basketName: string;
  stockCount: number;
  balance: number;
  minAmount: number;
  split: SplitItem[];
};

export function BuyScreen({
  basketId,
  basketName,
  stockCount,
  balance,
  minAmount,
  split,
}: BuyScreenProps) {
  const router = useRouter();
  const order = useBuyOrder({ balance, minAmount, initialFrequency: "Monday" });
  const [source, setSource] = useState<PaymentMethodId>("balance");
  const sources: PaymentMethod[] = [
    {
      id: "balance",
      title: "Basquet balance",
      detail: `${formatUsd(balance)} available`,
      icon: "wallet",
      cta: "",
    },
    {
      id: "apple-pay",
      title: "Apple Pay",
      detail: "Top up as you buy",
      cta: "",
    },
  ];
  const note = order.repeats
    ? `Next buy ${order.repeats}. Pause or cancel any time.`
    : "One-time buy at today’s price.";
  const label =
    `Buy ${formatUsdShort(order.value)} ${frequencyCta(order.frequency)}`.trim();
  const submit = (
    <Button
      size="lg"
      block
      disabled={order.invalid}
      loading={order.flow.is("processing")}
      onClick={order.submit}
      leading={source === "apple-pay" ? <BrandIcon name="apple" /> : undefined}
    >
      {label}
    </Button>
  );
  return (
    <TwoColumn
      main={
        <div className="mx-auto flex w-full max-w-lg flex-col gap-5 lg:glass lg:glass-rim lg:mx-0 lg:max-w-none lg:rounded-lg lg:p-6">
          <AmountInput
            value={order.amount}
            onChange={order.setAmount}
            quick={[5, 25, 100, 250]}
            balance={balance}
            min={minAmount}
            note={`Gas-free. Spread across ${stockCount} stocks by weight.`}
          />
          <SegmentedControl
            label="Frequency"
            block
            options={FREQUENCIES}
            value={order.frequency}
            onChange={order.setFrequency}
          />
          <p className="text-center text-small text-ink-2">{note}</p>
          <PaymentMethodList
            methods={sources}
            value={source}
            onChange={setSource}
          />
          <div className="hidden lg:block">{submit}</div>
          <MobileDock>{submit}</MobileDock>
          <OrderDialogs
            order={order}
            basketId={basketId}
            basketName={basketName}
            stockCount={stockCount}
            onDone={() => router.push(`/baskets/${basketId}`)}
          />
        </div>
      }
      rail={<BuySplit amount={order.value} items={split} />}
    />
  );
}
