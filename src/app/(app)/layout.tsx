import { Suspense } from "react";
import { AppSession } from "./_components/AppSession";
import { ShellFallback } from "./_components/ShellFallback";

// Pages here read the session and live data per request, so they stream behind this boundary rather than promise instant navigations.
export const instant = false;

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <AppSession>{children}</AppSession>
    </Suspense>
  );
}
