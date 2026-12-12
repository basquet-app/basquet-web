"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError, errorMessage } from "@/api/client";
import { StockIcon } from "@/components/market/StockIcon";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { useSignedIn } from "@/hooks/useSignedIn";
import { createBasket } from "@/services/client/baskets";
import type { Stock } from "@/types/stock";
import type { Draft } from "./draft";
import { BasketExists, type ExistingBasket } from "./BasketExists";
import { DetailsStep } from "./DetailsStep";
import { addToDraft, MAX_STOCKS, removeFromDraft, setWeight, toWeights } from "./draft";
import { PickStep } from "./PickStep";
import { WeightStep } from "./WeightStep";

const STEPS = ["Pick stocks", "Set weights", "Name it"];

type BasketWizardProps = {
  initialDraft: Draft;
  pool: Stock[];
  onCreated: () => void;
};

// Three-step basket builder for the modal: pick, weigh, name.
export function BasketWizard({ initialDraft, pool, onCreated }: BasketWizardProps) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(initialDraft);
  const [creating, setCreating] = useState(false);
  // After Create: the basket that already has this exact mix, if any.
  const [exists, setExists] = useState<ExistingBasket | null>(null);
  const toast = useToast();
  const router = useRouter();
  const signIn = useSignInPrompt();
  const signedIn = useSignedIn();
  const names = Object.fromEntries(pool.map((s) => [s.ticker, s.name]));
  const picked = draft.items.map((i) => i.label);
  const last = step === STEPS.length - 1;
  const blocked = (step === 0 && picked.length < 2) || (last && !draft.name.trim());

  function toggle(stock: Stock) {
    const items = picked.includes(stock.ticker) ? removeFromDraft(draft.items, stock.ticker) : addToDraft(draft.items, stock);
    setDraft({ ...draft, items });
  }

  async function next() {
    if (!last) return setStep(step + 1);
    if (!signedIn) return signIn();
    setCreating(true);
    try {
      const made = await createBasket({ name: draft.name.trim(), description: draft.description.trim(), weights: toWeights(draft.items) });
      toast({ kind: "ok", title: `${made.name} is live`, description: "Make the first buy, or share it from the ⋯ menu." });
      router.push(`/baskets/${made.id}`);
      onCreated();
    } catch (error) {
      if (error instanceof ApiError && error.code === "basket_exists") return setExists({ id: String(error.details.basketId ?? ""), name: String(error.details.basketName ?? "That basket") });
      toast({ kind: "err", title: "Couldn’t create your basket", description: errorMessage(error) });
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <header className="pr-12">
        <p className="text-caption font-semibold tracking-label text-lime uppercase">
          Step {step + 1} of {STEPS.length}
        </p>
        <h2 className="mt-1.5 text-title">{STEPS[step]}</h2>
      </header>
      <div className="flex h-wizard flex-col">
        {exists ? (
          <BasketExists basket={exists} onOpen={onCreated} onChangeWeights={() => (setExists(null), setStep(1))} />
        ) : step === 0 ? (
          <PickStep pool={pool} picked={picked} full={picked.length >= MAX_STOCKS} onToggle={toggle} />
        ) : step === 1 ? (
          <WeightStep items={draft.items} names={names} onSet={(t, pct) => setDraft({ ...draft, items: setWeight(draft.items, t, pct) })} />
        ) : (
          <DetailsStep draft={draft} onChange={setDraft} />
        )}
      </div>
      <footer className={exists ? "hidden" : "flex items-center justify-between gap-3"}>
        {step === 0 ? (
          <span aria-live="polite" className="flex min-w-0 flex-wrap items-center gap-2.5 text-small text-ink-2">
            {picked.length > 0 && <span className="flex flex-wrap">
              {draft.items.map((item) => (
                <StockIcon key={item.label} ticker={item.label} color={item.color} size={24} className="stock-catch ring-bg not-first:-ml-2" />
              ))}
            </span>}
            {picked.length < 2 ? "Pick at least 2" : `${picked.length} selected`}
          </span>
        ) : (
          <Button variant="ghost" icon="chevron-left" onClick={() => setStep(step - 1)}>
            Back
          </Button>
        )}
        <Button disabled={blocked} loading={creating} onClick={next}>
          {last ? "Create basket" : "Next"}
        </Button>
      </footer>
    </div>
  );
}
