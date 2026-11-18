import { api } from "@/api/browser";
import { isStatus } from "@/api/client";
import { toMoney } from "@/api/mappers";

export type Eligibility = "eligible" | "not_eligible" | "unavailable";

export function saveProfile(changes: { name?: string; handle?: string; alerts?: boolean; notifications?: Record<string, boolean> }) {
  return api("/me", { method: "PATCH", body: changes });
}

// A small square JPEG as a data URL (see squarePhoto); the backend stores it and puts its address on the profile.
export function uploadPhoto(image: string) {
  return api<{ avatar: string }>("/me/avatar", { method: "PUT", body: { image } });
}

// Hackathon rule: no trading for US persons. The backend decides; a 404 means it can't check yet.
export async function confirmEligibility(country: string, notUsPerson: boolean): Promise<Eligibility> {
  try {
    await api("/me/eligibility", { method: "POST", body: { country, notUsPerson } });
    return "eligible";
  } catch (error) {
    if (isStatus(error, 403)) return "not_eligible";
    if (isStatus(error, 404)) return "unavailable";
    throw error;
  }
}

// The backend reads the linked X account from Privy, never from the request.
export function syncX() {
  return api("/me/x/sync", { method: "POST" });
}

export function forgetX() {
  return api("/me/x", { method: "DELETE" });
}

// Your spendable cash, read by sheets that pay from it (a gift) when they open.
export async function cashBalance() {
  const { user } = await api<{ user: { cash: string } }>("/me");
  return toMoney(user.cash);
}
