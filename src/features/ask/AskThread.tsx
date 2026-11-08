"use client";

import { AskMark } from "@/components/brand/AskMark";
import { Button } from "@/components/ui/Button";
import { PageTitle } from "@/components/navigation/PageTitle";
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
  chat: { messages: AskMessage[]; thinking: boolean; ask: (question: string) => void };
  /** Baskets that reply cards (plans, comparisons) can show. */
  baskets: Basket[];
  onNewChat: () => void;
};

export function AskThread({ chat, baskets, onNewChat }: AskThreadProps) {
  const { messages, thinking, ask } = chat;
  const end = useScrollToEnd<HTMLDivElement>(`${messages.length}-${thinking}`);
  const empty = messages.length === 0;
  const find = (id: string) => baskets.find((b) => b.id === id);
  return (
    <div className="flex flex-col gap-5 lg:min-h-chat">
      <PageTitle
        title={
          <div className="flex items-center gap-2.5">
            <AskMark />
            <h1 className="text-title">Ask</h1>
          </div>
        }
        action={<Button variant="ghost" icon="plus" aria-label="New chat" onClick={onNewChat} disabled={empty} />}
      />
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
          {thinking ? (
            <AskBubble role="assistant">
              <p className="text-ink-2">Thinking…</p>
            </AskBubble>
          ) : null}
        </div>
      )}
      <div ref={end} aria-hidden className="h-px scroll-mb-52 max-lg:mb-24 lg:scroll-mb-32" />
      {empty ? null : (
        <div className="max-lg:contents lg:sticky lg:bottom-0 lg:z-10 lg:-mb-8 lg:mt-auto lg:bg-canvas lg:pt-2 lg:pb-6">
          {/* Said once, under the input, instead of after every answer. */}
          <div className="flex flex-col gap-2 max-lg:fixed max-lg:inset-x-4 max-lg:bottom-above-tab-bar max-lg:z-30 max-lg:mx-auto max-lg:max-w-152">
            <Composer label="Ask Basquet" placeholder={thinking ? "Ask is thinking…" : "Ask about any basket or stock"} busy={thinking} onSubmit={ask} />
            <AskDisclaimer />
          </div>
        </div>
      )}
    </div>
  );
}
