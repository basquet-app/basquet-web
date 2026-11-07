import { ToastButton } from "@/components/toasts/ToastButton";
import { atHandle } from "@/lib/identity";
import type { SentGift } from "@/types/gift";
import { GiftRow } from "./GiftRow";

type SentGiftsProps = {
  gifts: SentGift[];
};

export function SentGifts({ gifts }: SentGiftsProps) {
  return (
    <ul className="flex flex-col divide-y divide-line">
      {gifts.map((g) => (
        <GiftRow
          key={g.id}
          person={g.to}
          headline={`You sent ${g.to.name.split(" ")[0]}`}
          basketName={g.basketName}
          items={g.items}
          when={g.when}
          amount={g.amount}
          value={g.status === "claimed" ? g.value : undefined}
          pendingNote={g.expiresIn ? `Waiting · ${g.expiresIn} left` : "Waiting"}
          action={
            g.status === "pending" ? (
              <ToastButton variant="tertiary" size="sm" toast={{ kind: "ok", title: `Reminder sent to ${atHandle(g.to.handle)}` }}>
                Remind
              </ToastButton>
            ) : null
          }
        />
      ))}
    </ul>
  );
}
