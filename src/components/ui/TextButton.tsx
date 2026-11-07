import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// Button that looks like TextLink: no padding or fill, only the text colour changes.
export function TextButton({ className, type = "button", ...rest }: ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={cn("rounded-sm text-control font-medium whitespace-nowrap text-ink-2 transition-colors not-disabled:hover:text-ink focus-ring disabled:cursor-not-allowed disabled:text-ink-3", className)}
      {...rest}
    />
  );
}
