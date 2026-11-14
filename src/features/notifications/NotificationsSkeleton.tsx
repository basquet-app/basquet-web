import { SectionHead } from "@/components/data-display/SectionHead";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { NotificationItemSkeleton } from "@/components/notifications/NotificationItemSkeleton";
import { NotifyMeAboutSkeleton } from "./NotifyMeAboutSkeleton";

const GROUPS = [
  { label: "Today", rows: 4 },
  { label: "Earlier", rows: 4 },
];

// Notifications while it loads, laid out like NotificationsPage and NotificationsList.
export function NotificationsSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Notifications" />
      <AppBar left={<BackButton href="/" />} title="Notifications" />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SegmentedControlSkeleton options={["All", "Unread"]} />
              <SkeletonText className="text-control font-medium">Mark all read</SkeletonText>
            </div>
            <div className="flex flex-col gap-10">
              {GROUPS.map((g) => (
                <section key={g.label} className="flex flex-col gap-3">
                  <SectionHead title={g.label} />
                  <div className="-mx-3 flex flex-col gap-1">
                    {Array.from({ length: g.rows }, (_, i) => (
                      <NotificationItemSkeleton key={i} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        }
        rail={<NotifyMeAboutSkeleton />}
      />
    </SkeletonPage>
  );
}
