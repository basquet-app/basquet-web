import type { Metadata } from "next";
import { AskMark } from "@/components/brand/AskMark";
import { TopBar } from "@/components/navigation/TopBar";
import { AskWorkspace } from "@/features/ask/AskWorkspace";
import { listBaskets } from "@/services/catalog";
import { requireMe } from "@/services/session";

export const metadata: Metadata = { title: "Ask" };

export default async function AskPage() {
  const [, baskets] = await Promise.all([requireMe(), listBaskets()]);
  return (
    <>
      <TopBar
        title={
          <div className="flex items-center gap-3">
            <AskMark />
            <h1 className="text-heading">Ask</h1>
          </div>
        }
      />
      <AskWorkspace baskets={baskets} />
    </>
  );
}
