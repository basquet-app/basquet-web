"use client";

import { useState } from "react";
import { PRESSABLE } from "@/components/ui/motion";
import { Icon } from "@/components/ui/Icon";
import { MORE_REACTIONS, REACTION_OPTIONS, type ReactionOption } from "@/constants/reactions";
import { useDismissable } from "@/hooks/useDismissable";
import { cn } from "@/lib/cn";

type ReactionPickerProps = {
  mine: string[];
  onPick: (emoji: string, label: string) => void;
};

const EMOJI_BUTTON = cn("grid size-9 place-items-center rounded-full text-lead hover:bg-glass-3 focus-ring", PRESSABLE);

export function ReactionPicker({ mine, onPick }: ReactionPickerProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const [more, setMore] = useState(false);

  function toggle(next: boolean) {
    setOpen(next);
    if (!next) setMore(false);
  }

  function pick(r: ReactionOption) {
    onPick(r.emoji, r.label);
    toggle(false);
  }

  const emoji = (r: ReactionOption) => (
    <button key={r.emoji} type="button" role="menuitemcheckbox" aria-checked={mine.includes(r.emoji)} aria-label={r.label} onClick={() => pick(r)} className={cn(EMOJI_BUTTON, mine.includes(r.emoji) && "bg-glass-3")}>
      <span aria-hidden>{r.emoji}</span>
    </button>
  );

  return (
    <div ref={ref}>
      <button
        type="button"
        aria-label="Add reaction"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => toggle(!open)}
        className={cn("grid h-8 w-10 place-items-center rounded-full bg-glass-2 text-ink-2 shadow-hairline hover:bg-glass-3 hover:text-ink focus-ring", PRESSABLE)}
      >
        <Icon name="smile-plus" size={18} />
      </button>
      {open ? (
        <div role="menu" aria-label="Reactions" className={cn("surface-popover glass-rim absolute bottom-10 left-0 z-30 flex flex-col p-1.5", more ? "rounded-lg" : "rounded-full")}>
          <div className="flex gap-0.5">
            {REACTION_OPTIONS.map(emoji)}
            <button
              type="button"
              aria-label={more ? "Fewer reactions" : "More reactions"}
              aria-expanded={more}
              onClick={() => setMore(!more)}
              className={cn(EMOJI_BUTTON, "text-ink-2 hover:text-ink", more && "bg-glass-3 text-ink")}
            >
              <Icon name={more ? "x" : "plus"} size={18} />
            </button>
          </div>
          {more ? <div className="mt-1.5 grid grid-cols-7 gap-0.5 border-t border-line pt-1.5">{MORE_REACTIONS.map(emoji)}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
