"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MenuItem } from "@/components/menus/MenuItem";
import { MenuSeparator } from "@/components/menus/MenuSeparator";
import { OptionsMenu } from "@/components/menus/OptionsMenu";
import { BlockDialog } from "@/components/social/BlockDialog";
import { useModeration } from "@/components/social/useModeration";
import { SITE_URL } from "@/constants/env";
import { useShareLink } from "@/hooks/useShareLink";
import { atHandle } from "@/lib/identity";
import { xIntentUrl } from "@/lib/share";
import type { Person } from "@/types/person";

type ProfileOptionsProps = { person: Person; mine: boolean; blocked: boolean; className?: string };

// ⋯ on a profile: share it (link or X); on someone else's also report, block (then leave for the feed), or unblock.
export function ProfileOptions({ person, mine, blocked, className }: ProfileOptionsProps) {
  const router = useRouter();
  const share = useShareLink();
  const { signedIn, signIn, reportPerson, unblock } = useModeration();
  const [blocking, setBlocking] = useState<string | null>(null);
  const url = `${SITE_URL}/people/${encodeURIComponent(person.handle)}`;
  const xText = mine ? "My baskets on Basquet" : `${person.name}'s baskets on Basquet`;
  const handle = atHandle(person.handle);
  return (
    <>
      <OptionsMenu label={mine ? "Share profile" : "Profile options"} className={className}>
        {(close) => (
          <>
            <MenuItem icon="share" onSelect={() => { close(); share({ url, title: `${person.name} on Basquet`, copied: "Link copied" }); }}>Share profile</MenuItem>
            <MenuItem icon="x-logo" onSelect={() => { close(); window.open(xIntentUrl(xText, url), "_blank", "noopener,noreferrer"); }}>Share to X</MenuItem>
            {mine ? null : (
              <>
                <MenuSeparator />
                <MenuItem icon="alert" onSelect={() => { close(); reportPerson(person.handle); }}>Report profile</MenuItem>
                {blocked ? (
                  <MenuItem icon="lock" onSelect={() => { close(); unblock(person.handle); }}>Unblock {handle}</MenuItem>
                ) : (
                  <MenuItem icon="lock" tone="danger" onSelect={() => { close(); if (signedIn) setBlocking(person.handle); else signIn(); }}>Block {handle}</MenuItem>
                )}
              </>
            )}
          </>
        )}
      </OptionsMenu>
      <BlockDialog handle={blocking} onClose={() => setBlocking(null)} onBlocked={() => router.push("/feed")} />
    </>
  );
}
