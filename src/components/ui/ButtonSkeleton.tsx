import type { ReactNode } from "react";
import { Skeleton } from "@/components/data-display/Skeleton";
import { cn } from "@/lib/cn";
import { buttonBoxClasses, ICON_BOX, type ButtonSize } from "./button-styles";

type ButtonSkeletonProps = {
  size?: ButtonSize;
  /** Leaves room for the button's icon; with no label it is an icon-only circle. */
  icon?: boolean;
  /** A ghost icon button: the full tap box stays empty and only the icon shows as a dot. */
  ghost?: boolean;
  block?: boolean;
  className?: string;
  /** The button's label, invisible, so the pill is exactly as wide. */
  children?: ReactNode;
};

export function ButtonSkeleton({ size = "md", icon, ghost, block, className, children }: ButtonSkeletonProps) {
  const box = buttonBoxClasses({ size, block, iconOnly: (icon || ghost) && children == null });
  if (ghost) {
    return (
      <div aria-hidden className={cn(box, className)}>
        <Skeleton className={cn(ICON_BOX[size], "rounded-full")} />
      </div>
    );
  }
  return (
    <Skeleton className={cn(box, "rounded-full", className)}>
      {icon ? <span className={ICON_BOX[size]} /> : null}
      {children}
    </Skeleton>
  );
}
