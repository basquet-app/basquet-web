"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { GiftBox } from "@/components/brand/GiftBox";

// Sidebar nudge toward the Gifts page; hidden there, since that page already leads with sending one.
export function GiftPromo() {
  const pathname = usePathname();
  if (pathname.startsWith("/gifts")) return null;
  return (
    <Link href="/gifts" aria-label="Send a gift" className="gift-promo focus-ring">
      <GiftBox />
      <span className="text-lead font-semibold">Gift a basket</span>
      <span className="max-w-[80%] text-small text-ink-2">Send $5 of any basket to a friend.</span>
      <span className="mt-2 inline-flex items-center gap-2 text-small font-semibold text-accent">
        Send a gift <Icon name="arrow-up-right" size={15} />
      </span>
    </Link>
  );
}
