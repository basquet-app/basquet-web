import { SectionHead } from "@/components/data-display/SectionHead";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { TextLink } from "@/components/ui/TextLink";
import { SpheresSkeleton } from "./SpheresSkeleton";

const ROWS = 3;

// TrendingBaskets while it loads: the heading for real, three rows of placeholders.
export function TrendingBasketsSkeleton({ size = "sm" }: { size?: "sm" | "md" }) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead size={size} title="Trending baskets" action={<TextLink href="/baskets">See all</TextLink>} />
      <div className="-mx-4 flex flex-col">
        {Array.from({ length: ROWS }, (_, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-2">
            <SpheresSkeleton size={24} />
            <div className="min-w-0 flex-1">
              <SkeletonText className="w-32 text-control" />
              {/* HolderCount is an inline box, so its line keeps the row's taller body line height. */}
              <SkeletonText className="h-5.5 w-10 text-small" />
            </div>
            <SkeletonText className="w-14 text-small" />
          </div>
        ))}
      </div>
    </section>
  );
}
