import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TwoColumnProps = {
  main: ReactNode;
  rail: ReactNode;
  mobileRail?: "first" | "last" | "hidden";
  /** The side column stays in view while the main column scrolls (on by default), stuck right under the 88px top bar so it never shifts. */
  stickyRail?: boolean;
  /** Wider gaps between the columns and between rail sections (on by default, so every page matches). */
  airy?: boolean;
  className?: string;
};

const MOBILE_RAIL = {
  first: "max-lg:order-first",
  last: "",
  hidden: "max-lg:hidden",
};

export function TwoColumn({ main, rail, mobileRail = "last", stickyRail = true, airy = true, className }: TwoColumnProps) {
  return (
    <div className={cn("grid items-start gap-5 lg:gap-6", airy && "xl:gap-x-8 2xl:gap-x-10", "xl:grid-cols-rail", className)}>
      <div className="flex min-w-0 flex-col gap-5 lg:gap-6">{main}</div>
      <div className={cn("flex min-w-0 flex-col gap-5 lg:gap-6", airy && "lg:gap-8", MOBILE_RAIL[mobileRail], stickyRail && "xl:sticky xl:top-32")}>{rail}</div>
    </div>
  );
}
