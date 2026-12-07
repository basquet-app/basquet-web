import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { ProfileMenuSkeleton } from "@/components/menus/ProfileMenuSkeleton";
import { SIDEBAR_ITEMS } from "@/constants/nav";
import { SIDEBAR } from "./Sidebar";

// The sidebar before the session loads: the logo for real, each link as an icon and label bar, and the account placeholder.
export function SidebarSkeleton() {
  return (
    <aside className={SIDEBAR}>
      <Link href="/" className="self-start rounded-sm px-2.5 focus-ring">
        <Logo size="md" />
      </Link>
      <div className="flex flex-col gap-1">
        {SIDEBAR_ITEMS.map((item) => (
          <div key={item.href} className="flex h-11.5 items-center gap-3 px-4 text-body font-medium">
            <Skeleton className="size-5 rounded-full" />
            <SkeletonText>{item.label}</SkeletonText>
          </div>
        ))}
      </div>
      <div className="mt-auto">
        <ProfileMenuSkeleton />
      </div>
    </aside>
  );
}
