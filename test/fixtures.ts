import { withColors } from "@/api/mappers";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";
import type { Post } from "@/types/social";

export const ME: Person = { name: "Nia Okafor", handle: "niabuilds" };
export const LEO: Person = { name: "Leo Park", handle: "leowatches" };
export const PRIYA: Person = { name: "Priya Nair", handle: "priyanair" };
const BASQUET: Person = { name: "Basquet", handle: "basquet" };

const curated = [{ label: "Curated", tone: "accent" as const }];
const basket = (id: string, name: string, curator: Person, stocks: [string, number][], returnPct: number, holders: number, tags?: Basket["tags"]): Basket => ({
  id,
  name,
  description: `${name} in one basket.`,
  curator,
  allocation: withColors(stocks.map(([label, weight]) => ({ label, weight }))),
  returnPct,
  period: "1Y",
  tags,
  spark: [1, 1.02, 1.05],
  holders,
  minAmount: 5,
});

export const BASKETS: Basket[] = [
  basket("chip-kings", "Chip Kings", BASQUET, [["NVDA", 60], ["MU", 40]], 38.2, 2481, curated),
  basket("coffee-and-code", "Coffee & Code", ME, [["MSFT", 35], ["AMZN", 35], ["AAPL", 30]], -4.12, 312),
  basket("big-tech-seven", "Big Tech Seven", BASQUET, [["AAPL", 16], ["MSFT", 16], ["NVDA", 16], ["GOOGL", 14], ["AMZN", 14], ["META", 12], ["TSLA", 12]], 24.6, 5120, curated),
  basket("streaming-wars", "Streaming Wars", LEO, [["GOOGL", 40], ["AMZN", 30], ["AAPL", 30]], -2.15, 188),
];

const post = (id: string, author: Person, time: string, action: string, basketId: string, name: string, reactions = 0): Post => ({
  id,
  author,
  time,
  action,
  subject: { type: "basket", id: basketId, name },
  body: `${action} ${name}.`,
  reactions: reactions ? [{ emoji: "🔥", label: "Fire", count: reactions }] : [],
});

export const POSTS: Post[] = [
  post("p1", ME, "2h", "Bought", "chip-kings", "Chip Kings", 24),
  post("p2", LEO, "5h", "Copied", "coffee-and-code", "Coffee & Code", 11),
  post("p3", PRIYA, "6h", "Bought", "big-tech-seven", "Big Tech Seven", 8),
  post("p4", LEO, "3d", "Sold", "streaming-wars", "Streaming Wars", 2),
];
