import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TwoColumnProps = {
  main: ReactNode;
  rail: ReactNode;
  railWidth?: "xs" | "sm" | "md" | "lg";
  mobileRail?: "first" | "last" | "hidden";
  stickyRail?: boolean;
  /** Wider gaps between the columns and between rail sections. */
  airy?: boolean;
  /** Stretch the rail to the main column's height so a child with xl:mt-auto sits at the bottom. */
  stretchRail?: boolean;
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

export function TwoColumn({ main, rail, railWidth = "sm", mobileRail = "last", stickyRail, airy, stretchRail, className }: TwoColumnProps) {
  return (
    <div className={cn("grid items-start gap-5 lg:gap-6", airy && "xl:gap-x-12", RAILS[railWidth], className)}>
      <div className="flex min-w-0 flex-col gap-5 lg:gap-6">{main}</div>
      <div className={cn("flex min-w-0 flex-col gap-5 lg:gap-6", airy && "lg:gap-10", MOBILE_RAIL[mobileRail], stickyRail && "xl:sticky xl:top-24", stretchRail && "xl:self-stretch")}>{rail}</div>
    </div>
  );
}
