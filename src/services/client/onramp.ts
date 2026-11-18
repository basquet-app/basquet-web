import { api } from "@/api/browser";
import { ApiError } from "@/api/client";
import { toAmount } from "@/api/mappers";

export type OnrampLimits = { available: boolean; maxUsd: number };

const QUICK = [5, 25, 50, 100];
let limits: Promise<OnrampLimits> | null = null;

// Public and the same for everyone, so one read per page load; a failed read is tried again next time.
export function onrampLimits(): Promise<OnrampLimits> {
  limits ??= api<OnrampLimits>("/onramp/limits").catch(() => {
    limits = null;
    return { available: false, maxUsd: 0 };
  });
  return limits;
}

// Quick amounts the card checkout will accept; Coinbase's trial caps each purchase, so only the ones under the cap show.
export const onrampQuick = (maxUsd: number) => {
  const fits = QUICK.filter((q) => q <= maxUsd);
  return fits.length ? fits : maxUsd > 0 ? [maxUsd] : [];
};

// Coinbase's hosted checkout for USDC on Base into the person's own wallet; the backend picks the wallet, never the page.
export async function startOnramp(amount: number) {
  return (await api<{ url: string }>("/onramp/session", { method: "POST", body: { amount: toAmount(amount) } })).url;
}

// The backend's own words where they help the person (over the limit, no wallet yet), one calm line otherwise.
export function onrampError(error: unknown) {
  if (error instanceof ApiError && (error.code === "above_maximum" || error.code === "no_wallet")) return error.message;
  if (error instanceof ApiError && error.code === "onramp_unavailable") return "Adding funds by card isn’t available right now.";
  return "Couldn’t start adding funds. Try again in a moment.";
}
