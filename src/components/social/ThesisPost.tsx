import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { atHandle } from "@/lib/identity";
import type { Post } from "@/types/social";
import { PostMenu } from "./PostMenu";
import { PostSubject } from "./PostSubject";
import { Reactions } from "./Reactions";

type ThesisPostProps = {
  post: Post;
};

export function ThesisPost({ post }: ThesisPostProps) {
  const handle = atHandle(post.author.handle);
  return (
    <article className="group relative flex gap-3 py-5 max-sm:not-first:border-t max-sm:not-first:border-line sm:divider-inset-13">
      <Avatar name={post.author.name} className="max-sm:hidden" />
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div>
          <header className="flex items-center gap-2.5 sm:items-start">
            <Avatar name={post.author.name} size="md" className="sm:hidden" />
            <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-1.5 sm:pt-0.5">
              <span className="font-semibold">{post.author.name}</span>
              <span className="text-small text-ink-3">{post.time}</span>
            </div>
            <div className="-mr-2 sm:-mt-1.5">
              <PostMenu handle={handle} />
            </div>
          </header>
          {post.body ? <p className="mt-2 text-lead whitespace-pre-wrap wrap-anywhere sm:mt-1">{post.body}</p> : null}
        </div>
        {post.preview ? (
          <PostSubject action={post.action} subject={post.subject} preview={post.preview} />
        ) : (
          <span className="flex items-center gap-2 self-start text-small text-ink-2">
            <Icon name={post.subject.type === "stock" ? "trend-up" : "basket"} size={16} />
            {post.action} <span className="font-semibold text-ink">{post.subject.name}</span>
          </span>
        )}
        <Reactions initial={post.reactions} />
      </div>
    </article>
  );
}
