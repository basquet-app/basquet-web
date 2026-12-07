import { SUPPORT_EMAIL } from "./copy";

export const DELETE_WORD = "DELETE";

export const DELETE_REMOVES = ["Your profile, name, username and photo", "Your posts and reactions", "Who you follow and who follows you", "Your Ask chats"];
export const DELETE_KEEPS = "Records of your trades, deposits and gifts stay, because the law requires us to keep them.";

// What each 409 reason means for the person, and what to do about it.
export const DELETE_BLOCKERS: Record<string, string> = {
  holdings: "Sell your baskets. Open Portfolio and sell everything you hold.",
  pending_orders: "Wait for your order to finish. It usually takes a few seconds.",
  pending_gifts: "Your sent gift is still waiting to be claimed. It comes back to you if nobody claims it in 30 days.",
  cash: `You still have cash in your balance. Cash withdrawal isn’t available yet, so email ${SUPPORT_EMAIL} and we’ll help.`,
};

export const DELETE_UNAVAILABLE = `Account deletion isn’t available yet. Email ${SUPPORT_EMAIL} and we’ll do it for you.`;
