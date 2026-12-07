"use client";

import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";

// Sidebar nudge toward the Gifts page; hidden there, since that page already leads with sending one.
export function GiftPromo() {
  const pathname = usePathname();
  if (pathname.startsWith("/gifts")) return null;
  return (
    <div className="glass glass-rim flex flex-col gap-2.5 rounded-md p-4">
      <span className="text-lead font-semibold">Gift a basket</span>
      <span className="text-small text-ink-2">Send $5 of any basket. New friends get a wallet when they claim.</span>
      <ButtonLink href="/gifts" size="sm" variant="secondary" icon="gift">
        Send a gift
      </ButtonLink>
    </div>
  );
}
