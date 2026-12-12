import Link from "next/link";
import type { ReactNode } from "react";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { POST_ACTIONS } from "@/constants/post-actions";
import { cn } from "@/lib/cn";
import type { Post } from "@/types/social";
import { PersonLink } from "./PersonLink";
import { PostOptions } from "./PostOptions";
import { Reactions } from "./Reactions";

type FeedRowProps = {
  post: Post;
  /** Sits on the right before ⋯, e.g. Copy. */
  action?: ReactNode;
};

// One trade in the feed: "Nia bought Moonshots 2h" with Copy and ⋯, their note, then the basket's logos and return
// with reactions below. Rows in the same day are split by a line.
export function FeedRow({ post, action }: FeedRowProps) {
  const a = POST_ACTIONS[post.action] ?? POST_ACTIONS.Copied;
  const preview = post.preview;
  const subject = preview?.href ? (
    <Link href={preview.href} className="rounded-sm transition-opacity hover:opacity-80 focus-ring">{post.subject.name}</Link>
  ) : (
    <span>{post.subject.name}</span>
  );
  return (
    <article className="flex gap-3 py-4 sm:gap-4 sm:py-5 [article+&]:border-t [article+&]:border-line">
      <PersonLink handle={post.author.handle} className="flex-none">
        <Avatar name={post.author.name} src={post.author.avatar} size="xl" className="size-10 sm:size-12" />
      </PersonLink>
      <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-2 gap-y-2">
        <p className="col-span-2 self-start text-body font-semibold wrap-anywhere sm:col-span-1 sm:text-lead">
          <PersonLink handle={post.author.handle} className="font-semibold">{post.author.name}</PersonLink>{" "}
          <span className={cn("lowercase", a.ink)}>{post.action}</span> {subject}
          <span className="ml-2 text-small font-normal text-ink-2">{post.time}</span>
        </p>
        <div className="col-start-2 row-start-4 -my-1 self-center max-sm:col-span-2 max-sm:justify-self-end sm:row-start-1 sm:self-start">{action}</div>
        <div className="col-start-3 row-start-1 -mt-1 self-start"><PostOptions post={post} /></div>
        {post.body ? <p className="col-span-3 row-start-2 text-body whitespace-pre-wrap text-ink-2 wrap-anywhere">{post.body}</p> : null}
        <div className="col-span-3 row-start-3 flex flex-wrap items-center justify-between gap-3">
          {preview ? (
            <span className="flex flex-wrap items-center gap-2 text-small text-ink-2">
              <Spheres items={preview.items} size={28} />
              <span className="whitespace-nowrap">{preview.caption.replace(/^(Basket|Stock) · /, "")}</span>
              <span aria-hidden>·</span>
              <Delta value={preview.returnPct} size="sm" />
            </span>
          ) : (
            <span />
          )}
        </div>
        <div className="col-start-1 row-start-4 min-w-0 sm:col-span-3"><Reactions compact postId={post.id} initial={post.reactions} /></div>
      </div>
    </article>
  );
}
