"use client";

import Link from "next/link";
import { BasketFan } from "@/components/market/BasketMark";
import { Spheres } from "@/components/market/Spheres";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/constants/icons";
import { SignInButton } from "@/features/auth/SignInButton";
import { BuyButton } from "@/features/trading/BuyButton";
import { formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";

// The smallest buy that gets a basket in your hands.
export const START_AMOUNT = 5;

const PERKS: [IconName, string][] = [
  ["zap", "Gas-free"],
  ["check", "Sell any time"],
];

// On Home until you own a basket: one tap opens Buy for the featured basket with $5 filled in. Signed out, it signs you in first.
export function StartCard({ basket, guest }: { basket: Basket; guest: boolean }) {
  const start = formatUsdShort(START_AMOUNT);
  const count = basket.allocation.length;
  return (
    <section className="balance-figure grid items-center gap-6 md:grid-cols-[1fr_auto] md:gap-10">
      <div className="flex flex-col gap-5">
        <Link href={`/baskets/${basket.id}`} className="flex items-center gap-2.5 self-start rounded-full bg-canvas/50 py-1 pr-3.5 pl-1 shadow-hairline transition-colors hover:bg-canvas/80 focus-ring">
          <Spheres items={basket.allocation.slice(0, 3)} size={24} />
          <span className="text-small font-medium text-ink-2">
            Basket of the week · <span className="font-semibold text-ink">{basket.name}</span>
          </span>
        </Link>
        <div className="flex flex-col gap-2">
          <h2 className="text-heading text-balance">
            Own {count} stocks for <span className="text-lime">{start}</span>
          </h2>
          <p className="max-w-110 text-control text-ink-2">A small piece of every stock in {basket.name}, bought in one tap.</p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {PERKS.map(([icon, label]) => (
            <li key={label} className="flex items-center gap-1.5 rounded-full bg-lime/10 py-1 pr-3 pl-2 text-small font-medium text-lime">
              <Icon name={icon} size={14} />
              {label}
            </li>
          ))}
        </ul>
        {guest ? (
          <SignInButton size="lg" className="self-start">Sign in to start</SignInButton>
        ) : (
          <BuyButton basketId={basket.id} amount={START_AMOUNT} size="lg" className="self-start">
            Buy {start} of {basket.name}
          </BuyButton>
        )}
      </div>
      <span className="hidden pr-4 md:block">
        <BasketFan items={basket.allocation} />
      </span>
    </section>
  );
}
