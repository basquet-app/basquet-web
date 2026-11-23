import { api } from "@/api/browser";
import { toWebHref, withColors } from "@/api/mappers";
import type { SearchDto, SearchHitDto } from "@/api/types";
import type { Person } from "@/types/person";
import type { SearchHit } from "@/types/search";

// The backend sends a stock to a basket holding it (the app's choice); the web has a page for each stock.
const hrefOf = (h: SearchHitDto) => (h.kind === "stock" && h.id.startsWith("stock:") ? `/stocks/${encodeURIComponent(h.id.slice(6))}` : toWebHref(h.href));
const toHit = (h: SearchHitDto): SearchHit => ({ ...h, href: hrefOf(h), items: withColors(h.items ?? []) });
const personHit = (p: Person): SearchHit => ({ id: `person:${p.handle}`, kind: "person", title: p.name, caption: `@${p.handle}`, href: `/people/${encodeURIComponent(p.handle)}`, items: [], person: p });

// Basquet people matching a name or handle, e.g. while typing who a gift is for.
export async function searchPeople(query: string): Promise<Person[]> {
  return (await api<SearchDto>(`/search?q=${encodeURIComponent(query.trim())}`)).people;
}

// Baskets, stocks and people that match; an empty query returns what's trending.
export async function searchCatalog(query: string): Promise<SearchHit[]> {
  const dto = await api<SearchDto>(`/search?q=${encodeURIComponent(query.trim())}`);
  return [...dto.baskets.map(toHit), ...dto.stocks.map(toHit), ...dto.people.map(personHit)];
}
