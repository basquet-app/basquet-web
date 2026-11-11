import type { SentGift } from "@/types/gift";
import { CopyGiftLink } from "./CopyGiftLink";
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
          headline={g.to.handle ? `You sent ${g.to.name.split(" ")[0]}` : "You sent a gift link"}
          basketName={g.basketName}
          items={g.items}
          when={g.when}
          amount={g.amount}
          value={g.status === "claimed" ? g.value : undefined}
          pendingNote={g.expiresIn ? `Waiting · ${g.expiresIn} left` : "Waiting"}
          action={g.status === "pending" ? <CopyGiftLink code={g.code} /> : null}
        />
      ))}
    </ul>
  );
}
