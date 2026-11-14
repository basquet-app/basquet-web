import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { BasketCard } from "@/components/market/BasketCard";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBar } from "@/components/navigation/TopBar";
import { ThesisPost } from "@/components/social/ThesisPost";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { pctLine } from "@/features/share/og/share-copy";
import { atHandle } from "@/lib/identity";
import { shareMetadata } from "@/lib/share-metadata";
import { getBasket } from "@/services/catalog";
import { getPostShare } from "@/services/posts";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const share = await getPostShare((await params).id);
  if (!share) return { title: "Post" };
  const title = `${atHandle(share.post.author.handle)} ${share.post.action.toLowerCase()} ${share.post.subject.name}`;
  return { title, ...shareMetadata(`${title} on Basquet`, share.post.body || "Baskets of tokenized stocks on Base.") };
}

// Where a shared trade lands: the post as it appears on Feed, how the basket did since, and the basket to buy.
export default async function PostSharePage({ params }: Props) {
  const share = await getPostShare((await params).id);
  if (!share) notFound();
  const { post, trade } = share;
  const basket = post.subject.type === "basket" ? await getBasket(post.subject.id) : undefined;
  const since = trade ? pctLine(trade.pct, post.action === "Sold" ? "while they held it" : "since they bought") : null;
  return (
    <>
      <TopBar title="Post" />
      <AppBar left={<BackButton href="/feed" />} title="Post" />
      <TwoColumn
        airy
        mobileRail="last"
        main={
          <div className="flex flex-col gap-2">
            {since ? <p className="text-lead text-ink-2">{`${post.subject.name} ${since}`}</p> : null}
            <ThesisPost post={post} />
          </div>
        }
        rail={
          basket ? (
            <div className="flex flex-col gap-3">
              <BasketCard basket={basket} />
              <ButtonLink href={`/baskets/${basket.id}`} size="lg">{`Buy ${basket.name}`}</ButtonLink>
            </div>
          ) : null
        }
      />
    </>
  );
}
