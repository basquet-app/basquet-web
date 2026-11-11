import { api } from "@/api/browser";
import { isStatus, newIdempotencyKey } from "@/api/client";
import { toAmount } from "@/api/mappers";

export type Funding = { kind: "onramp"; url: string } | { kind: "dev" };

// Coinbase Onramp when the backend has keys; otherwise (404 or 503) local test funds, which the backend refuses in production.
export async function addFunds(amount: number): Promise<Funding> {
  try {
    const { url } = await api<{ url: string }>("/onramp/session", { method: "POST", body: { amount: toAmount(amount) } });
    return { kind: "onramp", url };
  } catch (error) {
    if (!isStatus(error, 404, 503)) throw error;
  }
  const key = newIdempotencyKey();
  await api("/dev/deposits", { method: "POST", body: { amount: toAmount(amount), reference: `web-${key}` }, idempotencyKey: key });
  return { kind: "dev" };
}
