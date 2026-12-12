import type { Person } from "./person";
import type { AllocationItem } from "./stock";

export type GiftStatus = "ready" | "pending" | "claimed";

export type Gift = {
  code: string;
  from: string;
  to?: string;
  amount: number;
  basketId: string;
  basketName: string;
  message?: string;
  status: "ready" | "claimed" | "expired" | "returned" | "cancelled";
};

export type SentGift = {
  id: string;
  code: string;
  to: Person;
  /** Set for a gift sent to an email address. */
  toEmail?: string;
  amount: number;
  basketName: string;
  status: Exclude<GiftStatus, "ready">;
  when: string;
  txHash?: string;
  /** Time left to claim, for gifts still waiting. */
  expiresIn?: string;
  /** What the gift is worth today, once claimed. */
  value?: number;
  items?: AllocationItem[];
};

export type ReceivedGift = {
  id: string;
  code: string;
  from: Person;
  amount: number;
  basketName: string;
  status: "ready" | "claimed";
  when: string;
  txHash?: string;
  message?: string;
  /** What the gift is worth today, once claimed. */
  value?: number;
  items?: AllocationItem[];
};
