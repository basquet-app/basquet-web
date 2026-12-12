"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { TextField } from "@/components/forms/TextField";
import { GIFT_AMOUNTS } from "@/constants/gifts";
import { formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import { GiftBasketRow } from "./GiftBasketRow";
import { PeopleSuggest } from "./PeopleSuggest";
import { useGiftBalance } from "./useGiftBalance";
import { useSendGift, type SentSummary } from "./useSendGift";

type GiftFormProps = {
  baskets: Basket[];
  initialBasketId?: string;
  initialTo?: string;
  initialMessage?: string;
  onSent: (summary: SentSummary) => void;
};

// Modal body: pick a basket and amount, say who it's for, send.
export function GiftForm({ baskets, initialBasketId, initialTo = "", initialMessage = "", onSent }: GiftFormProps) {
  const [basketId, setBasketId] = useState(initialBasketId);
  const [amount, setAmount] = useState(25);
  const [to, setTo] = useState(initialTo);
  const [message, setMessage] = useState(initialMessage);
  const { sending, send, toError } = useSendGift(onSent);
  const basket = baskets.find((b) => b.id === basketId) ?? baskets[0];
  const error = toError(to);
  const balance = useGiftBalance(setAmount);
  // Unknown balance (the read failed) doesn't block sending; the backend still refuses a gift your cash can't cover.
  const short = balance !== null && amount > balance;
  const ready = Boolean(basket) && !error && !short;

  return (
    <div className="flex w-full flex-col gap-5">
      <header className="pr-12">
        <p className="text-caption font-semibold tracking-label text-lime uppercase">Gift</p>
        <h2 className="mt-1.5 text-title">Send a basket</h2>
      </header>
      <div role="radiogroup" aria-label="Basket" className="-mx-2 flex flex-col">
        {baskets.map((b) => (
          <GiftBasketRow key={b.id} basket={b} selected={b.id === basket?.id} onSelect={() => setBasketId(b.id)} />
        ))}
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Amount">
        {GIFT_AMOUNTS.map((v) => (
          <Chip key={v} pressed={v === amount} onClick={() => setAmount(v)}>
            ${v}
          </Chip>
        ))}
      </div>
      <TextField label="To" placeholder="@username or email" value={to} error={error} onChange={(e) => setTo(e.target.value)} hint="Leave it empty to get a link. Anyone who has the link can claim it." />
      <PeopleSuggest query={to} onPick={(p) => setTo(`@${p.handle}`)} />
      <TextField label="Message (optional)" placeholder="A note for them" value={message} onChange={(e) => setMessage(e.target.value)} />
      <footer className="flex flex-col gap-3">
        <span className="text-small text-ink-2">
          {short ? (
            <span className="text-down">More than your {formatUsdShort(balance ?? 0)} balance</span>
          ) : (
            <>
              Paid from your {balance === null ? "" : `${formatUsdShort(balance)} `}balance. <span className="font-semibold text-ink">No network fees.</span>
            </>
          )}
        </span>
        <Button block className="h-auto min-h-12 py-2 whitespace-normal wrap-anywhere" icon="gift" disabled={!ready} loading={sending} onClick={() => send({ basketId: basket.id, basketName: basket.name, amount, to, message })}>
          {to.trim() ? `Send ${formatUsdShort(amount)} to ${to.trim()}` : `Create ${formatUsdShort(amount)} link`}
        </Button>
      </footer>
      <p className="-mt-2 text-caption text-ink-3">Not claimed in 30 days? It comes back to you.</p>
    </div>
  );
}
