"use client";

import { useState } from "react";
import { PRESSABLE } from "@/components/ui/motion";
import { cn } from "@/lib/cn";
import { toggleReaction, totalReactions } from "@/lib/reactions";
import type { Reaction } from "@/types/social";
import { ReactionPicker } from "./ReactionPicker";

type ReactionsProps = {
  initial: Reaction[];
};

// One pill with the most used emoji and the total; tapping it toggles the most used one. More reactions sit behind the picker.
export function Reactions({ initial }: ReactionsProps) {
  const [reactions, setReactions] = useState(initial);
  const react = (emoji: string, label: string) => setReactions((list) => toggleReaction(list, emoji, label));
  const ranked = [...reactions].sort((a, b) => b.count - a.count);
  const top = ranked[0];
  const mine = reactions.some((r) => r.mine);
  const breakdown = ranked.map((r) => `${r.label} ${r.count}`).join(", ");
  return (
    <div className="relative flex items-center gap-2">
      {top ? (
        <button
          type="button"
          aria-pressed={Boolean(top.mine)}
          aria-label={`${breakdown}. React with ${top.label}`}
          title={breakdown}
          onClick={() => react(top.emoji, top.label)}
          className={cn(
            "inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-small font-semibold tabular-nums focus-ring",
            PRESSABLE,
            mine ? "bg-lime text-on-lime" : "bg-glass text-ink-2 hover:bg-glass-2 hover:text-ink",
          )}
        >
<span aria-hidden>{top.emoji}</span>
          {totalReactions(reactions)}
        </button>
      ) : null}
      <div className={top ? "reveal-on-hover" : undefined}>
        <ReactionPicker mine={reactions.filter((r) => r.mine).map((r) => r.emoji)} onPick={react} />
      </div>
    </div>
  );
}
