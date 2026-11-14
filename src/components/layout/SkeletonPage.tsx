import type { ReactNode } from "react";

// Root of every page skeleton: tells assistive tech the page is loading while its placeholders stand in.
export function SkeletonPage({ children }: { children: ReactNode }) {
  return (
    <div role="status" aria-label="Loading" aria-busy>
      {children}
    </div>
  );
}
