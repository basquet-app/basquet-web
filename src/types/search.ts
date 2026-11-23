import type { Person } from "./person";
import type { AllocationItem } from "./stock";

export type SearchHit = {
  /** For people: their photo, or initials when there is none. */
  person?: Person;
  id: string;
  kind: "basket" | "stock" | "person";
  title: string;
  caption: string;
  href: string;
  change?: number;
  items: AllocationItem[];
};
