export const ASK_NOTE = "Ask can be wrong. Not financial advice.";
// One setting, changed together with the domain.
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "help@basquet.trade";
export const RANGES = ["1M", "6M", "1Y", "ALL"] as const;
export const HIDDEN_AMOUNT = "******";

// Stocks Maxxing rule: tokenized stocks are only for eligible people outside the US.
export const NOT_ELIGIBLE = {
  title: "Trading isn’t available for your account",
  description: "We can’t offer buying, selling or gifts to US persons. You can still browse baskets, follow people and post.",
};

// Shown in place of the trade button until the person approves Basquet's key on their wallet.
export const TRADING_OFF = {
  action: "Turn on trading",
  detail: "A one-time approval so we can place the trades you ask for. The wallet stays yours.",
  failed: "Couldn’t turn on trading. Try again.",
  noWallet: "Your wallet is still being set up. Try again in a moment.",
};

// Activity detail: under a pending order, and under a withdrawal.
export const PRICE_PENDING_NOTE = "Prices come from live market quotes when your order runs, so it can fill slightly above or below what you saw, within a set limit.";
export const WITHDRAWAL_NOTE = "Transfers on Base can’t be reversed. Check the address with the wallet or exchange that owns it.";
