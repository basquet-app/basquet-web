"use client";

import { usePathname } from "next/navigation";
import { GiftButton } from "@/features/gifts/GiftButton";

// Sidebar nudge to send a gift; hidden on the Gifts page, which already leads with it.
export function GiftPromo() {
  const pathname = usePathname();
  if (pathname.startsWith("/gifts")) return null;
  return (
    <div className="glass glass-rim flex flex-col gap-2.5 rounded-md p-4">
      <span className="text-lead font-semibold">Gift your first basket</span>
      <span className="text-small text-ink-2">Send $5 of any basket. New friends get a wallet when they claim.</span>
      <GiftButton size="sm" variant="secondary">
        Send a gift
      </GiftButton>
    </div>
  );
}
