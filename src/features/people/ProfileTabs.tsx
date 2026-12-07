"use client";

import { useState } from "react";
import { CopyButton } from "@/features/trading/CopyButton";
import { EmptyState } from "@/components/data-display/EmptyState";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { ThesisPost } from "@/components/social/ThesisPost";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { BasketListRow } from "@/features/baskets/BasketListRow";
import type { Basket } from "@/types/basket";
import type { Post } from "@/types/social";
import { profileEmpty, type ProfileTab } from "./profile-empty";

const TABS: ProfileTab[] = ["Posts", "Created", "Holding"];

type ProfileTabsProps = { posts: Post[]; created: Basket[]; held: Basket[]; mine: boolean; first: string };

// Posts as on the Feed, or the baskets they built or hold, or an empty state that fits.
export function ProfileTabs({ posts, created, held, mine, first }: ProfileTabsProps) {
  const [tab, setTab] = useState<ProfileTab>("Posts");
  const baskets = tab === "Created" ? created : held;
  const count = tab === "Posts" ? posts.length : baskets.length;
  const empty = profileEmpty(tab, mine, first);
  return (
    <section className="flex flex-col gap-3">
      <SegmentedControl label="Profile" options={TABS} value={tab} onChange={(v) => setTab(v as ProfileTab)} className="self-start" />
      {count === 0 ? (
        <div className="py-12">
          <EmptyState
            kind="info"
            icon={empty.icon}
            title={empty.title}
            description={empty.description}
            actions={empty.action ? <ButtonLink href={empty.action.href} variant="tertiary" size="sm">{empty.action.label}</ButtonLink> : undefined}
          />
        </div>
      ) : tab === "Posts" ? (
        <section aria-label="Posts" className="flex flex-col">
          {posts.map((p) => (
            <ThesisPost key={p.id} post={p} action={<CopyButton subject={p.subject} authorHandle={p.author.handle} />} />
          ))}
        </section>
      ) : (
        <ul aria-label={tab} className="flex flex-col">
          {baskets.map((b) => (
            <BasketListRow key={b.id} basket={b} />
          ))}
        </ul>
      )}
    </section>
  );
}
