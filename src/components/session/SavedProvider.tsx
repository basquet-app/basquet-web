"use client";

import type { ReactNode } from "react";
import { BookmarksContext, FollowingContext } from "@/hooks/saved-contexts";
import { useSavedSet } from "@/hooks/useSavedSet";

type SavedProviderProps = { following: string[]; bookmarks: string[]; signedIn: boolean; children: ReactNode };

const followPath = (handle: string) => `/users/${encodeURIComponent(handle)}/follow`;
const bookmarkPath = (id: string) => `/baskets/${encodeURIComponent(id)}/bookmark`;

// Who you follow and what you saved, shared by every Follow and bookmark button on the page.
export function SavedProvider({ following, bookmarks, signedIn, children }: SavedProviderProps) {
  const follows = useSavedSet(following, followPath, signedIn, "Couldn’t update who you follow");
  const saved = useSavedSet(bookmarks, bookmarkPath, signedIn, "Couldn’t update your saved baskets");
  return (
    <FollowingContext.Provider value={follows}>
      <BookmarksContext.Provider value={saved}>{children}</BookmarksContext.Provider>
    </FollowingContext.Provider>
  );
}
