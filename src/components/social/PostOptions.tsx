"use client";

import { useState } from "react";
import { MenuItem } from "@/components/menus/MenuItem";
import { OptionsMenu } from "@/components/menus/OptionsMenu";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { atHandle } from "@/lib/identity";
import type { Post } from "@/types/social";
import { BlockDialog } from "./BlockDialog";
import { useModeration } from "./useModeration";

// ⋯ on someone else's post: report it, or block its author. None on your own posts.
export function PostOptions({ post }: { post: Post }) {
  const me = useCurrentUser().handle;
  const { signedIn, signIn, reportPost } = useModeration();
  const [blocking, setBlocking] = useState<string | null>(null);
  // A feed has many posts, so each post's dialog joins the page only once it's first asked for.
  const [asked, setAsked] = useState(false);
  const author = post.author.handle;
  if (!author || author === me) return null;
  return (
    <>
      <OptionsMenu label="Post options">
        {(close) => (
          <>
            <MenuItem icon="alert" onSelect={() => { close(); reportPost(post.id); }}>Report post</MenuItem>
            <MenuItem icon="lock" tone="danger" onSelect={() => { close(); if (!signedIn) return signIn(); setAsked(true); setBlocking(author); }}>
              Block {atHandle(author)}
            </MenuItem>
          </>
        )}
      </OptionsMenu>
      {asked ? <BlockDialog handle={blocking} onClose={() => setBlocking(null)} /> : null}
    </>
  );
}
