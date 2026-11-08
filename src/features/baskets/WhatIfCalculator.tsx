"use client";

import { useState } from "react";
import { SectionHead } from "@/components/data-display/SectionHead";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { TickSlider } from "@/components/forms/TickSlider";
import { Button } from "@/components/ui/Button";
import { formatUsdShort } from "@/lib/format";
import { useBuyModal } from "@/features/trading/buy-modal-context";
import { FREQUENCIES, frequencyCta } from "@/features/trading/frequencies";
import { PastBuysLine } from "@/features/trading/PastBuysLine";

type WhatIfCalculatorProps = {
  basketId: string;
  series: Record<string, number[]>;
};

const RANGES = ["6M", "1Y"];

// Drag an amount, pick how often and how far back, and see what those buys would be worth today; Buy carries the choice over.
export function WhatIfCalculator({ basketId, series }: WhatIfCalculatorProps) {
  const [amount, setAmount] = useState(25);
  const [frequency, setFrequency] = useState("Monday");
  const [range, setRange] = useState("1Y");
  const buy = useBuyModal();
  const cta = `${formatUsdShort(amount)} ${frequencyCta(frequency)}`.trim();
  return (
    <section className="flex flex-col gap-4">
      <SectionHead title="What if you’d invested" action={<SegmentedControl label="Looking back" options={RANGES} value={range} onChange={setRange} />} />
      <div className="flex flex-col gap-2">
        <p className="text-display tabular-nums">{formatUsdShort(amount)}</p>
        <TickSlider label="Amount per buy" value={amount} onChange={setAmount} min={5} max={500} step={5} />
      </div>
      <SegmentedControl label="How often" block options={FREQUENCIES} value={frequency} onChange={setFrequency} />
      <PastBuysLine series={series} range={range} amount={amount} frequency={frequency} />
      <Button className="self-start" onClick={() => buy.open(basketId, { amount, frequency })}>
        Buy {cta}
      </Button>
    </section>
  );
}
