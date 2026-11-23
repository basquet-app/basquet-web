"use client";

import { useRouter } from "next/navigation";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useFollowing } from "@/hooks/useFollowing";
import { useSignedIn } from "@/hooks/useSignedIn";
import { atHandle } from "@/lib/identity";
import { reportPerson, reportPost, setBlocked } from "@/services/client/moderation";

// Report and block, with the app's toasts. Guests are asked to sign in instead.
export function useModeration() {
  const toast = useToast();
  const router = useRouter();
  const signedIn = useSignedIn();
  const signIn = useSignInPrompt();
  const { forget } = useFollowing();

  const report = (send: () => Promise<unknown>, what: "post" | "profile") => {
    if (!signedIn) return signIn();
    send()
      .then(() => toast({ kind: "ok", title: "Thanks for reporting", description: `We’ll review this ${what}.` }))
      .catch((e) => toast({ kind: "err", title: what === "post" ? "Couldn’t report" : "Couldn’t report this profile", description: errorMessage(e) }));
  };

  return {
    signedIn,
    signIn,
    reportPost: (postId: string) => report(() => reportPost(postId), "post"),
    reportPerson: (handle: string) => report(() => reportPerson(handle), "profile"),
    // Throws so the confirm dialog can stay open; every page reloads so their posts and follows disappear.
    async block(handle: string) {
      await setBlocked(handle, true);
      forget(handle);
      toast({ kind: "ok", title: `Blocked ${atHandle(handle)}` });
      router.refresh();
    },
    unblock(handle: string) {
      setBlocked(handle, false)
        .then(() => {
          toast({ kind: "ok", title: `Unblocked ${atHandle(handle)}` });
          router.refresh();
        })
        .catch((e) => toast({ kind: "err", title: "Couldn’t unblock", description: errorMessage(e) }));
    },
  };
}
