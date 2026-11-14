"use client";

import { useRouter } from "next/navigation";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { atHandle } from "@/lib/identity";
import { blockPerson, reportPerson, reportPost } from "@/services/client/posts";

// Report a post or block a person (Apple requires both for user posts); blocking refreshes so their posts disappear.
export function useSafety() {
  const toast = useToast();
  const router = useRouter();
  const fail = (title: string) => (error: unknown) => toast({ kind: "err", title, description: errorMessage(error) });

  return {
    report: (postId: string) =>
      reportPost(postId)
        .then(() => toast({ kind: "ok", title: "Thanks for reporting", description: "We’ll review this post." }))
        .catch(fail("Couldn’t report this post")),
    reportProfile: (handle: string) =>
      reportPerson(handle)
        .then(() => toast({ kind: "ok", title: "Thanks for reporting", description: "We’ll review this profile." }))
        .catch(fail("Couldn’t report this profile")),
    block: (handle: string) =>
      blockPerson(handle)
        .then(() => {
          toast({ kind: "ok", title: `Blocked ${atHandle(handle)}`, description: "You won’t see each other’s posts, and you’ll stop following each other." });
          router.refresh();
        })
        .catch(fail(`Couldn’t block ${atHandle(handle)}`)),
  };
}
