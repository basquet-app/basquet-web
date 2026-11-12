"use client";

import { useId } from "react";
import { Icon } from "@/components/ui/Icon";
import { useListbox } from "@/hooks/useListbox";
import { cn } from "@/lib/cn";
import { FIELD_LABEL, fieldBox } from "./field-styles";

type SelectFieldProps = {
  label: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

// A pick-one menu in the text field's box, drawn in our own style rather than the browser's, with the same keyboard as a native select.
export function SelectField({ label, options, value, onChange, placeholder, className }: SelectFieldProps) {
  const id = useId();
  const { ref, listRef, ...list } = useListbox(options, value, onChange);
  const current = options[list.selected];
  return (
    <div ref={ref} className={cn("relative flex min-w-0 flex-col gap-1.5", className)}>
      <span id={`${id}-label`} className={FIELD_LABEL}>
        {label}
      </span>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={list.open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={list.open && list.active >= 0 ? `${id}-${list.active}` : undefined}
        onClick={list.toggle}
        onKeyDown={list.onKeyDown}
        className={cn(fieldBox(), "w-full text-left focus-ring")}
      >
        <span id={`${id}-value`} className={cn("min-w-0 flex-1 truncate", !current && "text-ink-3")}>
          {current?.label ?? placeholder}
        </span>
        <Icon name="chevron-right" size={16} className={cn("text-ink-2 transition-transform", list.open ? "-rotate-90" : "rotate-90")} />
      </button>
      {list.open ? (
        <div
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="surface-popover glass-rim absolute top-full right-0 left-0 z-40 mt-1.5 flex max-h-72 flex-col overflow-y-auto overscroll-contain rounded-md p-1.5"
        >
          {options.map((option, index) => (
            <div
              key={option.value}
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === list.selected}
              onMouseEnter={() => list.highlight(index)}
              // Mouse down, not click: choosing must not move focus off the button first.
              onMouseDown={(event) => {
                event.preventDefault();
                list.choose(index);
              }}
              className={cn(
                "flex min-h-11 flex-none cursor-pointer items-center justify-between gap-3 rounded-sm px-4 text-body font-medium",
                index === list.active && "bg-glass-3",
                index === list.selected && "font-semibold",
              )}
            >
              <span className="truncate">{option.label}</span>
              {index === list.selected ? <Icon name="check" size={16} className="flex-none text-lime" /> : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
