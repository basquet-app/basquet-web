import { api } from "@/api/browser";
import type { AskReplyDto } from "@/api/types";

// The backend keeps the last 20 messages, ending with the question.
const MAX_MESSAGES = 20;

export type AskTurn = { role: "user" | "assistant"; content: string };

export async function askBasquet(messages: AskTurn[]) {
  return (await api<{ reply: AskReplyDto }>("/ask", { method: "POST", body: { messages: messages.slice(-MAX_MESSAGES) } })).reply;
}
