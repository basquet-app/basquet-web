import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TwoColumnProps = {
  main: ReactNode;
  rail: ReactNode;
  railWidth?: "xs" | "sm" | "md" | "lg";
  mobileRail?: "first" | "last" | "hidden";
  /** The side column stays in view while the main column scrolls (on by default). */
  stickyRail?: boolean;
  /** Wider gaps between the columns and between rail sections. */
  airy?: boolean;
  className?: string;
};

const RAILS = {
  xs: "xl:grid-cols-rail-xs",
  sm: "xl:grid-cols-rail-sm",
  md: "xl:grid-cols-rail-md",
  lg: "xl:grid-cols-rail-lg",
};

const MOBILE_RAIL = {
  first: "max-lg:order-first",
  last: "",
  hidden: "max-lg:hidden",
};

export function TwoColumn({ main, rail, railWidth = "sm", mobileRail = "last", stickyRail = true, airy, className }: TwoColumnProps) {
  return (
    <div className={cn("grid items-start gap-5 lg:gap-6", airy && "xl:gap-x-12", RAILS[railWidth], className)}>
      <div className="flex min-w-0 flex-col gap-5 lg:gap-6">{main}</div>
      <div className={cn("flex min-w-0 flex-col gap-5 lg:gap-6", airy && "lg:gap-10", MOBILE_RAIL[mobileRail], stickyRail && "xl:sticky xl:top-24")}>{rail}</div>
    </div>
  );
}
