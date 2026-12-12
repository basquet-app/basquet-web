"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { NO_HOVER_FILL } from "@/components/ui/button-styles";
import { useToast } from "@/components/toasts/useToast";
import { useBookmarks } from "@/hooks/useBookmarks";
import { cn } from "@/lib/cn";

type BookmarkButtonProps = {
  basketId: string;
  basketName: string;
  /** Quiet next to the share menu; a round button in the phone app bar. */
  variant?: "ghost" | "tertiary";
  className?: string;
};

// Save a basket for later: the bookmark icon, filled lime once saved.
export function BookmarkButton({ basketId, basketName, variant = "ghost", className }: BookmarkButtonProps) {
  const { items, toggle } = useBookmarks();
  const toast = useToast();
  const [animate, setAnimate] = useState(false);
  const saved = items.includes(basketId);
  return (
    <Button
      variant={variant}
      icon="bookmark"
      aria-label={saved ? "Remove from saved" : "Save basket"}
      aria-pressed={saved}
      onClick={() => {
        const now = toggle(basketId);
        if (now === null) return;
        setAnimate(now);
        toast({ kind: "ok", title: now ? "Saved" : "Removed from saved", description: now ? `${basketName} is in your Saved baskets.` : undefined });
      }}
      className={cn(variant === "ghost" && NO_HOVER_FILL, animate && saved && "bookmark-saved", saved && "text-lime [&_path]:fill-current", className)}
    />
  );
}
