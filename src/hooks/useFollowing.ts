"use client";

import { useContext } from "react";
import { FollowingContext } from "./saved-contexts";

// Handles of people you follow, and a toggle that follows or unfollows.
export const useFollowing = () => useContext(FollowingContext);
