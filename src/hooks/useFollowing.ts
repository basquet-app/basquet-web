"use client";

import { FOLLOWING } from "@/data/social";
import { createSavedSet } from "@/lib/saved-set";

const KEY = "basquet:following";

// Fired on this tab whenever you follow or unfollow someone.
export const FOLLOWING_CHANGE = `${KEY}-change`;

// Handles of people you follow.
export const useFollowing = createSavedSet(KEY, FOLLOWING);
