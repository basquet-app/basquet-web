import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function TextLink({ className, ...rest }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn("rounded-sm text-control font-medium whitespace-nowrap text-ink-2 transition-colors hover:text-ink focus-ring", className)}
      {...rest}
    />
  );
}
