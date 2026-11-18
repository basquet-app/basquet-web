"use client";

import { useContext, useEffect, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { CurrentUserContext } from "@/hooks/useCurrentUser";
import { searchPeople } from "@/services/client/search";
import type { Person } from "@/types/person";

const SHOWN = 4;
// Waits for a pause in typing, so each letter doesn't send a search.
const WAIT_MS = 250;

type PeopleSuggestProps = { query: string; onPick: (person: Person) => void };

// Basquet people matching what's typed in To, so a gift goes to the right account. Hidden for an email, an empty field,
// or once the field holds exactly the person picked.
export function PeopleSuggest({ query, onPick }: PeopleSuggestProps) {
  const q = query.trim().replace(/^@/, "");
  const me = useContext(CurrentUserContext)?.handle;
  const [people, setPeople] = useState<Person[]>([]);
  const looking = q.length > 0 && !q.includes("@");

  useEffect(() => {
    if (!looking) return;
    let current = true;
    const timer = setTimeout(() => {
      searchPeople(q).then((found) => current && setPeople(found), () => current && setPeople([]));
    }, WAIT_MS);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [q, looking]);

  const shown = looking ? people.filter((p) => p.handle !== me).slice(0, SHOWN) : [];
  if (!shown.length || shown.some((p) => p.handle.toLowerCase() === q.toLowerCase())) return null;
  return (
    <ul aria-label="People on Basquet" className="-mt-3 overflow-hidden rounded-md bg-glass-2 shadow-hairline">
      {shown.map((p) => (
        <li key={p.handle} className="not-first:border-t not-first:border-line">
          <button type="button" onClick={() => onPick(p)} aria-label={`Send to ${p.name}`} className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-glass-3 focus-ring">
            <Avatar name={p.name} src={p.avatar} size="md" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{p.name}</span>
              <span className="block truncate text-small text-ink-2">@{p.handle} on Basquet</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
