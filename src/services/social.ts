import { BASKETS } from "@/data/baskets";
import { FOLLOWING, LEADERBOARD_STATS, LEADERS, POSTS } from "@/data/social";
import { STOCKS } from "@/data/stocks";
import { atHandle } from "@/lib/identity";
import { stockColor } from "@/lib/stock-color";
import type { Leader, LeaderboardStats, Post, PostSubject, SubjectPreview } from "@/types/social";

function previewFor(subject: PostSubject): SubjectPreview | undefined {
  if (subject.type === "basket") {
    const basket = BASKETS.find((b) => b.id === subject.id);
    if (!basket) return undefined;
    return {
      href: `/baskets/${basket.id}`,
      caption: `${basket.allocation.length} stocks · by ${atHandle(basket.curator.handle)}`,
      returnPct: basket.returnPct,
      period: basket.period,
      items: basket.allocation.slice(0, 3),
    };
  }
  const stock = STOCKS[subject.id];
  if (!stock) return undefined;
  return {
    caption: `Stock · ${stock.ticker}`,
    returnPct: stock.change,
    period: "Today",
    items: [{ label: stock.ticker, weight: 1, color: stockColor(stock.ticker) }],
  };
}

// What a new post from you is about: your largest basket, with the same preview other posts get.
export async function getDraftSubject(): Promise<Pick<Post, "action" | "subject" | "preview">> {
  const subject: PostSubject = { type: "basket", id: "chip-kings", name: "Chip Kings" };
  return { action: "Holding", subject, preview: previewFor(subject) };
}

export async function listPosts(): Promise<Post[]> {
  return POSTS.map((post) => ({ ...post, preview: previewFor(post.subject) }));
}

// Attach the leader's basket (id + top holdings) so views can link and show logos.
function withBasket(leader: Leader): Leader {
  const basket = BASKETS.find((b) => b.name === leader.basketName);
  return basket ? { ...leader, basketId: basket.id, items: basket.allocation.slice(0, 3), holders: basket.holders } : leader;
}

export async function listLeaders(limit?: number): Promise<Leader[]> {
  const ranked = LEADERS.filter((l) => l.rank <= 6).map(withBasket);
  return limit ? ranked.slice(0, limit) : ranked;
}

export async function getLeaderboardStats(): Promise<LeaderboardStats> {
  return LEADERBOARD_STATS;
}

export async function getMyRank(handle: string): Promise<Leader | undefined> {
  const mine = LEADERS.find((l) => l.handle === handle);
  return mine ? withBasket(mine) : undefined;
}

// The current user plus whoever sits one place above and below them.
export async function listAroundMe(handle: string): Promise<Leader[]> {
  const mine = LEADERS.find((l) => l.handle === handle);
  if (!mine) return [];
  return LEADERS.filter((l) => Math.abs(l.rank - mine.rank) <= 1).map(withBasket);
}

// People the current user follows, and the user themself, in rank order.
export async function listFollowingLeaders(handle: string): Promise<Leader[]> {
  return LEADERS.filter((l) => l.handle === handle || FOLLOWING.includes(l.handle)).map(withBasket);
}
