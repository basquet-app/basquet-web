import { cache } from "react";
import { orFallback } from "@/api/client";
import { serverApi, sessionToken } from "@/api/server";

// Ids of baskets you saved, newest first; empty for guests.
export const listBookmarkIds = cache(async (): Promise<string[]> => {
  if (!(await sessionToken())) return [];
  return (await orFallback(serverApi<{ baskets: { id: string }[] }>("/me/bookmarks"), { baskets: [] })).baskets.map((b) => b.id);
});
