import { api } from "@/api/browser";
import { isStatus, newIdempotencyKey } from "@/api/client";
import { toAmount } from "@/api/mappers";
import { APP_ENV } from "@/constants/env";

export type Funding = { kind: "onramp"; url: string } | { kind: "dev" };

// Coinbase Onramp when the backend has keys; otherwise (404 or 503) local test funds. Production never falls back:
// "added" there has to mean real money.
export async function addFunds(amount: number): Promise<Funding> {
  try {
    const { url } = await api<{ url: string }>("/onramp/session", { method: "POST", body: { amount: toAmount(amount) } });
    return { kind: "onramp", url };
  } catch (error) {
    if (!isStatus(error, 404, 503)) throw error;
    if (APP_ENV === "production") throw new Error("Adding funds isn’t available yet. Try again soon.");
  }
  const key = newIdempotencyKey();
  await api("/dev/deposits", { method: "POST", body: { amount: toAmount(amount), reference: `web-${key}` }, idempotencyKey: key });
  return { kind: "dev" };
}

export type CardLimit = { available: boolean; maxUsd: number };

// What the card checkout accepts right now; Coinbase's trial mode caps each purchase.
export const cardLimit = () => api<CardLimit>("/onramp/limits");
