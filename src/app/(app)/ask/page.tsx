import type { Metadata } from "next";
import { AskMark } from "@/components/brand/AskMark";
import { TopBar } from "@/components/navigation/TopBar";
import { AskWorkspace } from "@/features/ask/AskWorkspace";
import { listAskChats } from "@/services/ask";
import { listBaskets } from "@/services/catalog";
import { viewer } from "@/services/session";

export const metadata: Metadata = { title: "Ask" };

export default async function AskPage() {
  const [, baskets, chats] = await Promise.all([viewer(), listBaskets(), listAskChats()]);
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
      <AskWorkspace baskets={baskets} chats={chats} />
    </>
  );
}
