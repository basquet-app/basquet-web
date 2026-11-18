import type { AskSavedMessageDto } from "@/api/types";
import type { AskMessage } from "./ask-replies";

const TITLE_LENGTH = 80;

// The same title the backend saves (the question, cut short), so a new chat's row reads right before the list reloads.
export function chatTitle(question: string) {
  const flat = question.replace(/\s+/g, " ").trim();
  return flat.length > TITLE_LENGTH ? `${flat.slice(0, TITLE_LENGTH - 1).trimEnd()}…` : flat;
}

// A saved message back into what the thread draws: a question's text, or the answer as it first arrived.
export function fromSaved(m: AskSavedMessageDto, index: number): AskMessage {
  const id = `${m.role === "user" ? "u" : "a"}-saved-${index}`;
  if ("text" in m.content) return { id, role: m.role, paragraphs: [m.content.text] };
  return { id, role: m.role, ...m.content };
}
