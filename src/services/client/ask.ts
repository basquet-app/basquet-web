import { api } from "@/api/browser";
import type { AskChatDto, AskReplyDto } from "@/api/types";

// The backend keeps the last 20 messages, ending with the question.
const MAX_MESSAGES = 20;

export type AskTurn = { role: "user" | "assistant"; content: string };

// With a chatId the answer is saved to that chat; without one a new chat is saved and its id comes back (null if saving failed).
export async function askBasquet(messages: AskTurn[], chatId?: string) {
  const body = { messages: messages.slice(-MAX_MESSAGES), ...(chatId ? { chatId } : {}) };
  return api<{ reply: AskReplyDto; chatId: string | null }>("/ask", { method: "POST", body });
}

export const getAskChat = (id: string) => api<AskChatDto>(`/ask/chats/${encodeURIComponent(id)}`);

export const deleteAskChat = (id: string) => api<void>(`/ask/chats/${encodeURIComponent(id)}`, { method: "DELETE" });
