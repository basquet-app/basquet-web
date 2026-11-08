import type { ReactNode } from "react";

export function MobileDock({ children }: { children: ReactNode }) {
  return (
    <div className="glass-strong fixed inset-x-0 bottom-0 z-30 flex flex-col gap-2.5 border-t border-glass-line px-4 pt-4 pb-safe-dock lg:hidden">
      <div className="mx-auto flex w-full max-w-160 flex-col gap-2.5">{children}</div>
    </div>
  );
}
