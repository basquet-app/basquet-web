import { Skeleton } from "@/components/data-display/Skeleton";

type PageSkeletonProps = {
  rail?: boolean;
};

export function PageSkeleton({ rail = true }: PageSkeletonProps) {
  return (
    <div role="status" aria-label="Loading" className="flex flex-col gap-5 pt-3 lg:gap-6 lg:pt-5">
      <div className="flex items-center gap-3">
        <Skeleton className="size-12 rounded-full" />
        <Skeleton className="h-6 w-40 rounded-full" />
      </div>
      <div className="grid items-start gap-5 lg:gap-6 xl:grid-cols-rail xl:gap-x-12">
        <div className="flex flex-col gap-5 lg:gap-6">
          <Skeleton className="h-10 w-2/3 rounded-full" />
          <Skeleton className="h-72" />
          <Skeleton className="h-56" />
        </div>
        {rail ? <Skeleton className="h-96 max-lg:hidden" /> : null}
      </div>
    </div>
  );
}
