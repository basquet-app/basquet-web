import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SearchBox } from "./SearchBox";
import { TopBarAction } from "./TopBarAction";
import { NotificationsMenu } from "@/components/notifications/NotificationsMenu";

type TopBarProps = {
  title: ReactNode;
  action?: ReactNode;
  /** Set when a sticky toolbar sits right below, so only that toolbar fades. */
  flush?: boolean;
};

/** The desktop top bar's frame, shared with its loading skeleton. */
export const TOP_BAR = "sticky top-10 z-20 -mx-8 hidden flex-wrap items-center gap-3 px-8 py-5 lg:flex";

export function TopBar({ title, action, flush }: TopBarProps) {
  return (
    <div className={cn(TOP_BAR, flush ? "bg-canvas" : "sticky-fade")}>
      {typeof title === "string" ? <h1 className="text-heading">{title}</h1> : title}
      <div className="ml-auto w-95">
        <SearchBox />
      </div>
      <NotificationsMenu />
      {action === undefined ? <TopBarAction /> : action}
    </div>
  );
}
