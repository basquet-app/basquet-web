"use client";

import { SignInButton } from "@/features/auth/SignInButton";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useSignedIn } from "@/hooks/useSignedIn";
import { NotificationsLink } from "@/components/notifications/NotificationsLink";
import { AppBar } from "./AppBar";
import { AskButton } from "./AskButton";
import { SearchButton } from "./SearchButton";

type MainAppBarProps = {
  /** The page name in place of the logo; Home leaves it out and shows the logo. */
  title?: string;
  /** The page's own icon (share, new), shown before search. */
  action?: ReactNode;
  /** Set when a sticky toolbar sits right below, so only that toolbar fades. */
  flush?: boolean;
};

// Phone header on tab pages: one bar with the page name (or the logo on Home), Ask, search and the avatar for the Menu.
export function MainAppBar({ title, action, flush }: MainAppBarProps) {
  const me = useCurrentUser();
  const signedIn = useSignedIn();
  return (
    <AppBar
      flush={flush}
      left={
        title ? (
          <h1 className="truncate text-title">{title}</h1>
        ) : (
          <Link href="/" aria-label="Home" className="rounded-sm focus-ring">
            <Logo size="md" className="max-[380px]:[&>span]:text-section max-[380px]:[&>svg]:size-6 max-[345px]:[&>span]:hidden" />
          </Link>
        )
      }
      right={
        <div className="flex flex-none items-center gap-2 max-[380px]:gap-1.5">
          {action}
          {/* Ask, search, the bell and the avatar. Same 36px as the avatar. */}
          <AskButton />
          <SearchButton size="sm" />
          <NotificationsLink />
          {signedIn ? (
            <Link href="/menu" aria-label="Menu" className="rounded-full focus-ring">
              <Avatar name={me.name} src={me.avatar} />
            </Link>
          ) : (
            <SignInButton size="sm" />
          )}
        </div>
      }
    />
  );
}
