"use client";

import type { ReactNode } from "react";
import { CurrentUserContext } from "@/hooks/useCurrentUser";
import type { Person } from "@/types/person";

export function CurrentUserProvider({ me, children }: { me: Person; children: ReactNode }) {
  return <CurrentUserContext.Provider value={me}>{children}</CurrentUserContext.Provider>;
}
