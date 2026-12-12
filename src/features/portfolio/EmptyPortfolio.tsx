import { StockIcon } from "@/components/market/StockIcon";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CardGrid } from "@/components/layout/CardGrid";
import { EmptyState } from "@/components/data-display/EmptyState";
import { SectionHead } from "@/components/data-display/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { BasketCard } from "@/components/market/BasketCard";
import { DepositButton } from "@/components/wallet/DepositButton";
import type { Basket } from "@/types/basket";

type EmptyPortfolioProps = {
  suggestions: Basket[];
};

export function EmptyPortfolio({ suggestions }: EmptyPortfolioProps) {
  return (
    <div className="flex flex-col gap-8">
      <section className="glass glass-rim rounded-lg px-5 py-12 sm:px-8 sm:py-14">
        <EmptyState
          kind="info"
          icon="basket"
          visual={suggestions[0]?.allocation.length ? (
            <span aria-hidden className="relative flex h-20 items-center justify-center">
              {suggestions[0].allocation.slice(0, 3).map((item, i) => (
                <StockIcon key={item.label} ticker={item.label} size={36} className={`basket-drop ring-bg -mx-0.5 ${i === 1 ? "-translate-y-3" : ""}`} />
              ))}
              <svg viewBox="0 0 120 34" className="absolute bottom-0 w-30 fill-lime">
                <path d="M5 2h110c-2 18-22 30-55 30S7 20 5 2Z" />
              </svg>
            </span>
          ) : undefined}
          title="Your first basket starts at $5"
          description="Pick an idea you believe in. We split your money across every stock in it, with no network fees."
          actions={
            <>
              <DepositButton variant="tertiary" />
              <ButtonLink href="/baskets" icon="search">
                Explore baskets
              </ButtonLink>
            </>
          }
        />
      </section>
      <section className="flex flex-col gap-3">
        <SectionHead
          title="Popular to start with"
          action={<TextLink href="/baskets">See all</TextLink>}
        />
        <CardGrid>
          {suggestions.map((b) => (
            <BasketCard key={b.id} basket={b} showDescription={false} />
          ))}
        </CardGrid>
      </section>
    </div>
  );
}
