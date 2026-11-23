"use client";

import { useCallback, useEffect, useState } from "react";
import { useSignedIn } from "@/hooks/useSignedIn";
import { listFollowingFeed } from "@/services/client/posts";
import type { Post } from "@/types/social";

type FollowingFeed = { posts: Post[] | null; failed: boolean; retry: () => void };
type Answer = { request: string; posts: Post[]; failed: boolean };

const NONE: Post[] = [];

// The Following tab asks the server each time it opens, and again when who you follow changes; null while it loads.
export function useFollowingFeed(active: boolean, following: string[]): FollowingFeed {
  const signedIn = useSignedIn();
  const [opened, setOpened] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  // Each opening of the tab is a new request, so an older answer never shows as current.
  const [lastActive, setLastActive] = useState(active);
  if (active !== lastActive) {
    setLastActive(active);
    if (active) setOpened((n) => n + 1);
  }
  const request = `${opened}:${following.join(",")}`;

  useEffect(() => {
    // A guest follows nobody, and the server would answer with everyone's posts.
    if (!active || !signedIn) return;
    let live = true;
    listFollowingFeed()
      .then((posts) => live && setAnswer({ request, posts, failed: false }))
      .catch(() => live && setAnswer({ request, posts: NONE, failed: true }));
    return () => {
      live = false;
    };
  }, [active, signedIn, request]);

  const retry = useCallback(() => setOpened((n) => n + 1), []);
  if (!signedIn) return { posts: NONE, failed: false, retry };
  const current = answer?.request === request ? answer : null;
  return { posts: current?.posts ?? null, failed: current?.failed ?? false, retry };
}
