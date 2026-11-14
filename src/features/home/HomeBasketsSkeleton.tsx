import { SectionHead } from "@/components/data-display/SectionHead";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { TextLink } from "@/components/ui/TextLink";

const ROWS = 3;

// HomeBaskets while it loads: the same grid per row, so value and sparkline columns land where they will be.
export function HomeBasketsSkeleton() {
  return (
    <section className="flex flex-col gap-3">
      <SectionHead title="Your baskets" action={<TextLink href="/portfolio">See all</TextLink>} />
      <div className="-mx-3 flex flex-col">
        {Array.from({ length: ROWS }, (_, i) => (
          <div key={i} className="divider-inset-24">
            <div className="my-1 grid grid-cols-fill-auto items-center gap-4 px-3 py-2 sm:grid-cols-my-baskets sm:gap-6 sm:py-2.5">
              <div className="flex min-w-0 items-center gap-4">
                <SpheresSkeleton size={28} />
                <div className="min-w-0 flex-1">
                  <SkeletonText className="w-32" />
                  <SkeletonText className="w-24 text-small" />
                </div>
              </div>
              <Skeleton className="h-9 rounded-sm max-sm:hidden" />
              <div className="flex flex-col items-end">
                <SkeletonText className="w-16" />
                <SkeletonText className="w-14 text-small" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
