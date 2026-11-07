import { ButtonLink } from "@/components/ui/ButtonLink";
import { Kicker } from "@/components/ui/Kicker";
import { SystemPage } from "@/components/layout/SystemPage";
import { BasketCard } from "@/components/market/BasketCard";
import { NotFoundCode } from "@/features/system/NotFoundCode";
import { getBasketsByIds } from "@/services/catalog";

export default async function NotFound() {
  const popular = await getBasketsByIds(["chip-kings", "ai-picks-and-shovels", "coffee-and-code"]);
  return (
    <SystemPage>
      <NotFoundCode />
      <h1 className="mt-8 text-display sm:text-display-xl">This basket is empty</h1>
      <p className="mt-4 max-w-130 text-lead text-ink-2">The page you’re after was moved, sold, or never existed. Here’s where the good stuff is.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        <ButtonLink href="/" size="lg" icon="home">Back to home</ButtonLink>
        <ButtonLink href="/baskets" size="lg" variant="tertiary" icon="search">Explore baskets</ButtonLink>
      </div>
      <div className="mt-14 mb-4">
        <Kicker>Popular this week</Kicker>
      </div>
      <div className="grid w-full max-w-250 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
        {popular.map((b) => <BasketCard key={b.id} basket={b} showDescription={false} />)}
      </div>
    </SystemPage>
  );
}
