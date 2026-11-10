import type { IconName } from "@/constants/icons";

export type ProfileTab = "Posts" | "Created" | "Holding";

type EmptyCopy = { icon: IconName; title: string; description: string; action?: { label: string; href: string } };

// Your own profile nudges you to act; someone else's just says what will appear.
export function profileEmpty(tab: ProfileTab, mine: boolean, first: string): EmptyCopy {
  if (tab === "Posts")
    return mine
      ? { icon: "send", title: "Share your first trade", description: "Post when you buy or sell, and friends see it in their Feed.", action: { label: "Find a basket", href: "/baskets" } }
      : { icon: "send", title: "No posts yet", description: `When ${first} shares a trade or a note, it shows up here.` };
  if (tab === "Created")
    return mine
      ? { icon: "basket", title: "Build your first basket", description: "Pick a few stocks, set the weights and share it.", action: { label: "Build a basket", href: "/baskets" } }
      : { icon: "basket", title: "No baskets yet", description: `Baskets ${first} builds will show up here.` };
  return mine
    ? { icon: "wallet", title: "Nothing held yet", description: "Buy a basket from $5 and it shows up here.", action: { label: "Explore baskets", href: "/baskets" } }
    : { icon: "wallet", title: "Not holding any baskets", description: `Baskets ${first} buys will show up here.` };
}
