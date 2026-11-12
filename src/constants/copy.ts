export const ASK_NOTE = "Ask can be wrong. Not financial advice.";
// One setting, changed together with the domain. The default is a placeholder on a domain we don't own yet: set this before launch.
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "help@basquet.app";
export const RANGES = ["1M", "6M", "1Y", "ALL"] as const;
export const HIDDEN_AMOUNT = "******";

// Stocks Maxxing rule: tokenized stocks are only for eligible people outside the US.
export const NOT_ELIGIBLE = {
  title: "Trading isn’t available for your account",
  description: "Basquet’s tokenized stocks are only for people outside the US. You can still browse, follow and post.",
};

// Shown in place of the trade button until the person approves Basquet's key on their wallet.
export const TRADING_OFF = {
  action: "Turn on trading",
  detail: "One-time approval so Basquet can place the trades you ask for. You stay the owner of your wallet.",
  failed: "Couldn’t turn on trading. Try again.",
  noWallet: "Your wallet is still being set up. Try again in a moment.",
};
