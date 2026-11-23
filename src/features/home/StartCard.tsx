"use client";

import { Spheres } from "@/components/market/Spheres";
import { SignInButton } from "@/features/auth/SignInButton";
import { BuyButton } from "@/features/trading/BuyButton";
import { formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";

// The smallest buy that gets a basket in your hands.
export const START_AMOUNT = 5;

// On Home until you own a basket: one tap opens Buy for the featured basket with $5 filled in. Signed out, it signs you in first.
export function StartCard({ basket, guest }: { basket: Basket; guest: boolean }) {
  const start = formatUsdShort(START_AMOUNT);
  return (
    <section className="glass glass-rim flex flex-col gap-4 rounded-lg p-5">
      <Spheres items={basket.allocation.slice(0, 4)} size={32} />
      <div className="flex flex-col gap-1">
        <h2 className="text-title">Start with {start}</h2>
        <p className="text-control text-ink-2">
          Buy a small piece of {basket.allocation.length} stocks in {basket.name}. No network fees, and you can sell any time.
        </p>
      </div>
      {guest ? (
        <SignInButton className="self-start">Sign in to start</SignInButton>
      ) : (
        <BuyButton basketId={basket.id} amount={START_AMOUNT} className="self-start">
          Buy {start} of {basket.name}
        </BuyButton>
      )}
    </section>
  );
}
