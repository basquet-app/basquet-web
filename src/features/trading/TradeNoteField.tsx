import { TextField } from "@/components/forms/TextField";

type TradeNoteFieldProps = {
  value: string;
  onChange: (value: string) => void;
  side: "Buy" | "Sell";
};

// An optional note stays private unless the user chooses a sharing action.
export function TradeNoteField({ value, onChange, side }: TradeNoteFieldProps) {
  return (
    <TextField
      label="Optional note"
      placeholder={side === "Sell" ? "Why did you sell?" : "Why did you buy?"}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      maxLength={280}
      className="w-full text-left"
    />
  );
}
