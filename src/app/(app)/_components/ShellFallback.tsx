import { Suspense } from "react";
import { AppFrame } from "@/components/layout/AppFrame";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { SidebarSkeleton } from "@/components/navigation/SidebarSkeleton";
import { RouteSkeleton } from "./RouteSkeleton";

// The page skeleton needs the path, which an unknown id only gives at request time, so the plain one stands in when prerendered.
export function ShellFallback() {
  return (
    <AppFrame sidebar={<SidebarSkeleton />}>
      <Suspense fallback={<PageSkeleton />}>
        <RouteSkeleton />
      </Suspense>
    </AppFrame>
  );
}
