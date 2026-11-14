import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ActivityPanelSkeleton } from "./ActivityPanelSkeleton";

// The Activity page while it loads.
export function ActivitySkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Activity" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Activity" />
      <div className="w-full max-w-160">
        <ActivityPanelSkeleton showTitle={false} rows={10} />
      </div>
    </SkeletonPage>
  );
}
