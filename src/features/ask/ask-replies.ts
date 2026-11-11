import type { Cadence } from "@/api/types";

export type AskPlan = { basketId: string; amount: number; cadence: Cadence };

export type AskMessage = {
  id: string;
  role: "user" | "assistant";
  /** Assistant answers lead with one bold sentence, then a few points; paragraphs become the "Show more" detail. */
  takeaway?: string;
  points?: string[];
  paragraphs: string[];
  /** A recurring buy Ask proposes, shown as a card the user can confirm. */
  plan?: AskPlan;
  /** Basket ids to show side by side under the reply. */
  compare?: [string, string];
};

export type RecentChat = { id: string; title: string; when: string };

export const ASK_SUGGESTIONS = ["What’s inside Big Tech Seven?", "How do gifts work?", "Explain tokenized stocks"];

// What the model sees of each message: the text, as one block.
export function toAskContent(m: AskMessage) {
  return [m.takeaway, ...(m.points ?? []), ...m.paragraphs].filter(Boolean).join("\n");
}
