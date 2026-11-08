"use client";

import { createContext, useContext } from "react";
import type { Person } from "@/types/person";

export const CurrentUserContext = createContext<Person | null>(null);

/** The signed-in person, for client UI like the phone header avatar. */
export function useCurrentUser() {
  const me = useContext(CurrentUserContext);
  if (!me) throw new Error("useCurrentUser must be used inside CurrentUserProvider");
  return me;
}
