import type { Metadata } from "next";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBar } from "@/components/navigation/TopBar";
import { LESSONS } from "@/constants/lessons";
import { LessonCard } from "@/features/learn/LessonCard";
import { LessonIndex } from "@/features/learn/LessonIndex";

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
          <div className="flex flex-col gap-4">
            <p className="max-w-140 text-lead text-ink-2">The basics of investing with Basquet, a minute each.</p>
            {LESSONS.map((l) => (
              <LessonCard key={l.id} lesson={l} />
            ))}
          </div>
        }
        rail={<LessonIndex />}
      />
    </>
  );
}
