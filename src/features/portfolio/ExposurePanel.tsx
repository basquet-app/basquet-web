"use client";

import { EmptyNote } from "@/components/data-display/EmptyNote";
import { useState } from "react";
import { AllocationDonut } from "@/components/charts/AllocationDonut";
import { Panel } from "@/components/data-display/Panel";
import { StockIcon } from "@/components/market/StockIcon";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";
import { ExposureLegendRow } from "./ExposureLegendRow";
import { MoreBadge } from "./MoreBadge";

const OTHER = "Other";

type ExposurePanelProps = {
  items: AllocationItem[];
  /** Different stocks across all held baskets, shown in the donut centre. */
  stockCount: number;
};

// By stock: donut beside a legend; picking a slice or a row focuses it in both.
export function ExposurePanel({ items, stockCount }: ExposurePanelProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const rest = stockCount - items.filter((it) => it.label !== OTHER).length;
  const focusIndex = items.findIndex((it) => it.label === selected);
  const focus = items[focusIndex];
  if (!items.length)
    return (
      <Panel title="By stock" className="exposure-panel">
        <EmptyNote bare icon="pie" title="No stocks yet" description="Once you own a basket, the stocks inside it show up here by weight." />
      </Panel>
    );
  return (
    <Panel title="By stock" className="exposure-panel">
      <div className="@container flex flex-wrap items-center justify-center gap-3">
        <AllocationDonut items={items} selected={selected} onSelect={setSelected}>
          {focus ? (
            <span className="flex flex-col items-center gap-1">
              {focus.label === OTHER ? <MoreBadge count={rest} size="md" /> : <StockIcon ticker={focus.label} color={colorAt(focusIndex, focus.color)} size={28} />}
              <span className="text-title font-semibold tabular-nums">{focus.weight}%</span>
            </span>
          ) : (
            <span>
              <span className="block text-heading font-semibold tabular-nums">{stockCount}</span>
              <span className="block text-caption text-ink-2">stocks</span>
            </span>
          )}
        </AllocationDonut>
        <ul className="grid w-full grid-cols-2 gap-x-2 @min-[330px]:flex @min-[330px]:flex-1 @min-[330px]:flex-col">
          {items.map((it, i) => (
            <ExposureLegendRow
              key={it.label}
              label={it.label}
              weight={it.weight}
              color={colorAt(i, it.color)}
              rest={it.label === OTHER ? rest : undefined}
              active={selected === it.label}
              muted={selected != null && selected !== it.label}
              onClick={() => setSelected(selected === it.label ? null : it.label)}
            />
          ))}
        </ul>
      </div>
    </Panel>
  );
}
