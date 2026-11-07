"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Panel } from "@/components/data-display/Panel";
import { StockRow } from "@/components/market/StockRow";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { TextField } from "@/components/forms/TextField";
import type { Stock } from "@/types/stock";
import { MAX_STOCKS } from "./draft";

type StockSearchPanelProps = {
  results: Stock[];
  tags: string[];
  pickedCount: number;
  onAdd: (stock: Stock) => void;
};

export function StockSearchPanel({ results, tags, pickedCount, onAdd }: StockSearchPanelProps) {
  const [query, setQuery] = useState("chips");
  const [tag, setTag] = useState("Chips");
  const full = pickedCount >= MAX_STOCKS;
  return (
    <Panel title="Add stocks" action={<span className="text-small text-ink-2">{pickedCount} of {MAX_STOCKS} picked</span>}>
      <TextField aria-label="Search stocks" value={query} onChange={(e) => setQuery(e.target.value)} prefix={<Icon name="search" size={18} />} className="mb-3" />
      <SegmentedControl label="Filter stocks" options={tags} value={tag} onChange={setTag} className="mb-2 -ml-3.5" />
      <div className="-mx-4 flex flex-col divide-y divide-line">
        {results.map((s) => (
          <StockRow key={s.ticker} {...s} trailing={<Button variant="tertiary" size="sm" icon="plus" aria-label={`Add ${s.name}`} disabled={full} onClick={() => onAdd(s)} />} />
        ))}
      </div>
    </Panel>
  );
}
