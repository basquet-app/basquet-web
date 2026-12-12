import Link from "next/link";
import { BasketMark } from "@/components/market/BasketMark";
import { PostOptions } from "@/components/social/PostOptions";
import { Reactions } from "@/components/social/Reactions";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { POST_ACTIONS } from "@/constants/post-actions";
import { CopyButton } from "@/features/trading/CopyButton";
import type { Post } from "@/types/social";

// The profile already identifies the author. Lead each post with the asset instead.
export function ProfilePost({ post }: { post: Post }) {
  const { action, subject, preview, author } = post;
  const tone = POST_ACTIONS[action] ?? POST_ACTIONS.Copied;
  const title = (
    <>
      {preview?.items.length ? (
        <BasketMark items={preview.items} />
      ) : (
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-glass-2"><Icon name={tone.icon} size={20} /></span>
      )}
      <span className="min-w-0">
        <span className="block font-semibold wrap-anywhere sm:text-lead">
          <span className={tone.ink}>{action}</span> {subject.name}
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-x-2 text-small text-ink-2">
          {preview ? (
            <>
              <span>{preview.caption.replace(/^(Basket|Stock) · /, "")}</span>
              <Delta size="sm" value={preview.returnPct} />
              <span aria-hidden>·</span>
            </>
          ) : null}
          <span>{post.time}</span>
        </span>
      </span>
    </>
  );
  const heading = "flex min-w-0 items-center gap-3 sm:gap-4";
  return (
    <article className="py-4 sm:py-5">
      <div className="flex items-start justify-between gap-2">
        {preview?.href ? (
          <Link href={preview.href} className={`${heading} rounded-sm transition-opacity hover:opacity-85 focus-ring`}>{title}</Link>
        ) : <div className={heading}>{title}</div>}
        <PostOptions post={post} />
      </div>
      {post.body ? <p className="mt-3 text-body whitespace-pre-wrap text-ink-2 wrap-anywhere sm:ml-16">{post.body}</p> : null}
      <div className="mt-2 flex items-center justify-between gap-2 sm:ml-16">
        <Reactions compact postId={post.id} initial={post.reactions} />
        <CopyButton compact plain subject={subject} authorHandle={author.handle} />
      </div>
    </article>
  );
}
