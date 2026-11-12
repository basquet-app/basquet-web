"use client";

import { MenuItem } from "@/components/menus/MenuItem";
import { MenuPanel } from "@/components/menus/MenuPanel";
import { Button } from "@/components/ui/Button";
import { NO_HOVER_FILL } from "@/components/ui/button-styles";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useDismissable } from "@/hooks/useDismissable";
import { useSignedIn } from "@/hooks/useSignedIn";
import { atHandle } from "@/lib/identity";
import { cn } from "@/lib/cn";
import { useSafety } from "./useSafety";

type SafetyMenuProps = {
  handle: string;
  /** On a post, Report sits above Block. */
  postId?: string;
  className?: string;
};

// A quiet "⋯" on posts and profiles: report the post, block the person. Hidden on your own and for guests.
export function SafetyMenu({ handle, postId, className }: SafetyMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const me = useCurrentUser();
  const signedIn = useSignedIn();
  const safety = useSafety();
  if (!signedIn || !handle || handle === me.handle) return null;

  const choose = (action: () => void) => () => {
    setOpen(false);
    action();
  };

  return (
    <div ref={ref} className={cn("relative", className)}>
      <Button variant="ghost" size="sm" icon="more" className={NO_HOVER_FILL} aria-label={postId ? "Post options" : "Profile options"} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      {open ? (
        <MenuPanel label={postId ? "Post options" : "Profile options"} className="top-10 right-0">
          {postId ? (
            <MenuItem icon="alert" onSelect={choose(() => safety.report(postId))}>
              Report post
            </MenuItem>
          ) : (
            <MenuItem icon="alert" onSelect={choose(() => safety.reportProfile(handle))}>
              Report profile
            </MenuItem>
          )}
          <MenuItem icon="lock" tone="danger" onSelect={choose(() => safety.block(handle))}>
            Block {atHandle(handle)}
          </MenuItem>
        </MenuPanel>
      ) : null}
    </div>
  );
}
