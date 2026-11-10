"use client";

import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import type { Person } from "@/types/person";

type FollowingStripProps = { people: Person[]; selected: string | null; onSelect: (handle: string | null) => void };

// People you follow as faces; click one to see only their posts, click again to see everyone.
export function FollowingStrip({ people, selected, onSelect }: FollowingStripProps) {
  if (!people.length) return null;
  return (
    <div role="group" aria-label="People you follow" className="-mx-1 flex gap-4 overflow-x-auto px-1 pb-1">
      {people.map((p) => {
        const on = selected === p.handle;
        return (
          <button
            key={p.handle}
            type="button"
            aria-pressed={on}
            onClick={() => onSelect(on ? null : p.handle)}
            className={cn("flex flex-none flex-col items-center gap-1.5 transition-opacity focus-ring rounded-md", selected && !on && "opacity-50")}
          >
            <span className={cn("rounded-full border-2 p-0.5", on ? "border-lime" : "border-transparent")}>
              <Avatar name={p.name} size="xl" />
            </span>
            <span className={cn("w-16 truncate text-center text-caption", on ? "font-semibold text-ink" : "text-ink-2")}>{p.name.split(" ")[0]}</span>
          </button>
        );
      })}
    </div>
  );
}
