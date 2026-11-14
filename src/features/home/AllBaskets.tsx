import { SectionHead } from "@/components/data-display/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { BasketList } from "@/features/baskets/BasketList";
import type { Basket } from "@/types/basket";

// Home before you own anything (guests too): every basket, so there's something to pick from right away.
export function AllBaskets({ baskets }: { baskets: Basket[] }) {
  return (
    <section className="flex flex-col gap-3">
      <SectionHead title="All baskets" action={<TextLink href="/baskets">See all</TextLink>} />
      <BasketList baskets={baskets} />
    </section>
  );
}
