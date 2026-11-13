"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyNote } from "@/components/data-display/EmptyNote";
import { useState } from "react";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { TextTabs } from "@/components/forms/TextTabs";
import { useFollowing } from "@/hooks/useFollowing";
import type { Leader } from "@/types/social";
import { GlobalRankingRow } from "./GlobalRankingRow";

const TABS = ["everyone", "following"] as const;
const PILLS = [
  { value: "everyone", label: "Everyone" },
  { value: "following", label: "Following" },
];

type RankingListProps = {
  /** The top of the table; the first three get medals. */
  top: Leader[];
  /** You and the people one place either side, listed after the top of the table. */
  around: Leader[];
  /** The whole table, filtered here to you and the people you follow. */
  everyone: Leader[];
  myHandle: string;
};

// Ranking: everyone (top of the table, then the spots around you) or just the people you follow.
export function RankingList({ top, around, everyone, myHandle }: RankingListProps) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("everyone");
  const { items: followed } = useFollowing();
  const following = everyone.filter((l) => l.handle === myHandle || followed.includes(l.handle));
  const nearby = around.filter((l) => !top.some((t) => t.handle === l.handle));
  const rows = (list: Leader[]) => list.map((l) => <GlobalRankingRow key={l.handle} leader={l} you={l.handle === myHandle} />);
  return (
    <section className="flex flex-col gap-2">
      {/* Phones get the same pill switch as Feed; desktop keeps text tabs beside the Ranking heading. */}
      <SegmentedControl label="Ranking" options={PILLS} value={tab} onChange={(v) => setTab(v as (typeof TABS)[number])} className="mt-4 mb-2 lg:hidden" />
      <div className="flex flex-wrap items-center justify-between gap-3 max-lg:hidden">
        <h2 className="text-title">Ranking</h2>
        <TextTabs label="Ranking" tabs={TABS} value={tab} onChange={setTab} />
      </div>
      {tab === "following" && !following.length ? (
        <EmptyNote icon="users" title="Nobody to rank yet" description="Follow people from the Feed and they are ranked here beside you." action={<ButtonLink href="/feed" variant="tertiary" size="sm">Open Feed</ButtonLink>} />
      ) : tab === "everyone" && !top.length && !nearby.length ? (
        <EmptyNote icon="trophy" title="No rankings yet" description="The best returns show up here once people start investing." />
      ) : null}
      <ol className="-mx-3 flex flex-col">
        {tab === "everyone" ? (
          <>
            {rows(top)}
            {rows(nearby)}
          </>
        ) : (
          rows(following)
        )}
      </ol>
    </section>
  );
}
