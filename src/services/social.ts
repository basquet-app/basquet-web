import { cache } from "react";
import { orFallback } from "@/api/client";
import { toBasket } from "@/api/mappers";
import { serverApi, sessionToken } from "@/api/server";
import { toLeader, toPost } from "@/api/social-mappers";
import { report } from "@/lib/observability/report";
import type { BasketDto, HoldersDto, LeaderboardDto, PageDto, PostDto, ProfileDto } from "@/api/types";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";
import type { Leader, LeaderboardStats, Post } from "@/types/social";

const TOP = 6;
const NO_HOLDERS: HoldersDto = { count: 0, people: [] };
const path = (value: string) => encodeURIComponent(value);

const listPage = async (url: string) => (await orFallback(serverApi<PageDto<PostDto>>(url), { posts: [], next: null })).posts.map(toPost);

export const listPosts = cache((scope: "everyone" | "following" = "everyone"): Promise<Post[]> => listPage(`/feed?scope=${scope}`));
export const listPostsFor = (basketId: string) => listPage(`/baskets/${path(basketId)}/posts`);
export const listPostsBy = (handle: string) => listPage(`/users/${path(handle)}/posts`);

export const getProfile = cache((handle: string) => orFallback<ProfileDto | undefined>(serverApi<ProfileDto>(`/users/${path(handle)}`), undefined));

const fetchLeaderboard = cache(() => serverApi<LeaderboardDto>("/leaderboard"));

export async function listAllLeaders(): Promise<Leader[]> {
  return (await fetchLeaderboard()).leaders.map(toLeader);
}

// The few leaders shown beside other pages (Home): if the leaderboard is down that strip is empty, not the whole page.
export async function listLeaders(limit = TOP): Promise<Leader[]> {
  const all = await listAllLeaders().catch((error) => {
    report(error, { api: "GET /leaderboard" });
    return [];
  });
  return all.filter((l) => l.rank <= TOP).slice(0, limit);
}

export async function getLeaderboardStats(): Promise<LeaderboardStats> {
  return (await fetchLeaderboard()).stats;
}

export async function getMyRank(handle: string): Promise<Leader | undefined> {
  return handle ? (await listAllLeaders()).find((l) => l.handle === handle) : undefined;
}

// The person plus whoever sits one place above and below them.
export async function listAroundMe(handle: string): Promise<Leader[]> {
  const all = await listAllLeaders();
  const mine = all.find((l) => l.handle === handle);
  return mine ? all.filter((l) => Math.abs(l.rank - mine.rank) <= 1) : [];
}

// People you follow who hold the basket, closest first; needs sign-in, so guests see none.
export async function friendsHolding(basketId: string): Promise<Person[]> {
  if (!(await sessionToken())) return [];
  return (await orFallback(serverApi<HoldersDto>(`/baskets/${path(basketId)}/holders?scope=following`), NO_HOLDERS)).people;
}

// A few faces of people who hold the basket, for its empty feed.
export async function listHolders(basketId: string): Promise<Person[]> {
  return (await orFallback(serverApi<HoldersDto>(`/baskets/${path(basketId)}/holders?scope=everyone`), NO_HOLDERS)).people;
}

export async function listBasketsHeldBy(handle: string): Promise<Basket[]> {
  return (await orFallback(serverApi<{ baskets: BasketDto[] }>(`/users/${path(handle)}/holdings`), { baskets: [] })).baskets.map(toBasket);
}

export const listFollowing = cache(async (): Promise<Person[]> => {
  if (!(await sessionToken())) return [];
  return (await orFallback(serverApi<{ people: Person[] }>("/me/following"), { people: [] })).people;
});

// Handles of people you blocked; guests have none.
export const listBlocked = cache(async (): Promise<string[]> => {
  if (!(await sessionToken())) return [];
  return (await orFallback(serverApi<{ people: Person[] }>("/me/blocked"), { people: [] })).people.map((p) => p.handle);
});

// The latest basket buys and copies by other people, newest first, for Live on Home (each can be copied).
export async function listLiveTrades(myHandle: string, limit = 4): Promise<Post[]> {
  return (await listPosts("everyone")).filter((p) => p.author.handle !== myHandle && p.subject.type === "basket" && p.action !== "Sold").slice(0, limit);
}
