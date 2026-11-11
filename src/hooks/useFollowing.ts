"use client";

import { FOLLOWING } from "@/data/social";
import { createSavedSet } from "@/lib/saved-set";

// Handles of people you follow.
export const useFollowing = createSavedSet("basquet:following", FOLLOWING);
