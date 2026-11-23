import type { ActivityItem } from "@/types/portfolio";
import { ReceivedDetail } from "./TransferDetail";

const SOURCE = { card: "Card", wallet: "Wallet" } as const;

// USDC that came in, by card or from a wallet.
export function DepositDetail({ item }: { item: ActivityItem }) {
  return <ReceivedDetail item={item} icon={item.icon} line="Deposited USDC" from={item.source ? SOURCE[item.source] : ""} />;
}

// A creator fee you earned when someone bought your basket; who bought stays private.
export function EarningDetail({ item }: { item: ActivityItem }) {
  const note = "You earn this share each time someone else buys a basket you made. It’s in your cash balance.";
  return <ReceivedDetail item={item} icon="sparkle" line="Creator fee" from={item.title.replace(/^Earned from /, "")} note={note} />;
}
