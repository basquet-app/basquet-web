import { orFallback } from "@/api/client";
import { serverApi, sessionToken } from "@/api/server";
import type { AskChatSummaryDto } from "@/api/types";

// Your saved Ask chats, newest first, for the Chats column; guests have none.
export async function listAskChats(): Promise<AskChatSummaryDto[]> {
  if (!(await sessionToken())) return [];
  return (await orFallback(serverApi<{ chats: AskChatSummaryDto[] }>("/ask/chats"), { chats: [] })).chats;
}
