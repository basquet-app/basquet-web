"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Button } from "@/components/ui/Button";
import { ShareToXButton } from "@/components/social/ShareToXButton";
import { StatusIcon } from "@/components/ui/StatusIcon";
import { OG_SIZE } from "@/constants/og-theme";
import { SITE_URL } from "@/constants/env";
import { useShareLink } from "@/hooks/useShareLink";

type BasketCreatedProps = { basket: { id: string; name: string }; stockCount: number; onOpen: () => void };

// After Create basket: it's live, here's the card people will see when it's shared (the link's own preview image), then
// share it or open it.
export function BasketCreated({ basket, stockCount, onOpen }: BasketCreatedProps) {
  const shareLink = useShareLink();
  const path = `/baskets/${basket.id}`;
  const text = `I made ${basket.name} on Basquet: ${stockCount} stocks in one basket.`;
  return (
    <div className="flex flex-1 flex-col items-center gap-4 text-center">
      <StatusIcon kind="ok" icon="basket" size="md" />
      <div className="flex flex-col gap-1">
        <h2 className="text-title">{basket.name} is live</h2>
        <p className="text-ink-2">Anyone can find, buy and copy it. Share it so people do.</p>
      </div>
      <Image src={`${path}/card.png`} alt={`The ${basket.name} share card`} width={OG_SIZE.width} height={OG_SIZE.height} unoptimized className="h-auto w-full rounded-md shadow-hairline" />
      <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:[&>*]:flex-1">
        <Button variant="tertiary" icon="copy" onClick={() => shareLink({ url: `${SITE_URL}${path}`, title: basket.name, text, copied: "Link copied" })}>
          Copy link
        </Button>
        <ShareToXButton text={text} path={path} />
        <ButtonLink href={path} onClick={onOpen}>
          Open basket
        </ButtonLink>
      </div>
    </div>
  );
}
