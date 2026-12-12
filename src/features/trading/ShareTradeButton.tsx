"use client";

import { useState } from "react";
import { ShareToXButton } from "@/components/social/ShareToXButton";
import { Button } from "@/components/ui/Button";
import { useMyPosts, type TradePost } from "@/features/feed/my-posts-context";
import { TradeNoteField } from "./TradeNoteField";

// X uses the basket link unless the user has explicitly published this trade to Feed.
type Props = {
  trade: TradePost;
  text: string;
  onNote: (note: string) => void;
  postId?: string;
  onPosted: (id: string) => void;
};

export function ShareTradeButton({ trade, text, onNote, postId, onPosted }: Props) {
  const note = trade.body;
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const { share } = useMyPosts();

  async function publish() {
    if (busy || postId) return;
    setBusy(true);
    setFailed(false);
    try {
      onPosted(await share({ ...trade, body: note.trim() }));
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex w-full flex-col gap-4">
      {postId && <p className="text-small text-ink-2 wrap-anywhere">{note.trim() || text}</p>}
      {!postId && <TradeNoteField value={note} onChange={onNote} side={trade.action === "Sold" ? "Sell" : "Buy"} />}
      {failed && <p role="alert" className="text-small text-down">Couldn’t post. Try again.</p>}
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="md" variant="primary" disabled={!!postId} loading={busy} onClick={publish}>
          {postId ? "Posted to Feed" : "Post to Feed"}
        </Button>
        <ShareToXButton size="md" variant="tertiary" text={note.trim() || text} path={postId ? `/p/${postId}` : `/baskets/${trade.basketId}`} />
      </div>
    </div>
  );
}
