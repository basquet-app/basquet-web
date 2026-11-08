"use client";

import { SectionHead } from "@/components/data-display/SectionHead";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";
import { useGiftModal } from "./gift-modal-context";

type SendAgainProps = {
  people: Person[];
};

// People you've gifted before; tap one to start a gift already addressed to them.
export function SendAgain({ people }: SendAgainProps) {
  const gift = useGiftModal();
  if (people.length === 0) return null;
  return (
    <section className="flex flex-col gap-4">
      <SectionHead size="sm" title="Send again" />
      {/* Each 64px tile centres a 40px circle; pull the row left so the first circle lines up with the heading. */}
      <div className="-ml-3 flex flex-wrap gap-4">
        <button type="button" onClick={() => gift.open()} className="flex w-16 flex-col items-center gap-1.5 rounded-md focus-ring">
          <span className="grid size-10 place-items-center rounded-full border border-dashed border-ink-3 text-ink-2">
            <Icon name="plus" size={18} />
          </span>
          <span className="text-small text-ink-2">New</span>
        </button>
        {people.map((p) => (
          <button key={p.handle} type="button" onClick={() => gift.open({ to: atHandle(p.handle) })} className="flex w-16 flex-col items-center gap-1.5 rounded-md focus-ring">
            <Avatar name={p.name} size="lg" />
            <span className="w-full truncate text-center text-small text-ink-2">{p.name.split(" ")[0]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
