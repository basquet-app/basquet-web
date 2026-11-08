"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/data-display/EmptyState";
import { ListRow } from "@/components/data-display/ListRow";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { BuildBasketDialog, type BuilderSeed } from "@/features/builder/BuildBasketDialog";
import type { Basket } from "@/types/basket";
import { BasketListRow } from "./BasketListRow";
import { BASKET_SORTS, BASKET_TABS, filterBaskets, type BasketSort, type BasketTab } from "./filter-baskets";

type BasketExplorerProps = {
  baskets: Basket[];
  myHandle: string;
  builderSeed: BuilderSeed;
};

export function BasketExplorer({ baskets, myHandle, builderSeed }: BasketExplorerProps) {
  const [tab, setTab] = useState<BasketTab>("All");
  const [sort, setSort] = useState<BasketSort>("best");
  const [building, setBuilding] = useState(false);
  const visible = filterBaskets(baskets, tab, sort, myHandle);
  // Featured first, then the rest, all as open rows like Home and Portfolio; its tag marks it out.
  const rows = [...visible].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  return (
    <div className="flex flex-col gap-2">
      <div className="sticky-fade sticky top-0 z-10 -mx-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:-mx-6 sm:px-6 lg:top-21.5 lg:-mx-8 lg:px-8">
        <SegmentedControl label="Basket type" options={[...BASKET_TABS]} value={tab} onChange={(v) => setTab(v as BasketTab)} className="max-sm:-mx-4 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-4" />
        <div className="hidden flex-wrap gap-2.5 lg:flex">
          <Button variant="tertiary" icon="grid" onClick={() => setSort(sort === "best" ? "holders" : "best")}>
            Sort: {BASKET_SORTS[sort]}
          </Button>
          <Button icon="plus" onClick={() => setBuilding(true)}>
            Build your own
          </Button>
        </div>
      </div>
      {visible.length ? (
        <div className="flex flex-col gap-6">
          <button type="button" onClick={() => setBuilding(true)} className="glass glass-rim rounded-md text-left transition-colors hover:bg-glass-2 focus-ring lg:hidden">
            <ListRow icon="plus" title="Build your own basket" subtitle="Pick up to 10 stocks and set the weights" chevron />
          </button>
          <div className="-mx-3 flex flex-col">
            <div className="hidden grid-cols-basket-list gap-6 px-3 text-small text-ink-3 sm:grid">
              <span>Basket</span>
              <span className="text-right">Holders</span>
              <span />
              <span className="text-right">1Y return</span>
            </div>
            <ul className="flex flex-col">
              {rows.map((b) => (
                <BasketListRow key={b.id} basket={b} />
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="glass glass-rim rounded-lg px-6 py-16">
          <EmptyState
            kind="info"
            icon="basket"
            title="No baskets here yet"
            description="Build your own from any stocks you like. It takes a minute."
            actions={<Button icon="plus" onClick={() => setBuilding(true)}>Build a basket</Button>}
          />
        </div>
      )}
      <BuildBasketDialog open={building} onClose={() => setBuilding(false)} seed={builderSeed} />
    </div>
  );
}
