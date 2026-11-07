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
  /** Subject and preview for posts you write here. */
  draftAbout: Pick<Post, "action" | "subject" | "preview">;
};

const TABS = ["Following", "Everyone", "Top"];

function draftPost(me: Person, about: FeedTimelineProps["draftAbout"], body: string): Post {
  return { id: `draft-${Date.now()}`, author: me, time: "now", ...about, body, reactions: [] };
}

export function FeedTimeline({ me, initialPosts, draftAbout }: FeedTimelineProps) {
  const [tab, setTab] = useState(TABS[0]);
  const [posts, setPosts] = useState(initialPosts);
  const [composing, setComposing] = useState(false);
  const toast = useToast();
  const visible = tab === "Top" ? [...posts].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : posts;

  function publish(body: string) {
    setPosts([draftPost(me, draftAbout, body), ...posts]);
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
      <Composer
        key={composing ? "open" : "closed"}
        label="Share your thesis"
        placeholder="Share why you bought…"
        autoFocus={composing}
        onSubmit={publish}
        leading={<Avatar name={me.name} />}
        soft
        className={composing ? undefined : "max-lg:hidden"}
      />
      <section aria-label="Posts" className="-mt-1 flex flex-col">
        {visible.map((post) => (
          <ThesisPost key={post.id} post={post} />
        ))}
      </section>
      <p className="text-center text-caption text-ink-3">{DISCLAIMER}</p>
    </div>
  );
}
