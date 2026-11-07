"use client";

import { useState } from "react";
import { TextField } from "@/components/forms/TextField";
import { Icon } from "@/components/ui/Icon";
import type { Stock } from "@/types/stock";
import { PickRow } from "./PickRow";

type PickStepProps = {
  pool: Stock[];
  picked: string[];
  full: boolean;
  onToggle: (stock: Stock) => void;
};

// Search plus one checklist of stocks; picks keep their place so rows don't jump.
export function PickStep({ pool, picked, full, onToggle }: PickStepProps) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = q ? pool.filter((s) => s.ticker.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)) : pool;
  return (
    <>
      <TextField aria-label="Search stocks" placeholder="Search stocks" value={query} onChange={(e) => setQuery(e.target.value)} prefix={<Icon name="search" size={18} />} />
      <ul className="fade-bottom -mx-2 mt-2 min-h-0 flex-1 overflow-y-auto pb-8">
        {shown.map((s) => {
          const on = picked.includes(s.ticker);
          return <PickRow key={s.ticker} stock={s} on={on} disabled={full && !on} onToggle={() => onToggle(s)} />;
        })}
        {shown.length === 0 ? <li className="py-12 text-center text-small text-ink-3">No stocks match “{query}”</li> : null}
      </ul>
    </>
  );
}
