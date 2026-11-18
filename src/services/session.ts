import { redirect } from "next/navigation";
import { cache } from "react";
import { isStatus } from "@/api/client";
import { toMoney } from "@/api/mappers";
import { serverApi, sessionToken } from "@/api/server";
import type { MeDto } from "@/api/types";
import type { Me, Person } from "@/types/person";

const GUEST: Person = { name: "", handle: "" };

function toMe(dto: MeDto): Me {
  return { name: dto.name, handle: dto.handle, avatar: dto.avatar, walletAddress: dto.walletAddress, tradingOn: dto.walletDelegated, cash: toMoney(dto.cash), eligible: dto.eligible, xHandle: dto.xHandle ?? null, alerts: dto.alerts ?? true, notifications: dto.notifications ?? {} };
}

// You, or null when signed out or the session expired; read once per request.
export const getMe = cache(async (): Promise<Me | null> => {
  if (!(await sessionToken())) return null;
  try {
    return toMe((await serverApi<{ user: MeDto }>("/me")).user);
  } catch (error) {
    if (isStatus(error, 401)) return null;
    throw error;
  }
});

// Signed out, every page still works: the same screens with nothing of yours in them, and every action asks you to sign in.
const GUEST_ME: Me = { name: "Guest", handle: "", walletAddress: null, tradingOn: false, cash: 0, xHandle: null, alerts: true, notifications: {} };

// Who's looking: you, or a guest. A first sign-in without a handle still goes to the welcome step.
export async function viewer(): Promise<Me> {
  const me = await getMe();
  if (me && !me.handle) redirect("/welcome");
  return me ?? GUEST_ME;
}

// You as other people see you, or a nameless guest when signed out.
export async function getCurrentUser(): Promise<Person> {
  const me = await getMe();
  return me ? { name: me.name, handle: me.handle, avatar: me.avatar } : GUEST;
}
