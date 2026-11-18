"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useState } from "react";
import { PRESSABLE } from "@/components/ui/motion";
import { cn } from "@/lib/cn";
import { useSignedIn } from "@/hooks/useSignedIn";
import { toggleReaction } from "@/lib/reactions";
import { setReaction } from "@/services/client/posts";
import type { Reaction } from "@/types/social";
import { ReactionPicker } from "./ReactionPicker";

type ReactionsProps = {
  postId: string;
  initial: Reaction[];
};

// A post you just shared has no server id until the page refreshes, so its reactions stay on this screen.
const isLocal = (postId: string) => postId.startsWith("mine-");

export function Reactions({ postId, initial }: ReactionsProps) {
  const [reactions, setReactions] = useState(initial);
  const signedIn = useSignedIn();
  const signIn = useSignInPrompt();

  function react(emoji: string, label: string) {
    if (!signedIn) return signIn();
    const before = reactions;
    const on = !before.find((r) => r.emoji === emoji)?.mine;
    setReactions(toggleReaction(before, emoji, label));
    if (!isLocal(postId)) setReaction(postId, emoji, on).catch(() => setReactions(before));
  }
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
      {/* Always there, like the app, so you can react without hovering first. */}
      <ReactionPicker mine={reactions.filter((r) => r.mine).map((r) => r.emoji)} onPick={react} />
    </div>
  );
}
