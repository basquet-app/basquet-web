"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { TextField } from "@/components/forms/TextField";
import { GIFT_AMOUNTS } from "@/constants/gifts";
import { formatUsdShort } from "@/lib/format";
import { simulateRequest } from "@/lib/simulate";
import type { Basket } from "@/types/basket";
import { GiftBasketRow } from "./GiftBasketRow";

export type SentSummary = { to: string; amount: number; basketName: string };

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
  const [sending, setSending] = useState(false);
  const basket = baskets.find((b) => b.id === basketId) ?? baskets[0];
  const ready = to.trim().length >= 3 && Boolean(basket);

  async function send() {
    setSending(true);
    await simulateRequest();
    setSending(false);
    onSent({ to: to.trim(), amount, basketName: basket.name });
  }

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
      <TextField label="To" placeholder="Email or @handle" value={to} onChange={(e) => setTo(e.target.value)} hint="New to Basquet? The gift invites them." />
      <TextField label="Message" placeholder="Optional" value={message} onChange={(e) => setMessage(e.target.value)} />
      <footer className="flex items-center justify-between gap-3">
        <span className="text-small text-ink-2">
          Paid from your balance · <span className="font-semibold text-ink">No fees</span>
        </span>
        <Button icon="gift" disabled={!ready} loading={sending} onClick={send}>
          Send {formatUsdShort(amount)}
        </Button>
      </footer>
    </div>
  );
}
