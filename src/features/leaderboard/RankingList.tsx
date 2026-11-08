"use client";

import { useState } from "react";
import { TextTabs } from "@/components/forms/TextTabs";
import type { Leader } from "@/types/social";
import { GlobalRankingRow } from "./GlobalRankingRow";

const TABS = ["everyone", "following"] as const;

type RankingListProps = {
  /** The top of the table; the first three get medals. */
  top: Leader[];
  /** You and the people one place either side, listed after the top of the table. */
  around: Leader[];
  following: Leader[];
  myHandle: string;
};

// Ranking: everyone (top of the table, then the spots around you) or just the people you follow.
export function RankingList({ top, around, following, myHandle }: RankingListProps) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("everyone");
  const nearby = around.filter((l) => !top.some((t) => t.handle === l.handle));
  const rows = (list: Leader[]) => list.map((l) => <GlobalRankingRow key={l.handle} leader={l} you={l.handle === myHandle} />);
  return (
    <section className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-title max-lg:hidden">Ranking</h2>
        <TextTabs label="Ranking" tabs={TABS} value={tab} onChange={setTab} />
      </div>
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
