import type { Metadata } from "next";

// Title and description for link previews. Next replaces a parent's twitter block instead of merging it, so every page that
// sets its own keeps the large card here.
export function shareMetadata(title: string, description: string): Pick<Metadata, "openGraph" | "twitter"> {
  return { openGraph: { title, description }, twitter: { card: "summary_large_image", title, description } };
}
