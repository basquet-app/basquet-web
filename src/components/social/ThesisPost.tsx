import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import type { Post } from "@/types/social";
import { PersonLink } from "./PersonLink";
import { PostFollow } from "./PostFollow";
import { PostSubject } from "./PostSubject";
import { Reactions } from "./Reactions";
import { SafetyMenu } from "./SafetyMenu";

type ThesisPostProps = {
  post: Post;
};

export function ThesisPost({ post }: ThesisPostProps) {
  return (
    <article className="group relative flex gap-3 py-4 max-sm:not-first:border-t max-sm:not-first:border-line sm:divider-inset-13">
      <PersonLink handle={post.author.handle} className="max-sm:hidden">
        <Avatar name={post.author.name} src={post.author.avatar} />
      </PersonLink>
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <div>
          <header className="flex min-h-9 items-center gap-2.5 sm:items-start">
            <PersonLink handle={post.author.handle} className="sm:hidden">
              <Avatar name={post.author.name} src={post.author.avatar} size="md" />
            </PersonLink>
            <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-1.5 sm:pt-0.5">
              <PersonLink handle={post.author.handle} className="font-semibold">
                {post.author.name}
              </PersonLink>
              <span className="text-small text-ink-3">{post.time}</span>
            </div>
            <PostFollow author={post.author} />
            <SafetyMenu handle={post.author.handle} postId={post.id} className="-mr-2" />
          </header>
          {post.body ? <p className="mt-2 text-lead whitespace-pre-wrap wrap-anywhere sm:mt-1">{post.body}</p> : null}
        </div>
        {/* The trade and its reactions share one line, so a post nobody has reacted to yet has no empty row under it. */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {post.preview ? (
            <PostSubject action={post.action} subject={post.subject} preview={post.preview} />
          ) : (
            <span className="flex items-center gap-2 text-small text-ink-2">
              <Icon name={post.subject.type === "stock" ? "trend-up" : "basket"} size={16} />
              {post.action} <span className="font-semibold text-ink">{post.subject.name}</span>
            </span>
          )}
          <Reactions postId={post.id} initial={post.reactions} />
        </div>
      </div>
    </article>
  );
}
