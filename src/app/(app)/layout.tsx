import { Suspense } from "react";
import { AppSession } from "./_components/AppSession";
import { ShellFallback } from "./_components/ShellFallback";

// The session is read per request, so the shell streams in behind a boundary (Cache Components).
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <AppSession>{children}</AppSession>
    </Suspense>
  );
}
