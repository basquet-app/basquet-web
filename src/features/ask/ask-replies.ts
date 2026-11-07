export type AskPlan = { basketId: string; amount: number; cadence: string; firstBuy: string };

export type AskMessage = {
  id: string;
  role: "user" | "assistant";
  paragraphs: string[];
  note?: string;
  /** A recurring buy Ask proposes, shown as a card the user can confirm. */
  plan?: AskPlan;
  /** Basket ids to show side by side under the reply. */
  compare?: [string, string];
};

export type RecentChat = { id: string; title: string; when: string };

// The open chat first, then earlier ones; picking an earlier one starts it fresh.
export const ASK_RECENT: RecentChat[] = [
  { id: "c1", title: "Chip Kings vs Big Tech Seven", when: "Now" },
  { id: "c2", title: "Is AI Picks & Shovels too risky?", when: "Yesterday" },
  { id: "c3", title: "How do gifts work?", when: "Mon" },
  { id: "c4", title: "Explain tokenized stocks", when: "Nov 2" },
];

export const ASK_SUGGESTIONS = ["What’s inside Big Tech Seven?", "Show my returns this month", "Explain tokenized stocks"];

export const ASK_HISTORY: AskMessage[] = [
  { id: "m1", role: "user", paragraphs: ["How is Chip Kings different from Big Tech Seven?"] },
  {
    id: "m2",
    role: "assistant",
    note: "Ask can be wrong. Not financial advice.",
    compare: ["chip-kings", "big-tech-seven"],
    paragraphs: [
      "Chip Kings holds only chip makers, so it rises and falls with one industry. Big Tech Seven spreads across phones, search, cloud, social and cars.",
      "Over the past year Chip Kings returned 38.20% and Big Tech Seven 24.60%, but Chip Kings swung about twice as hard on the way. Many people hold a broad basket first and add a focused one on top.",
    ],
  },
  { id: "m3", role: "user", paragraphs: ["Set up $10 a week into Big Tech Seven"] },
  {
    id: "m4",
    role: "assistant",
    paragraphs: ["Here’s the plan. Confirm it and the first buy goes through on Monday."],
    plan: { basketId: "big-tech-seven", amount: 10, cadence: "every Monday", firstBuy: "Mon, Nov 10" },
  },
];

export function dummyReply(question: string): AskMessage {
  return {
    id: `a-${Date.now()}`,
    role: "assistant",
    note: "Ask can be wrong. Not financial advice.",
    paragraphs: [`Good question. Here’s a short take on “${question}”: this is placeholder data until Ask is connected to the real model.`],
  };
}
