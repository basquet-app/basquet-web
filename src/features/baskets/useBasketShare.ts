"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { SITE_URL } from "@/constants/env";
import { useShareLink } from "@/hooks/useShareLink";
import { useSignedIn } from "@/hooks/useSignedIn";
import { basketShareText, xIntentUrl } from "@/lib/share";
import { copyBasket } from "@/services/client/baskets";

type ShareTarget = { basketId: string; basketName: string; stockCount: number };

// Copy the link, post it to X, or copy the basket's weights into your own basket and open it.
export function useBasketShare({ basketId, basketName, stockCount }: ShareTarget) {
  const toast = useToast();
  const router = useRouter();
  const signIn = useSignInPrompt();
  const signedIn = useSignedIn();
  const shareUrl = useShareLink();
  const [copying, setCopying] = useState(false);
  const link = () => `${SITE_URL}/baskets/${basketId}`;

  return {
    copying,
    shareLink() {
      shareUrl({ url: link(), title: basketName, text: basketShareText(basketName, stockCount), copied: "Link copied" });
    },
    shareToX() {
      window.open(xIntentUrl(basketShareText(basketName, stockCount), link()), "_blank", "noopener,noreferrer");
    },
    async copy() {
      if (!signedIn) return signIn();
      setCopying(true);
      try {
        const copy = await copyBasket(basketId);
        toast({ kind: "ok", title: `Copied ${basketName}`, description: "It’s your basket now. Buy it or share it." });
        router.push(`/baskets/${copy.id}`);
      } catch (error) {
        toast({ kind: "err", title: `Couldn’t copy ${basketName}`, description: errorMessage(error) });
      } finally {
        setCopying(false);
      }
    },
  };
}
