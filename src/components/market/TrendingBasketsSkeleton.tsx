import { SectionHead } from "@/components/data-display/SectionHead";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { TextLink } from "@/components/ui/TextLink";
import { TRENDING_ROWS } from "./TrendingBaskets";

export function TrendingBasketsSkeleton({ size = "sm" }: { size?: "sm" | "md" }) {
  return (
    <section className="market-rail flex flex-col gap-2">
      <SectionHead size={size} title="Trending baskets" action={<TextLink href="/baskets">See all</TextLink>} />
      <div className="@container">
        {Array.from({ length: TRENDING_ROWS }, (_, i) => (
          <div key={i} className="divider-inset-12">
            <div className="trending-row">
              <Skeleton className="size-10 rounded-full" />
              <div className="min-w-0">
                <SkeletonText className="w-28 text-control" />
                <SkeletonText className="mt-1 w-20 text-caption" />
              </div>
              <Skeleton className="trending-chart h-7 rounded-sm" />
              <div className="flex flex-col items-end gap-1">
                <SkeletonText className="w-14 text-small" />
                <SkeletonText className="w-8 text-caption" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
