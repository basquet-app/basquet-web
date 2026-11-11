import type { AllocationItem } from "./stock";

export type SearchHit = {
  id: string;
  kind: "basket" | "stock" | "person";
  title: string;
  caption: string;
  href: string;
  change?: number;
  items: AllocationItem[];
};
