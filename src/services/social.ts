import { BASKETS } from "@/data/baskets";
import { FRIENDS_HOLDING } from "@/data/friends";
import * as PEOPLE from "@/data/people";
import { LEADERBOARD_STATS, LEADERS, POSTS } from "@/data/social";
import { STOCKS } from "@/data/stocks";
import { basketPreview } from "@/lib/post-preview";
import { stockColor } from "@/lib/stock-color";
import type { Person } from "@/types/person";
import type { Leader, LeaderboardStats, Post, PostSubject, SubjectPreview } from "@/types/social";

function previewFor(subject: PostSubject): SubjectPreview | undefined {
  if (subject.type === "basket") {
    const basket = BASKETS.find((b) => b.id === subject.id);
    return basket ? basketPreview(basket) : undefined;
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

export async function listPosts(): Promise<Post[]> {
  return POSTS.map((post) => ({ ...post, preview: previewFor(post.subject) }));
}

// A few people who hold the basket, for the empty feed; picked deterministically per basket.
export async function listHolders(basketId: string, count = 4) {
  const start = basketId.length % LEADERS.length;
  return [...LEADERS.slice(start), ...LEADERS.slice(0, start)].slice(0, count).map(({ name, handle }) => ({ name, handle }));
}

export async function listPostsFor(basketId: string): Promise<Post[]> {
  return (await listPosts()).filter((post) => post.subject.type === "basket" && post.subject.id === basketId);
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

// Everyone the app knows, once each: post authors, leaders and the people seed.
function listPeople(): Person[] {
  const all = [...POSTS.map((p) => p.author), ...LEADERS.map(({ name, handle }) => ({ name, handle })), ...Object.values(PEOPLE)];
  return all.filter((p, i) => all.findIndex((q) => q.handle === p.handle) === i);
}

export async function listAllPeople(): Promise<Person[]> {
  return listPeople();
}

export async function getPerson(handle: string): Promise<Person | undefined> {
  return listPeople().find((p) => p.handle === handle);
}

export async function listPostsBy(handle: string): Promise<Post[]> {
  return (await listPosts()).filter((post) => post.author.handle === handle);
}

// The people behind the given handles, in that order; unknown handles are dropped.
export async function listPeopleByHandle(handles: string[]): Promise<Person[]> {
  const people = listPeople();
  return handles.flatMap((h) => people.filter((p) => p.handle === h));
}

// The whole ranked table, for filtering by who you follow on the client.
export async function listAllLeaders(): Promise<Leader[]> {
  return LEADERS.map(withBasket);
}

// Friends (people you follow) who hold a basket, for the social line on baskets.
export async function friendsHolding(basketId: string): Promise<Person[]> {
  return FRIENDS_HOLDING[basketId] ?? [];
}

// Baskets a person holds, from the same dummy social graph.
export async function listBasketIdsHeldBy(handle: string): Promise<string[]> {
  return Object.keys(FRIENDS_HOLDING).filter((id) => FRIENDS_HOLDING[id]?.some((p) => p.handle === handle));
}

const MINUTES = { m: 1, h: 60, d: 1440, w: 10080 } as const;

// "5h" or "2d" as minutes ago, so trades can be ordered newest first.
function ageMinutes(time: string) {
  const n = Number.parseInt(time, 10);
  return n * (MINUTES[time.slice(-1) as keyof typeof MINUTES] ?? 1);
}

// The latest basket buys and copies by other people, newest first, for Live on Home (each can be copied).
export async function listLiveTrades(myHandle: string, limit = 4): Promise<Post[]> {
  return (await listPosts())
    .filter((p) => p.author.handle !== myHandle && p.subject.type === "basket" && p.action !== "Sold")
    .sort((a, b) => ageMinutes(a.time) - ageMinutes(b.time))
    .slice(0, limit);
}
