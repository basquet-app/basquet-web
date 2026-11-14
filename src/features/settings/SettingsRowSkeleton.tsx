import type { ReactNode } from "react";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SkeletonWords } from "@/components/data-display/SkeletonWords";

type SettingsRowSkeletonProps = {
  /** The row's title, invisible, so its bar is exactly as wide; a fixed bar when left out. */
  title?: string;
  /** Whether there is a detail line; sample words when it is long enough to wrap on a phone. */
  detail?: boolean | string;
  end?: ReactNode;
};

// SettingsRow while it loads: tinted icon circle, title and detail lines, same height and inset divider.
export function SettingsRowSkeleton({ title, detail = true, end }: SettingsRowSkeletonProps) {
  return (
    <li className="divider-inset-14">
      <div className="flex items-center gap-4 py-4">
        <Skeleton className="size-10 flex-none rounded-full" />
        <div className="min-w-0 flex-1">
          {title ? <SkeletonText className="text-control font-semibold">{title}</SkeletonText> : <SkeletonText className="w-32 text-control" />}
          {typeof detail === "string" ? (
            <span className="block text-small">
              <SkeletonWords>{detail}</SkeletonWords>
            </span>
          ) : detail ? (
            <SkeletonText className="w-52 text-small" />
          ) : null}
        </div>
        {end}
      </div>
    </li>
  );
}
