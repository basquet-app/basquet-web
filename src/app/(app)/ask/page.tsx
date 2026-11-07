import type { Metadata } from "next";
import { AskMark } from "@/components/brand/AskMark";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AskThread } from "@/features/ask/AskThread";
import { ChatContext } from "@/features/ask/ChatContext";
import { getBasket } from "@/services/catalog";

export const metadata: Metadata = { title: "Ask" };

export default async function AskPage() {
  const basket = await getBasket("big-tech-seven");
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
      <TwoColumn
        mobileRail="hidden"
        stickyRail
        main={<AskThread basket={basket} />}
        railWidth="xs"
        airy
        rail={<ChatContext basket={basket} />}
      />
    </>
  );
}
