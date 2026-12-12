"use client";

import { useState } from "react";
import { EmptyState } from "@/components/data-display/EmptyState";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { ProfilePost } from "./ProfilePost";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { BasketListRow } from "@/features/baskets/BasketListRow";
import type { Basket } from "@/types/basket";
import type { Post } from "@/types/social";
import { profileEmpty, type ProfileTab } from "./profile-empty";

const TABS: ProfileTab[] = ["Posts", "Created", "Holding"];

type ProfileTabsProps = { posts: Post[]; created: Basket[]; held: Basket[]; mine: boolean; first: string };

// Activity and baskets share the same tab bar and personalized empty states.
export function ProfileTabs({ posts, created, held, mine, first }: ProfileTabsProps) {
  const [tab, setTab] = useState<ProfileTab>("Posts");
  const baskets = tab === "Created" ? created : held;
  const count = tab === "Posts" ? posts.length : baskets.length;
  const empty = profileEmpty(tab, mine, first);
  return (
    <section className="flex flex-col">
      <SegmentedControl underline label="Profile" options={TABS} value={tab} onChange={(v) => setTab(v as ProfileTab)} className="market-tabs border-b border-line" />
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
        <section aria-label="Posts" className="divide-y divide-line">
          {posts.map((p) => (
            <ProfilePost key={p.id} post={p} />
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
