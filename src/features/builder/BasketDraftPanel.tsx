"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { StockIcon } from "@/components/market/StockIcon";
import { Switch } from "@/components/ui/Switch";
import { WeightRing } from "@/components/charts/WeightRing";
import { Panel } from "@/components/data-display/Panel";
import { TextField } from "@/components/forms/TextField";
import type { AllocationItem } from "@/types/stock";
import { weightPct } from "./draft";

export type Draft = {
  name: string;
  description: string;
  isPublic: boolean;
  items: AllocationItem[];
};

type BasketDraftPanelProps = {
  draft: Draft;
  names: Record<string, string>;
  createAction: ReactNode;
  onChange: (draft: Draft) => void;
  onRemove: (ticker: string) => void;
};

export function BasketDraftPanel({ draft, names, createAction, onChange, onRemove }: BasketDraftPanelProps) {
  const nameError = draft.name.trim() ? undefined : "Give your basket a name.";
  return (
    <Panel>
      <div className="flex flex-col gap-3">
        <TextField label="Name" value={draft.name} error={nameError} onChange={(e) => onChange({ ...draft, name: e.target.value })} />
        <TextField label="Description" value={draft.description} onChange={(e) => onChange({ ...draft, description: e.target.value })} />
        <div className="mt-2 flex items-baseline justify-between text-small text-ink-2">
          <span>Stocks</span>
          <span>{draft.items.length} {draft.items.length === 1 ? "stock" : "stocks"}</span>
        </div>
        <ul className="-mt-1 flex flex-col divide-y divide-line">
          {draft.items.map((it) => (
            <li key={it.label} className="group flex min-h-13 items-center gap-3">
              <StockIcon ticker={it.label} color={it.color} size={32} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{names[it.label] ?? it.label}</span>
                <span className="block text-small font-semibold tracking-ticker text-ink-2">{it.label}</span>
              </span>
              <WeightRing value={weightPct(draft.items, it)} />
              <span className="w-9 text-right font-semibold tabular-nums">{weightPct(draft.items, it)}%</span>
              <Button variant="ghost" size="sm" icon="x" aria-label={`Remove ${names[it.label] ?? it.label}`} onClick={() => onRemove(it.label)} className="-mr-2 lg:sr-only lg:group-hover:not-sr-only lg:focus-visible:not-sr-only" />
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
          <span>
            <span className="block font-semibold">Public basket</span>
            <span className="block text-small text-ink-2">Anyone can find and copy it</span>
          </span>
          <Switch label="Public basket" checked={draft.isPublic} onChange={(isPublic) => onChange({ ...draft, isPublic })} />
        </div>
        <div className="max-lg:hidden">{createAction}</div>
      </div>
    </Panel>
  );
}
