import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Wraps an avatar and name so they open that person's profile.
export function PersonLink({ handle, children, className }: { handle: string; children: ReactNode; className?: string }) {
  return (
    <Link href={`/people/${handle}`} className={cn("transition-opacity hover:opacity-80", className)}>
      {children}
    </Link>
  );
}
