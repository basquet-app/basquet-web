"use client";

import { useId, type SelectHTMLAttributes } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { FIELD_LABEL, fieldBox } from "./field-styles";

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: { value: string; label: string }[];
  placeholder?: string;
};

// A native select in the text field's box, so phones get their own picker.
export function SelectField({ label, options, placeholder, className, id, ...rest }: SelectFieldProps) {
  const autoId = useId();
  const selectId = id ?? autoId;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={selectId} className={FIELD_LABEL}>
        {label}
      </label>
      <div className={cn(fieldBox(), "relative")}>
        <select id={selectId} className="min-w-0 flex-1 appearance-none bg-transparent text-ink outline-none invalid:text-ink-3" {...rest}>
          {placeholder ? <option value="" disabled>{placeholder}</option> : null}
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-canvas text-ink">
              {o.label}
            </option>
          ))}
        </select>
        <Icon name="chevron-right" size={16} className="pointer-events-none rotate-90 text-ink-2" />
      </div>
    </div>
  );
}
