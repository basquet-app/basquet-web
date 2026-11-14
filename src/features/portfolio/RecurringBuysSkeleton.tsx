import { SectionHead } from "@/components/data-display/SectionHead";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

// RecurringBuys while it loads: the heading with its New link, then one plan row.
export function RecurringBuysSkeleton() {
  return (
    <section className="flex flex-col gap-3">
      <SectionHead
        title="Recurring buys"
        action={
          <ButtonLink href="/baskets" variant="ghost" size="sm" icon="plus">
            New
          </ButtonLink>
        }
      />
      <div className="-mx-3 flex items-center gap-3 px-3 py-2.5">
        <SpheresSkeleton size={32} />
        <div className="min-w-0 flex-1">
          <SkeletonText className="w-28" />
          <SkeletonText className="w-48 text-small" />
        </div>
        <ButtonSkeleton size="sm" icon className="min-w-28">
          Pause
        </ButtonSkeleton>
      </div>
    </section>
  );
}
