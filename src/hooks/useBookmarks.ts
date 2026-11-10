"use client";

import { createSavedSet } from "@/lib/saved-set";

// Baskets you saved for later; one is saved to start so the Saved list shows.
export const useBookmarks = createSavedSet("basquet:bookmarks", ["fintech-rails"]);
