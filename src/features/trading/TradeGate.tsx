"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { useBlocked, useSignedIn, useTradingOff } from "@/hooks/useSignedIn";
import { TurnOnTrading } from "./TurnOnTrading";

// The trade button for people who can trade; a sign-in link for guests, the reason for people who can't, and a one-time
// "Turn on trading" approval before the first real trade.
export function TradeGate({ children }: { children: ReactNode }) {
  const signedIn = useSignedIn();
  const blocked = useBlocked();
  const tradingOff = useTradingOff();
  const pathname = usePathname();
  if (!signedIn) return <ButtonLink href={`/sign-in?next=${encodeURIComponent(pathname)}`} size="lg" block>Sign in to buy</ButtonLink>;
  if (blocked) return <p className="rounded-sm bg-glass-2 px-3.5 py-3 text-center text-small text-ink-2">{NOT_ELIGIBLE.title}</p>;
  if (tradingOff) return <TurnOnTrading wallet={tradingOff.wallet} />;
  return children;
}
