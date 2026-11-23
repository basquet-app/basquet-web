"use client";

import { createContext } from "react";
import type { SavedSet } from "./useSavedSet";

const NONE: SavedSet = { items: [], toggle: () => false, forget: () => undefined };

export const FollowingContext = createContext<SavedSet>(NONE);
export const BookmarksContext = createContext<SavedSet>(NONE);
