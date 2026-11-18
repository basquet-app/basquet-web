import type { Metadata } from "next";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBar } from "@/components/navigation/TopBar";
import { LESSONS } from "@/constants/lessons";
import { LessonCard } from "@/features/learn/LessonCard";
import { LessonIndex } from "@/features/learn/LessonIndex";
import { OpenLessonFromHash } from "@/features/learn/OpenLessonFromHash";

export const metadata: Metadata = { title: "Learn", description: "How baskets, tokenized stocks on Base, buying, fees, risks, recurring buys and gifts work." };

export default function LearnPage() {
  return (
    <>
      <TopBar title="Learn" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Learn" />
      <TwoColumn
        airy
        mobileRail="hidden"
        main={
          <div className="flex flex-col">
            <p className="max-w-140 pb-4 text-lead text-ink-2">The basics of baskets, in a minute or two each.</p>
            {LESSONS.map((l, i) => (
              <LessonCard key={l.id} lesson={l} open={i === 0} index={i} />
            ))}
            <OpenLessonFromHash />
          </div>
        }
        rail={<LessonIndex />}
      />
    </>
  );
}
