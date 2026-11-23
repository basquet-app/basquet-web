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
// The approval screen before Basquet's key is added to a wallet. "can" and "never" must match the Privy trading policy
// (basquet-backend src/chain/privy-policy.ts): swaps and approvals on Aerodrome's routers, USDC sends capped per transaction,
// Base only, no ETH. Don't promise anything the policy doesn't enforce.
export const TRADING_OFF = {
  action: "Allow trading",
  title: "Allow Basquet to trade for you",
  detail: "Your wallet stays yours. This one-time approval lets Basquet send the trades you ask for from your wallet, including recurring buys and gifts that run while the app is closed.",
  can: ["Buy and sell stocks on Aerodrome, the exchange your baskets trade on", "Send USDC when you withdraw, send a gift or pay a creator fee, up to $10,000 at a time"],
  never: ["Move your ETH", "Let any other app spend your tokens", "Do anything on a network other than Base"],
  note: "Basquet only trades when you place an order or set up a recurring buy or gift.",
  failed: "Couldn’t turn on trading. Try again.",
  noWallet: "Your wallet is still being set up. Try again in a moment.",
};

// Activity detail: under a pending order, and under a withdrawal.
export const PRICE_PENDING_NOTE = "Prices come from live market quotes when your order runs, so it can fill slightly above or below what you saw, within a set limit.";
export const WITHDRAWAL_NOTE = "Transfers on Base can’t be reversed. Check the address with the wallet or exchange that owns it.";
