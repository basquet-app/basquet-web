import { api } from "@/api/browser";
import { ApiError, isStatus } from "@/api/client";

export type DeleteResult = { kind: "deleted" } | { kind: "not_empty"; reasons: string[] } | { kind: "unavailable" };

// The backend refuses (409) while anything is left to settle, and lists what; a 404 means it can't delete accounts yet.
export async function deleteAccount(): Promise<DeleteResult> {
  try {
    await api("/me", { method: "DELETE", body: { confirm: true } });
    return { kind: "deleted" };
  } catch (error) {
    if (error instanceof ApiError && error.status === 409) return { kind: "not_empty", reasons: error.reasons };
    if (isStatus(error, 404)) return { kind: "unavailable" };
    throw error;
  }
}
