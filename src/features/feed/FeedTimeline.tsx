"use client";

import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { AppBar } from "@/components/navigation/AppBar";
import { Composer } from "@/components/forms/Composer";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { ThesisPost } from "@/components/social/ThesisPost";
import { DISCLAIMER } from "@/constants/copy";
import { totalReactions } from "@/lib/reactions";
import { useToast } from "@/components/toasts/useToast";
import type { Person } from "@/types/person";
import type { Post } from "@/types/social";

type FeedTimelineProps = {
  me: Person;
  initialPosts: Post[];
};

const TABS = ["Following", "Everyone", "Top"];

function draftPost(me: Person, body: string): Post {
  return {
    id: `draft-${Date.now()}`,
    author: me,
    time: "now",
    action: "Holding",
    subject: { type: "basket", id: "chip-kings", name: "Chip Kings" },
    body,
    reactions: [],
  };
}

export function FeedTimeline({ me, initialPosts }: FeedTimelineProps) {
  const [tab, setTab] = useState(TABS[0]);
  const [posts, setPosts] = useState(initialPosts);
  const [composing, setComposing] = useState(false);
  const toast = useToast();
  const visible = tab === "Top" ? [...posts].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : posts;

  function publish(body: string) {
    setPosts([draftPost(me, body), ...posts]);
    setComposing(false);
    toast({ kind: "ok", title: "Posted to your followers" });
  }

  return (
    <div className="flex flex-col gap-4">
      <AppBar
        left={<h1 className="text-page">Feed</h1>}
        right={
          <Button size="sm" icon={composing ? "x" : "plus"} onClick={() => setComposing(!composing)}>
            {composing ? "Cancel" : "Post"}
          </Button>
        }
      />
      <SegmentedControl label="Feed" options={TABS} value={tab} onChange={setTab} />
      {composing ? (
        <Composer label="Share your thesis" placeholder="Share why you bought…" autoFocus onSubmit={publish} onCancel={() => setComposing(false)} plain />
      ) : (
        <button type="button" onClick={() => setComposing(true)} className="flex items-center gap-3 rounded-full py-1.5 text-left text-ink-3 transition-colors hover:text-ink-2 focus-ring max-lg:hidden">
          <Avatar name={me.name} />
          Share why you bought…
        </button>
      )}
      <section aria-label="Posts" className="-mt-1 flex flex-col">
        {visible.map((post) => (
          <ThesisPost key={post.id} post={post} />
        ))}
      </section>
      <p className="text-center text-caption text-ink-3">{DISCLAIMER}</p>
    </div>
  );
}
