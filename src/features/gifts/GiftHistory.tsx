"use client";

import { EmptyNote } from "@/components/data-display/EmptyNote";
import { useState } from "react";
import { TextTabs } from "@/components/forms/TextTabs";
import type { ReceivedGift, SentGift } from "@/types/gift";
import { ReceivedGifts } from "./ReceivedGifts";
import { SentGifts } from "./SentGifts";

const TABS = ["received", "sent"] as const;

type GiftHistoryProps = {
  sent: SentGift[];
  received: ReceivedGift[];
};

// Sent and received gifts under text tabs; opens on Received when something is waiting to be claimed.
export function GiftHistory({ sent, received }: GiftHistoryProps) {
  const waiting = received.filter((g) => g.status === "ready").length;
  const [tab, setTab] = useState<"received" | "sent">(waiting ? "received" : "sent");
  return (
    <section className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-title">Gift history</h2>
        <TextTabs label="Gift history" tabs={TABS} value={tab} onChange={setTab} />
      </div>
      {(tab === "received" ? received : sent).length ? null : (
        <EmptyNote
          icon="gift"
          title={tab === "received" ? "No gifts received yet" : "No gifts sent yet"}
          description={tab === "received" ? "When someone sends you a basket, you claim it here." : "Gifts you send show up here until they are claimed."}
        />
      )}
      {tab === "received" ? <ReceivedGifts gifts={received} /> : <SentGifts gifts={sent} />}
    </section>
  );
}
