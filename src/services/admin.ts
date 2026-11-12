import { notFound } from "next/navigation";
import { isStatus } from "@/api/client";
import { serverApi } from "@/api/server";
import type { AdminOverview } from "@/types/admin";

// The backend answers 404 to anyone who isn't an admin (and 401 to guests); either way this page doesn't exist for them.
export async function getAdminOverview(): Promise<AdminOverview> {
  try {
    return await serverApi<AdminOverview>("/admin/overview");
  } catch (error) {
    if (isStatus(error, 401, 403, 404)) notFound();
    throw error;
  }
}
