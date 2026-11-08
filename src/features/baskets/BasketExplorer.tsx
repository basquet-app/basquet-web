"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/data-display/EmptyState";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { BuildBasketDialog, type BuilderSeed } from "@/features/builder/BuildBasketDialog";
import type { Basket } from "@/types/basket";
import { BasketCard } from "@/components/market/BasketCard";
import { BasketListRow } from "./BasketListRow";
import { BasketSortMenu } from "./BasketSortMenu";
import { BASKET_TABS, filterBaskets, type BasketSort, type BasketTab } from "./filter-baskets";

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
      <div className="sticky-fade sticky top-18 z-10 -mx-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:-mx-6 sm:px-6 lg:top-21.5 lg:-mx-8 lg:px-8">
        <SegmentedControl label="Basket type" options={[...BASKET_TABS]} value={tab} onChange={(v) => setTab(v as BasketTab)} className="max-sm:-mx-4 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-4" />
        <div className="hidden flex-wrap gap-2.5 lg:flex">
          <BasketSortMenu value={sort} onChange={setSort} />
          <Button icon="plus" onClick={() => setBuilding(true)}>
            Build your own
          </Button>
        </div>
      </div>
      {visible.length ? (
        <div className="flex flex-col gap-6">
          {/* Phones show full cards like the mobile app design; tablets and desktop keep the compact rows. */}
          <ul className="flex flex-col gap-3 sm:hidden">
            {rows.map((b) => (
              <li key={b.id}>
                <BasketCard basket={b} />
              </li>
            ))}
          </ul>
          <div className="-mx-3 flex flex-col max-sm:hidden">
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
