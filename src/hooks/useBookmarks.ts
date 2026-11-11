"use client";

import { useContext } from "react";
import { BookmarksContext } from "./saved-contexts";

// Baskets you saved for later, and a toggle that saves or removes one.
export const useBookmarks = () => useContext(BookmarksContext);
