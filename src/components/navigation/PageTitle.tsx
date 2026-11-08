import type { ReactNode } from "react";

type PageTitleProps = {
  title: ReactNode;
  action?: ReactNode;
};

/** Phone page title under the shared header on tab pages; scrolls away with the page. Desktop titles live in TopBar. */
export function PageTitle({ title, action }: PageTitleProps) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3 pb-2 lg:hidden">
      {typeof title === "string" ? <h1 className="text-page">{title}</h1> : title}
      {/* Quiet icon actions are pulled right so the glyph lines up with the page edge, like Back on the left. */}
      {action ? <div className="-mr-3.5 flex-none">{action}</div> : null}
    </div>
  );
}
