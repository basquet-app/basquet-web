"use client";

import { useToast } from "@/components/toasts/useToast";

type ShareLink = { url: string; title: string; text?: string; copied: string };

// Phones open the system share sheet (Messages, WhatsApp, Instagram); desktops copy the link. A dismissed sheet is not an error.
export function useShareLink() {
  const toast = useToast();
  return async ({ url, title, text, copied }: ShareLink) => {
    const touch = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
    if (touch && typeof navigator.share === "function") {
      try {
        await navigator.share({ url, title, text });
        return;
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
      }
    }
    navigator.clipboard?.writeText(url).catch(() => undefined);
    toast({ kind: "ok", title: copied, description: "Share it anywhere. It shows up as a card with a preview." });
  };
}
