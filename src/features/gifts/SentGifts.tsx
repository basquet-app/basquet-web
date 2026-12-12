import type { SentGift } from "@/types/gift";
import { PendingGiftActions } from "./PendingGiftActions";
import { GiftRow } from "./GiftRow";

type SentGiftsProps = {
  gifts: SentGift[];
};

export function SentGifts({ gifts }: SentGiftsProps) {
  return (
    <ul className="flex flex-col">
      {gifts.map((g) => (
        <GiftRow
          key={g.id}
          person={g.to}
          headline={g.to.handle ? `You sent ${g.to.name.split(" ")[0]}` : g.toEmail ? `You sent ${g.toEmail}` : "You sent a gift link"}
          basketName={g.basketName}
          items={g.items}
          when={g.when}
          txHash={g.txHash}
          amount={g.amount}
          value={g.status === "claimed" ? g.value : undefined}
          pendingNote={g.expiresIn ? `Waiting · ${g.expiresIn} left` : "Waiting"}
          action={g.status === "pending" ? <PendingGiftActions code={g.code} /> : null}
        />
      ))}
    </ul>
  );
}
