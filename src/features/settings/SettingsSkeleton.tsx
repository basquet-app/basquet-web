import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { SETTINGS_SECTIONS, type SettingsSectionMeta } from "@/constants/settings";
import { cn } from "@/lib/cn";
import { AccountSettingsSkeleton } from "./AccountSettingsSkeleton";
import { SettingsSectionSkeleton } from "./SettingsSectionSkeleton";

const TAB = "flex h-10 items-center gap-3 px-3 text-control";

// Settings while it loads, laid out like SettingsTabs; with a section it is that section's own screen (phones open it from the Menu).
export function SettingsSkeleton({ section }: { section?: SettingsSectionMeta }) {
  const phoneTabs = !section;
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Settings" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title={section?.label ?? "Settings"} />
      <div className="w-full max-w-240">
        <div className="grid items-start gap-6 lg:grid-cols-settings lg:gap-x-14">
          <div className="hidden flex-col gap-1 lg:sticky lg:top-24 lg:flex lg:h-settings-nav">
            {SETTINGS_SECTIONS.map((s) => (
              <div key={s.key} className={TAB}>
                <Skeleton className="size-4.5 rounded-full" />
                <SkeletonText className="font-medium">{s.label}</SkeletonText>
              </div>
            ))}
            <div className={cn(TAB, "mt-auto")}>
              <Skeleton className="size-4.5 rounded-full" />
              <SkeletonText className="font-medium">Sign out</SkeletonText>
            </div>
          </div>
          <div className={cn("-mx-4 flex overflow-hidden px-4 lg:hidden", !phoneTabs && "hidden")}>
            <SegmentedControlSkeleton options={SETTINGS_SECTIONS.map((s) => s.label)} className="flex-none" />
          </div>
          <div className={cn("min-w-0 max-w-160", !phoneTabs && "max-lg:hide-lead-heading")}>
            {!section || section.key === "account" ? (
              <AccountSettingsSkeleton />
            ) : (
              <SettingsSectionSkeleton section={section} />
            )}
          </div>
        </div>
      </div>
    </SkeletonPage>
  );
}
