import type { ReactNode } from "react";

type AppBarProps = {
  left?: ReactNode;
  title?: ReactNode;
  right?: ReactNode;
};

/** Phone top bar: stays pinned while the page scrolls, fading the content under it, like an app. */
export function AppBar({ left, title, right }: AppBarProps) {
  return (
    <div className="sticky-fade sticky top-0 z-20 -mx-4 flex min-h-12 items-center justify-between gap-3 px-4 pt-3 pb-3 sm:-mx-6 sm:px-6 lg:hidden">
      {left ?? <span className="size-11 flex-none" />}
      {title != null ? <div className="min-w-0 flex-1 truncate text-center text-lead font-semibold">{title}</div> : null}
      {right ?? <span className="size-11 flex-none" />}
    </div>
  );
}
