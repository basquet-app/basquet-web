"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { useBlocked, useSignedIn } from "@/hooks/useSignedIn";

// The trade button for people who can trade; a sign-in link for guests, and the reason for people who can't.
export function TradeGate({ children }: { children: ReactNode }) {
  const signedIn = useSignedIn();
  const blocked = useBlocked();
  const pathname = usePathname();
  if (!signedIn) return <ButtonLink href={`/sign-in?next=${encodeURIComponent(pathname)}`} size="lg" block>Sign in to buy</ButtonLink>;
  if (blocked) return <p className="rounded-sm bg-glass-2 px-3.5 py-3 text-center text-small text-ink-2">{NOT_ELIGIBLE.title}</p>;
  return children;
}
