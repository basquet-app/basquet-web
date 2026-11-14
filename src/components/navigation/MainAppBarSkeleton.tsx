import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { AppBar } from "./AppBar";

type MainAppBarSkeletonProps = {
  title?: string;
  action?: ReactNode;
  flush?: boolean;
};

// MainAppBar while the page loads: the page name (or logo) for real, then search, the bell and your avatar as placeholders.
export function MainAppBarSkeleton({ title, action, flush }: MainAppBarSkeletonProps) {
  return (
    <AppBar
      flush={flush}
      left={
        title ? (
          <h1 className="truncate text-title">{title}</h1>
        ) : (
          <Link href="/" aria-label="Home" className="rounded-sm focus-ring">
            <Logo size="md" />
          </Link>
        )
      }
      right={
        <div className="flex flex-none items-center gap-2">
          {action}
          <ButtonSkeleton size="sm" icon />
          <ButtonSkeleton size="sm" icon />
          <AvatarSkeleton />
        </div>
      }
    />
  );
}
