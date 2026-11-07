import { TextField } from "@/components/forms/TextField";

type TradeNoteFieldProps = {
  value: string;
  onChange: (value: string) => void;
  side: "Buy" | "Sell";
};

// Optional "why" on a finished trade; the trade is shared to Feed with or without it.
export function TradeNoteField({ value, onChange, side }: TradeNoteFieldProps) {
  return (
    <TextField
      label="Add a note (optional)"
      placeholder={side === "Sell" ? "Why did you sell?" : "Why did you buy?"}
      hint="Your trade shows on Feed and the basket page."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      maxLength={280}
      className="w-full text-left"
    />
  );
}
