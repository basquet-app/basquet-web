"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FIELD_LABEL, fieldBox } from "./field-styles";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> & {
  label?: string;
  hint?: string;
  error?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
};

export function TextField({ label, hint, error, prefix, suffix, className, id, disabled, ...rest }: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const message = error ?? hint;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", disabled && "opacity-45", className)}>
      {label ? (
        <label htmlFor={inputId} className={FIELD_LABEL}>
          {label}
        </label>
      ) : null}
      <div className={fieldBox(Boolean(error))}>
        {prefix ? <span className="inline-flex text-ink-2">{prefix}</span> : null}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? `${inputId}-hint` : undefined}
          className="min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-3 disabled:cursor-not-allowed"
          {...rest}
        />
        {suffix ? <span className="inline-flex text-ink-2">{suffix}</span> : null}
      </div>
      {message ? (
        <span id={`${inputId}-hint`} className={cn("text-caption", error ? "text-down" : "text-ink-2")}>
          {message}
        </span>
      ) : null}
    </div>
  );
}
