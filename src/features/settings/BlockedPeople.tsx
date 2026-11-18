"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/toasts/useToast";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { atHandle } from "@/lib/identity";
import { blockPerson } from "@/services/client/posts";
import type { Person } from "@/types/person";
import { ROW_BUTTON } from "./row-button";
import { SettingsSection } from "./SettingsSection";

// People you blocked, each with Unblock; their posts show again once unblocked.
export function BlockedPeople({ people }: { people: Person[] }) {
  const [shown, setShown] = useState(people);
  const [busy, setBusy] = useState<string | null>(null);
  const toast = useToast();
  const router = useRouter();

  async function unblock(person: Person) {
    setBusy(person.handle);
    try {
      await blockPerson(person.handle, false);
      setShown((list) => list.filter((p) => p.handle !== person.handle));
      toast({ kind: "ok", title: `Unblocked ${atHandle(person.handle)}` });
      router.refresh();
    } catch {
      toast({ kind: "err", title: `Couldn’t unblock ${atHandle(person.handle)}`, description: "Try again in a moment." });
    } finally {
      setBusy(null);
    }
  }

  return (
    <SettingsSection title="Blocked people" description="You won’t see their posts, and they can’t follow you.">
      {shown.length ? (
        <ul className="flex flex-col">
          {shown.map((p) => (
            <li key={p.handle} className="flex items-center gap-3 py-2.5">
              <Avatar name={p.name} src={p.avatar} size="md" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{p.name}</span>
                <span className="block truncate text-small text-ink-2">{atHandle(p.handle)}</span>
              </span>
              <Button variant="tertiary" size="sm" disabled={busy === p.handle} onClick={() => unblock(p)} className={ROW_BUTTON}>
                Unblock
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-small text-ink-2">You haven’t blocked anyone. Block someone from their profile or a post’s menu.</p>
      )}
    </SettingsSection>
  );
}
