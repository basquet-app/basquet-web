import Link from "next/link";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { TextLink } from "@/components/ui/TextLink";
import type { Post } from "@/types/social";

// What other people just did: who and what, its return and when, with the logos on the right.
export function FriendsMoves({ moves, size = "sm" }: { moves: Post[]; size?: "sm" | "md" }) {
  if (!moves.length) return null;
  return (
    <section className="flex flex-col gap-3">
      <SectionHead size={size} title="Friends" action={<TextLink href="/feed">See all</TextLink>} />
      <ul className="flex flex-col">
        {moves.map((p) => (
          <li key={p.id}>
            <Link
              href={p.subject.type === "basket" ? `/baskets/${p.subject.id}` : "/feed"}
              className="flex items-center gap-3 rounded-md px-4 py-2 transition-colors hover:bg-glass focus-ring max-lg:-mx-2 max-lg:px-2"
            >
              <Avatar name={p.author.name} size="md" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-control text-ink-2">
                  <span className="font-semibold text-ink">{p.author.name.split(" ")[0]}</span> {p.action.toLowerCase()}{" "}
                  <span className="font-semibold text-ink">{p.subject.name}</span>
                </span>
                <span className="flex items-center gap-1.5 text-small text-ink-3">
                  {p.preview ? <Delta value={p.preview.returnPct} size="sm" /> : null}· {p.time}
                </span>
              </span>
              {p.preview ? <Spheres items={p.preview.items.slice(0, 2)} size={28} /> : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
