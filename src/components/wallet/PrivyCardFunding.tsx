"use client";

import { useAddFunds } from "@privy-io/react-auth";
import { Button } from "@/components/ui/Button";
import { PRIVY_APP_ID } from "@/constants/env";

// USDC on Base, as Privy's funding flow names it: a CAIP-2 chain and the token contract.
const DESTINATION = { chain: "eip155:8453", asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" } as const;
// MoonPay's minimum is about 16.44 USDC (seen from the UAE), so the flow opens above it rather than on an error.
const START_AMOUNT = "20";

// beforeOpen closes our own dialog first, since its focus trap would sit on top of Privy's window.
type PrivyCardFundingProps = { wallet: string | null; beforeOpen: () => void; onStarted: () => void };

// Buy USDC with a card, Apple Pay or Google Pay through the onramps enabled in the Privy Dashboard (Stripe, MoonPay).
export function PrivyCardFunding(props: PrivyCardFundingProps) {
  // Without Privy (local dev with no keys) there's no provider for the hook, so there's no button either.
  return PRIVY_APP_ID && props.wallet ? <CardFundingButton {...props} wallet={props.wallet} /> : null;
}

function CardFundingButton({ wallet, beforeOpen, onStarted }: PrivyCardFundingProps & { wallet: string }) {
  const { addFunds } = useAddFunds();
  // Closing the flow rejects too, so only a submitted payment is worth saying anything about.
  const open = () => {
    beforeOpen();
    return addFunds({ destination: { address: wallet, ...DESTINATION }, fiat: { defaultAmount: START_AMOUNT } })
      .then((result) => (result.method === "fiat" ? onStarted() : undefined))
      .catch(() => undefined);
  };
  return (
    <div className="flex w-full flex-col gap-2">
      <Button size="lg" block icon="card" onClick={open}>
        Buy with card or Apple Pay
      </Button>
      <p className="text-center text-small text-ink-3">From about $20, paid through MoonPay or Stripe, who may ask to verify you. Not in every country yet.</p>
    </div>
  );
}
