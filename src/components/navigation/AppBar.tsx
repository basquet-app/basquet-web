import type { ReactNode } from "react";

type AppBarProps = {
  left?: ReactNode;
  title?: ReactNode;
  right?: ReactNode;
};

export function AppBar({ left, title, right }: AppBarProps) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-3 pt-3 lg:hidden">
      {left ?? <span className="size-11 flex-none" />}
      {title != null ? <div className="min-w-0 flex-1 truncate text-center text-lead font-semibold">{title}</div> : null}
      {right ?? <span className="size-11 flex-none" />}
    </div>
  );
}
