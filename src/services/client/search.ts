import { api } from "@/api/browser";
import { toWebHref, withColors } from "@/api/mappers";
import type { SearchDto, SearchHitDto } from "@/api/types";
import type { Person } from "@/types/person";
import type { SearchHit } from "@/types/search";

const toHit = (h: SearchHitDto): SearchHit => ({ ...h, href: toWebHref(h.href), items: withColors(h.items ?? []) });
const personHit = (p: Person): SearchHit => ({ id: `person:${p.handle}`, kind: "person", title: p.name, caption: `@${p.handle}`, href: `/people/${p.handle}`, items: [] });

// Baskets, stocks and people that match; an empty query returns what's trending.
export async function searchCatalog(query: string): Promise<SearchHit[]> {
  const dto = await api<SearchDto>(`/search?q=${encodeURIComponent(query.trim())}`);
  return [...dto.baskets.map(toHit), ...dto.stocks.map(toHit), ...dto.people.map(personHit)];
}
