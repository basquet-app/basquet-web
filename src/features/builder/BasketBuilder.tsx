"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { MobileDock } from "@/components/layout/MobileDock";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { useToast } from "@/components/toasts/useToast";
import { simulateRequest } from "@/lib/simulate";
import type { Stock } from "@/types/stock";
import { BasketDraftPanel, type Draft } from "./BasketDraftPanel";
import { addToDraft, removeFromDraft } from "./draft";
import { StockSearchPanel } from "./StockSearchPanel";

type BasketBuilderProps = {
  initialDraft: Draft;
  results: Stock[];
  tags: string[];
  names: Record<string, string>;
};

export function BasketBuilder({ initialDraft, results, tags, names }: BasketBuilderProps) {
  const [draft, setDraft] = useState(initialDraft);
  const [creating, setCreating] = useState(false);
  const [adding, setAdding] = useState(false);
  const search = useRef<HTMLDivElement>(null);
  const toast = useToast();

  useEffect(() => {
    if (adding) search.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [adding]);

  const allNames = { ...names, ...Object.fromEntries(results.map((s) => [s.ticker, s.name])) };
  const available = results.filter((s) => !draft.items.some((i) => i.label === s.ticker));

  async function create() {
    setCreating(true);
    await simulateRequest();
    setCreating(false);
    toast({ kind: "ok", title: `${draft.name} is live`, description: draft.isPublic ? "Anyone can find and copy it." : "Only you can see it." });
  }

  const createAction = (
    <Button size="lg" block loading={creating} disabled={!draft.name.trim() || draft.items.length < 2} onClick={create}>
      Create basket
    </Button>
  );

  const searchArea = (
    <>
      {adding ? null : (
        <Button variant="tertiary" icon="plus" block onClick={() => setAdding(true)} className="lg:hidden">
          Add a stock
        </Button>
      )}
      <div ref={search} className={adding ? "scroll-mt-4" : "max-lg:hidden"}>
        <StockSearchPanel results={available} tags={tags} pickedCount={draft.items.length} onAdd={(s) => setDraft({ ...draft, items: addToDraft(draft.items, s) })} />
      </div>
    </>
  );

  const draftPanel = (
    <BasketDraftPanel
      draft={draft}
      names={allNames}
      createAction={createAction}
      onChange={setDraft}
      onRemove={(t) => setDraft({ ...draft, items: removeFromDraft(draft.items, t) })}
    />
  );

  return (
    <>
      <TwoColumn railWidth="md" mobileRail="first" main={searchArea} rail={draftPanel} />
      <MobileDock>{createAction}</MobileDock>
    </>
  );
}
