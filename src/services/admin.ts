import { notFound } from "next/navigation";
import { isStatus } from "@/api/client";
import { serverApi } from "@/api/server";
import type { AdminOverview, AdminPeriod, AdminTimeline, TimelineRow } from "@/types/admin";

// The backend answers 404 to anyone who isn't an admin (and 401 to guests); either way this page doesn't exist for them.
async function adminOnly<T>(path: string): Promise<T> {
  try {
    return await serverApi<T>(path);
  } catch (error) {
    if (isStatus(error, 401, 403, 404)) notFound();
    throw error;
  }
}

export const getAdminOverview = (period: AdminPeriod) => adminOnly<AdminOverview>(`/admin/overview?period=${period}`);

// The empty search page has nothing of its own to read, so a small admin-only read keeps it hidden from everyone else.
export const ensureAdmin = () => adminOnly<unknown>("/admin/jobs?failed=true");

// One person's requests and events, 100 at a time, newest first; null when no one has that handle.
export async function getTimeline(handle: string, before?: string): Promise<AdminTimeline | null> {
  const query = before ? `?before=${encodeURIComponent(before)}` : "";
  try {
    return await serverApi<AdminTimeline>(`/admin/users/${encodeURIComponent(handle)}/timeline${query}`);
  } catch (error) {
    // Non-admins get a 404 too; only the backend's "Person not found" means the handle is free.
    if (isStatus(error, 404) && error instanceof Error && error.message.startsWith("Person")) return null;
    if (isStatus(error, 401, 403, 404)) notFound();
    throw error;
  }
}

export const getTrace = async (requestId: string) => (await adminOnly<{ trace: TimelineRow[] }>(`/admin/requests/${encodeURIComponent(requestId)}`)).trace;
