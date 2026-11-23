"use client";

import { TextField } from "@/components/forms/TextField";
import { TextButton } from "@/components/ui/TextButton";

type AddressFieldProps = { value: string; onChange: (value: string) => void; error?: string };

// Where the money goes. Empty, it offers Paste (nobody types 42 characters); filled, Clear. A browser that won't read the
// clipboard leaves the field as it was, for a normal paste.
export function AddressField({ value, onChange, error }: AddressFieldProps) {
  async function paste() {
    const text = (await navigator.clipboard?.readText().catch(() => "")) ?? "";
    if (text.trim()) onChange(text.trim());
  }
  return (
    <TextField
      label="Send to"
      placeholder="Base wallet address, 0x…"
      autoComplete="off"
      autoCapitalize="none"
      spellCheck={false}
      value={value}
      error={error}
      hint="On Base only. USDC sent on another network can’t be recovered."
      onChange={(e) => onChange(e.target.value)}
      suffix={
        value ? (
          <TextButton onClick={() => onChange("")}>Clear</TextButton>
        ) : (
          <TextButton onClick={paste} className="text-lime">
            Paste
          </TextButton>
        )
      }
      className="w-full text-left"
    />
  );
}
