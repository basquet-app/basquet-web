"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { AskBubble } from "@/components/social/AskBubble";
import { Composer } from "@/components/forms/Composer";
import type { Basket } from "@/types/basket";
import type { AskMessage } from "./ask-replies";
import { ReplayOnHover } from "@/components/motion/ReplayOnHover";
import { AskIllustration } from "./AskIllustration";
import { AskAnswer } from "./AskAnswer";
import { AskDisclaimer } from "./AskDisclaimer";
import { AskSuggestions } from "./AskSuggestions";
import { CompareCard } from "./CompareCard";
import { PlanCard } from "./PlanCard";
import { useScrollToEnd } from "./useScrollToEnd";

type AskThreadProps = {
  chat: { retry?: () => void; retryQuestion?: string; messages: AskMessage[]; thinking: boolean; opening?: boolean; ask: (question: string) => void };
  /** Baskets that reply cards (plans, comparisons) can show. */
  baskets: Basket[];
  onNewChat: () => void;
};

export function AskThread({ chat, baskets, onNewChat }: AskThreadProps) {
  const { messages, thinking, opening, ask } = chat;
  const end = useScrollToEnd<HTMLDivElement>(`${messages.length}-${thinking}`);
  const question = chat.retryQuestion ?? "";
  const lesson = /gift/i.test(question) ? "gifts" : /recurring|weekly|monthly/i.test(question) ? "recurring" : /token/i.test(question) ? "tokens" : /fee/i.test(question) ? "fees" : "";
  const empty = messages.length === 0 && !opening;
  const find = (id: string) => baskets.find((b) => b.id === id);
  return (
    <div className="flex flex-col gap-5 lg:min-h-chat">
      <MainAppBar title="Ask" action={<Button variant="primary" size="sm" icon="plus" aria-label="New chat" onClick={onNewChat} disabled={empty} />} />
      {empty ? (
        <div className="flex min-h-stage flex-col items-center justify-center gap-6 text-center">
          <ReplayOnHover>
            <AskIllustration />
          </ReplayOnHover>
          <div className="flex flex-col gap-2">
            <h2 className="text-status">What do you want to know?</h2>
            <p className="text-ink-2">Ask about any basket, stock or your portfolio.</p>
          </div>
          <div className="flex w-full max-w-152 flex-col gap-2">
            <Composer label="Ask Basquet" placeholder="Ask about any basket or stock" onSubmit={ask} />
            <AskDisclaimer />
          </div>
          <AskSuggestions onPick={ask} wrap />
        </div>
      ) : (
        <div role="log" aria-live="polite" aria-label="Conversation" className="flex flex-col gap-5 lg:pt-4">
          {opening ? (
            <div role="status" className="grid min-h-stage place-items-center">
              <Spinner className="size-6 text-ink-3" />
              <span className="sr-only">Opening chat</span>
            </div>
          ) : null}
          {messages.map((m) => {
            const pair = m.compare ? m.compare.map(find) : [];
            const plan = m.plan ? find(m.plan.basketId) : undefined;
            return (
              <AskBubble key={m.id} role={m.role}>
                <AskAnswer takeaway={m.takeaway} points={m.points} paragraphs={m.paragraphs} />
                {pair[0] && pair[1] ? <CompareCard baskets={[pair[0], pair[1]]} /> : null}
                {m.plan && plan ? <PlanCard plan={m.plan} basket={plan} /> : null}
              </AskBubble>
            );
          })}
          {chat.retry && (
            <div className="ml-10 flex flex-wrap items-center gap-2">
              <Button size="sm" variant="tertiary" onClick={chat.retry}>Try again</Button>
              <ButtonLink size="sm" variant="ghost" href={lesson ? `/learn#${lesson}` : "/learn"}>Open Learn</ButtonLink>
            </div>
          )}
          {thinking ? (
            <AskBubble role="assistant">
              <p className="text-ink-2 motion-safe:animate-pulse">Thinking…</p>
            </AskBubble>
          ) : null}
        </div>
      )}
      <div ref={end} aria-hidden className="h-px scroll-mb-60 max-lg:mb-28 lg:scroll-mb-32" />
      {empty ? null : (
        <div className="max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:bg-fade-up max-lg:px-4 max-lg:pt-8 max-lg:pb-above-tab-bar lg:sticky lg:bottom-0 lg:z-10 lg:-mb-8 lg:mt-auto lg:bg-canvas lg:pt-2 lg:pb-6">
          {/* Phones pin the input above the tab bar on a canvas backdrop so messages scroll under it; the disclaimer is said once, here. */}
          <div className="flex flex-col gap-2 max-lg:mx-auto max-lg:max-w-152">
            <Composer label="Ask Basquet" placeholder={thinking ? "Ask is thinking…" : "Ask about any basket or stock"} busy={thinking} onSubmit={ask} />
            <AskDisclaimer />
          </div>
        </div>
      )}
    </div>
  );
}
