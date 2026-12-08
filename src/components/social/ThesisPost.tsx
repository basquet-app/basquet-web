import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { POST_ACTIONS } from "@/constants/post-actions";
import { atHandle } from "@/lib/identity";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import type { Post } from "@/types/social";
import { PersonLink } from "./PersonLink";
import { PostOptions } from "./PostOptions";
import { PostSubject } from "./PostSubject";
import { Reactions } from "./Reactions";

type ThesisPostProps = {
  post: Post;
  /** Sits at the right of the basket row, e.g. Copy. */
  action?: ReactNode;
};

// A post like the app's, divided from the next by a line: who (with a badge for what they did), "Bought · @handle · 1d", ⋯ to follow,
// report or block, their note and the basket row with Copy, then reactions, indented to the name.
export function ThesisPost({ post, action }: ThesisPostProps) {
  const a = POST_ACTIONS[post.action] ?? POST_ACTIONS.Copied;
  return (
    <article className="flex flex-col gap-3.5 py-5 first:pt-1 not-first:border-t not-first:border-line">
      <header className="flex items-center gap-3">
        <PersonLink handle={post.author.handle} className="relative flex-none">
          <Avatar name={post.author.name} src={post.author.avatar} />
          <span className={cn("absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full border-2 border-canvas", a.badge)}>
            <Icon name={a.icon} size={10} strokeWidth={3} className={a.badgeInk} />
          </span>
        </PersonLink>
        <div className="min-w-0 flex-1">
          <PersonLink handle={post.author.handle} className="block truncate font-semibold">
            {post.author.name}
          </PersonLink>
          <p className="truncate text-small text-ink-3">
            <span className={cn("font-semibold", a.ink)}>{post.action}</span> · {atHandle(post.author.handle)} · {post.time}
          </p>
        </div>
        <PostOptions post={post} />
      </header>
      {/* Everything under the header lines up with the name, past the avatar. */}
      <div className="flex flex-col gap-3 pl-13">
        {post.body ? <p className="text-lead whitespace-pre-wrap wrap-anywhere">{post.body}</p> : null}
        {post.preview ? (
          <PostSubject subject={post.subject} preview={post.preview} action={action} />
        ) : (
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-small text-ink-2">
              <Icon name={post.subject.type === "stock" ? "trend-up" : "basket"} size={16} />
              <span className="font-semibold text-ink">{post.subject.name}</span>
            </span>
            {action}
          </div>
        )}
        <Reactions postId={post.id} initial={post.reactions} />
      </div>
    </article>
  );
}
