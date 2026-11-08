import type { ReactNode } from "react";

type PageTitleProps = {
  title: ReactNode;
  action?: ReactNode;
};

/** Phone page title under the shared header on tab pages; scrolls away with the page. Desktop titles live in TopBar. */
export function PageTitle({ title, action }: PageTitleProps) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3 lg:hidden">
      {typeof title === "string" ? <h1 className="text-page">{title}</h1> : title}
      {action}
    </div>
  );
}
