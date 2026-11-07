import type { ReactNode } from "react";
import { STATUS_HOST, SUPPORT_EMAIL } from "@/constants/copy";
import { SiteNav } from "@/components/navigation/SiteNav";

type SystemPageProps = {
  children: ReactNode;
};

export function SystemPage({ children }: SystemPageProps) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      <div className="mx-auto flex w-full max-w-300 flex-1 flex-col px-4 sm:px-6">
        <SiteNav />
        <main className="flex flex-1 flex-col items-center justify-center py-12 text-center">{children}</main>
        <footer className="flex flex-wrap justify-center gap-6 py-8 text-small text-ink-3">
          <span>© 2026 Basquet</span>
          <span>{STATUS_HOST}</span>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="rounded-sm hover:text-ink-2 focus-ring">
            {SUPPORT_EMAIL}
          </a>
        </footer>
      </div>
    </div>
  );
}
