import type { ReactNode } from "react";
import { AskMark } from "@/components/brand/AskMark";
import { cn } from "@/lib/cn";

type AskBubbleProps = {
  role: "user" | "assistant";
  note?: string;
  children: ReactNode;
};

export function AskBubble({ role, note, children }: AskBubbleProps) {
  const isUser = role === "user";
  return (
    <div className={cn("flex items-start gap-3", isUser && "justify-end")}>
      {isUser ? null : <AskMark size="sm" />}
      <div className={cn("flex max-w-bubble min-w-0 flex-col gap-2", isUser && "items-end")}>
        <div
          className={cn(
            "wrap-anywhere",
            isUser ? "rounded-md rounded-br-lg bg-glass-2 px-4 py-3 shadow-hairline" : "space-y-4 pt-1.25",
          )}
        >
          {children}
        </div>
        {note ? <span className="text-caption text-ink-2">{note}</span> : null}
      </div>
    </div>
  );
}
