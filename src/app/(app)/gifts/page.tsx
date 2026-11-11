import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { GiftsOverview } from "@/features/gifts/GiftsOverview";
import { listTrendingBaskets } from "@/services/catalog";
import { listReceivedGifts, listSentGifts } from "@/services/gifts";
import { requireMe } from "@/services/session";

export const metadata: Metadata = { title: "Gifts" };

export default async function GiftsPage() {
  await requireMe();
  const [sent, received, popular] = await Promise.all([listSentGifts(), listReceivedGifts(), listTrendingBaskets(3)]);
  return (
    <>
      <TopBar title="Gifts" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Gifts" />
      <GiftsOverview sent={sent} received={received} popular={popular} />
    </>
  );
}
