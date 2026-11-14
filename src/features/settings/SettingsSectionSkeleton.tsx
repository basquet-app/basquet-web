import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import type { SettingsSectionMeta } from "@/constants/settings";
import { SECTION_ROWS, type SkeletonRowEnd } from "./settings-skeleton-rows";
import { SettingsRowSkeleton } from "./SettingsRowSkeleton";

function RowEnd({ end }: { end?: SkeletonRowEnd }) {
  if (!end) return null;
  if (end === "switch") return <Skeleton className="h-6 w-10 flex-none rounded-full sm:h-8 sm:w-13" />;
  if (end === "tag") return <Skeleton className="h-6.5 w-16 flex-none rounded-full" />;
  // Three 40px icon segments in SegmentedControl's padded track.
  if (end === "appearance") return <Skeleton className="h-11 w-34 flex-none rounded-full" />;
  if (end === "chevron") return <Skeleton className="size-4.5 flex-none rounded-full" />;
  return <ButtonSkeleton size="sm">{end}</ButtonSkeleton>;
}

// One settings section (other than Account) while it loads: its name, a description line and its rows.
export function SettingsSectionSkeleton({ section }: { section: SettingsSectionMeta }) {
  const rows = section.key === "account" ? [] : SECTION_ROWS[section.key];
  return (
    <section className="flex flex-col gap-5">
      <div>
        <h2 className="text-section">{section.label}</h2>
        <SkeletonText className="mt-1 w-56 text-small" />
      </div>
      <ul className="flex flex-col">
        {rows.map((r, i) => (
          <SettingsRowSkeleton key={i} detail={r.detail ?? false} end={<RowEnd end={r.end} />} />
        ))}
      </ul>
    </section>
  );
}
