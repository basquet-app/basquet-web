import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { EmptyState } from "@/components/data-display/EmptyState";
import { Panel } from "@/components/data-display/Panel";
import { StockRow } from "@/components/market/StockRow";
import { BasketCard } from "@/components/market/BasketCard";
import { getBasketsByIds, getBasketStocks } from "@/services/catalog";
import { ButtonStates } from "./_components/ButtonStates";
import { DialogStates } from "./_components/DialogStates";
import { FeedbackStates } from "./_components/FeedbackStates";
import { SelectionStates } from "./_components/SelectionStates";
import { StateSection } from "./_components/StateSection";

export const metadata: Metadata = { title: "States" };

const PAGES = [
  { href: "/not-a-real-page", label: "404" },
  { href: "/maintenance", label: "Maintenance" },
  { href: "/unavailable", label: "Region block" },
  { href: "/portfolio/empty", label: "Empty portfolio" },
  { href: "/gift/nia-25", label: "Claim a gift" },
  { href: "/gift/used-gift", label: "Gift already claimed" },
];

export default function StatesPage() {
  // A design showcase with made-up orders and people: local only, never on the live site.
  if (process.env.NODE_ENV === "production") notFound();
  return <Suspense fallback={<p role="status">Loading previews…</p>}><StateExamples /></Suspense>;
}

async function StateExamples() {
  // The seeded community baskets exist locally; production only has curated ones, so those fill in.
  const baskets = (await getBasketsByIds(["ai-picks-and-shovels", "chip-kings", "coffee-and-code", "ai-chips", "big-tech", "moonshots"])).slice(0, 3);
  const sample = baskets[1] ?? baskets[0];
  const stocks = sample ? await getBasketStocks(sample) : [];
  return (
    <>
      <TopBar title="Interaction states" />
      <AppBar left={<BackButton href="/" />} title="Interaction states" />
      <div className="flex flex-col gap-6">
        <ButtonStates />
        <SelectionStates />
        <DialogStates />
        <FeedbackStates />
        <StateSection title="Cards and rows" hint="Cards lift on hover; rows brighten">
          <div className="grid gap-4 md:grid-cols-3">
            {baskets.map((b) => <BasketCard key={b.id} basket={b} showDescription={false} />)}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {stocks.slice(0, 2).map((s) => <StockRow key={s.ticker} card {...s} meta="24.312 shares" />)}
          </div>
        </StateSection>
        <div className="grid gap-6 lg:grid-cols-2">
          <Panel className="py-12">
            <EmptyState kind="err" icon="alert" kicker="Error 503" title="We couldn’t load your portfolio" description="Your money is safe. This is on our side, and we’re on it." />
          </Panel>
          <Panel className="py-12">
            <EmptyState kind="warn" icon="globe" title="You’re offline" description="Your baskets are safe. We’ll refresh prices as soon as you’re back online." />
          </Panel>
        </div>
        <StateSection title="System pages">
          <div className="flex flex-wrap gap-2.5">
            {PAGES.map((p) => <ButtonLink key={p.href} href={p.href} variant="tertiary">{p.label}</ButtonLink>)}
          </div>
        </StateSection>
      </div>
    </>
  );
}
