import { Suspense } from "react";
import { AppFrame } from "@/components/layout/AppFrame";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { SidebarSkeleton } from "@/components/navigation/SidebarSkeleton";
import { RouteSkeleton } from "./RouteSkeleton";

// The page skeleton needs the path, which an unknown id only gives at request time, so the plain one stands in when prerendered.
export function ShellFallback() {
  return (
    <AppFrame sidebar={<SidebarSkeleton />} topBar={<div aria-hidden className="sticky top-0 z-30 -mx-4 h-10 border-b border-line bg-canvas sm:-mx-6 lg:-mx-8" />}>
      <Suspense fallback={<PageSkeleton />}>
        <RouteSkeleton />
      </Suspense>
    </AppFrame>
  );
}
