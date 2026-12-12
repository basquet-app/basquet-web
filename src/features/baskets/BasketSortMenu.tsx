"use client";

import { Button } from "@/components/ui/Button";
import { MenuItem } from "@/components/menus/MenuItem";
import { MenuPanel } from "@/components/menus/MenuPanel";
import { useDismissable } from "@/hooks/useDismissable";
import { BASKET_SORTS, type BasketSort } from "./filter-baskets";

type BasketSortMenuProps = {
  value: BasketSort;
  onChange: (sort: BasketSort) => void;
};

// Sort button that opens a short menu of orders, with the current one filled.
export function BasketSortMenu({ value, onChange }: BasketSortMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  return (
    <div ref={ref} className="relative">
      <Button variant="ghost" icon="sort" className="px-3 text-control text-ink-2" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        Sort: {BASKET_SORTS[value]}
      </Button>
      {open ? (
        <MenuPanel label="Sort baskets" className="top-14 right-0">
          {(Object.keys(BASKET_SORTS) as BasketSort[]).map((key) => (
            <MenuItem
              key={key}
              selected={key === value}
              onSelect={() => {
                onChange(key);
                setOpen(false);
              }}
            >
              {BASKET_SORTS[key]}
            </MenuItem>
          ))}
        </MenuPanel>
      ) : null}
    </div>
  );
}
