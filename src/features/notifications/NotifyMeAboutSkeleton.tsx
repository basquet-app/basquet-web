import { SectionHead } from "@/components/data-display/SectionHead";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";

// NotifyMeAbout while it loads: one row per alert kind, each with a switch-sized pill.
export function NotifyMeAboutSkeleton() {
  return (
    <section className="flex flex-col gap-4">
      <SectionHead size="sm" title="Notify me about" action={<ButtonLink href="/settings" variant="ghost" size="sm" icon="sliders" aria-label="All notification settings" className="-my-2 -mr-2" />} />
      <ul className="flex flex-col gap-4">
        {NOTIFICATION_PREFS.map((p) => (
          <li key={p.key} className="flex items-center gap-3">
            <Skeleton className="size-9 flex-none rounded-full" />
            <div className="min-w-0 flex-1">
              <SkeletonText className="text-control font-medium">{p.title}</SkeletonText>
              <SkeletonText className="w-40 text-small" />
            </div>
            <Skeleton className="h-6 w-10 flex-none rounded-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
