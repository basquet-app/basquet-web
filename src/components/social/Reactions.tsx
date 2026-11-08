"use client";

import { useState } from "react";
import { PRESSABLE } from "@/components/ui/motion";
import { cn } from "@/lib/cn";
import { toggleReaction } from "@/lib/reactions";
import type { Reaction } from "@/types/social";
import { ReactionPicker } from "./ReactionPicker";

type ReactionsProps = {
  initial: Reaction[];
};

export function Reactions({ initial }: ReactionsProps) {
  const [reactions, setReactions] = useState(initial);
  const react = (emoji: string, label: string) => setReactions((list) => toggleReaction(list, emoji, label));
  return (
    <div className="relative flex flex-wrap items-center gap-2">
      {reactions.map((r) => (
        <button
          key={r.emoji}
          type="button"
          aria-pressed={Boolean(r.mine)}
          aria-label={`${r.label}, ${r.count}`}
          onClick={() => react(r.emoji, r.label)}
          className={cn(
            "inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-small font-semibold tabular-nums focus-ring",
            PRESSABLE,
            r.mine ? "bg-lime text-on-lime" : "bg-glass text-ink-2 hover:bg-glass-2 hover:text-ink",
          )}
        >
          <span aria-hidden>{r.emoji}</span>
          {r.count}
        </button>
      ))}
      <div className="reveal-on-hover">
        <ReactionPicker mine={reactions.filter((r) => r.mine).map((r) => r.emoji)} onPick={react} />
      </div>
    </div>
  );
}
