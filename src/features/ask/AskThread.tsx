"use client";

import { AskMark } from "@/components/brand/AskMark";
import { Button } from "@/components/ui/Button";
import { AppBar } from "@/components/navigation/AppBar";
import { AskBubble } from "@/components/social/AskBubble";
import { Composer } from "@/components/forms/Composer";
import type { Basket } from "@/types/basket";
import { AskSuggestions } from "./AskSuggestions";
import { PlanCard } from "./PlanCard";
import { useChat } from "./useChat";
import { useScrollToEnd } from "./useScrollToEnd";

type AskThreadProps = {
  /** The basket this chat is about, used for plan cards. */
  basket?: Basket;
};

export function AskThread({ basket }: AskThreadProps) {
  const { messages, thinking, ask, reset } = useChat();
  const end = useScrollToEnd<HTMLDivElement>(`${messages.length}-${thinking}`);
  const empty = messages.length === 0;
  return (
    <div className="flex flex-col gap-5 lg:min-h-chat">
      <AppBar
        left={
          <div className="flex items-center gap-2.5">
            <AskMark />
            <h1 className="text-title">Ask</h1>
          </div>
        }
        right={<Button variant="tertiary" icon="plus" aria-label="New chat" onClick={reset} disabled={empty} />}
      />
      {empty ? (
        <div className="flex min-h-stage flex-col items-center justify-center gap-4 text-center">
          <AskMark />
          <h2 className="text-status">What do you want to know?</h2>
          <p className="max-w-85 text-ink-2">Ask about any basket, stock or your portfolio. Ask explains things; it never trades without you.</p>
          <AskSuggestions onPick={ask} wrap />
        </div>
      ) : (
        <div role="log" aria-live="polite" aria-label="Conversation" className="flex flex-col gap-5">
          {messages.map((m) => (
            <AskBubble key={m.id} role={m.role} note={m.note}>
              {m.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              {m.plan && basket?.id === m.plan.basketId ? <PlanCard plan={m.plan} basket={basket} /> : null}
            </AskBubble>
          ))}
          {thinking ? (
            <AskBubble role="assistant">
              <p className="text-ink-2">Thinking…</p>
            </AskBubble>
          ) : null}
        </div>
      )}
      {empty ? null : <AskSuggestions onPick={ask} disabled={thinking} />}
      <div ref={end} aria-hidden className="h-px scroll-mb-44 max-lg:mb-16 lg:scroll-mb-28" />
      <div className="max-lg:contents lg:sticky lg:bottom-0 lg:z-10 lg:-mb-8 lg:mt-auto lg:bg-canvas lg:pt-2 lg:pb-6">
        <Composer
          label="Ask Basquet"
          placeholder={thinking ? "Ask is thinking…" : "Ask about any basket or stock"}
          busy={thinking}
          onSubmit={ask}
          className="max-lg:fixed max-lg:inset-x-4 max-lg:bottom-24 max-lg:z-30 max-lg:mx-auto max-lg:max-w-152"
        />
      </div>
    </div>
  );
}
