"use client";

import { useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { SITE_URL } from "@/constants/env";
import type { TradePost } from "@/features/feed/my-posts-context";
import { xIntentUrl } from "@/lib/share";
import { sharePost } from "@/services/client/posts";

type ShareTradeButtonProps = Omit<ButtonProps, "onClick" | "children"> & { trade: TradePost; text: string; fallbackPath: string };

// Share to X with the trade's own page (/p/:id), which unfurls as the "@you bought …" card. If the post can't be saved, the
// basket's link goes out instead.
export function ShareTradeButton({ trade, text, fallbackPath, ...button }: ShareTradeButtonProps) {
  const [busy, setBusy] = useState(false);
  // Once posted, sharing again reuses it.
  const [postId, setPostId] = useState<string | null>(null);

  async function share() {
    // Opened inside the click so it isn't blocked as a pop-up, then pointed at X once the post exists.
    const tab = window.open("", "_blank");
    if (tab) tab.opener = null;
    setBusy(true);
    const id = postId ?? (await sharePost(trade).then((r) => r.post.id, () => null));
    setBusy(false);
    if (id) setPostId(id);
    const url = xIntentUrl(text, `${SITE_URL}${id ? `/p/${id}` : fallbackPath}`);
    if (tab) tab.location.href = url;
    else window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <Button variant="secondary" leading={<BrandIcon name="x" size={16} />} loading={busy} onClick={share} {...button}>
      Share to X
    </Button>
  );
}
