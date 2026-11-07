import { formatUsd } from "./format";

export function sanitizeAmount(raw: string) {
  return raw
    .replace(/[^0-9.]/g, "")
    .replace(/(\..*)\./g, "$1")
    .replace(/^(\d*\.\d{0,2}).*$/, "$1");
}

type AmountCheck = {
  value: string;
  balance?: number;
  min?: number;
  note?: string;
};

export function amountHint({ value, balance, min = 1, note }: AmountCheck) {
  const n = parseFloat(value) || 0;
  if (balance != null && n > balance) {
    return { text: `That’s more than your ${formatUsd(balance)} balance. Lower the amount or add funds.`, error: true };
  }
  if (value !== "" && n < min) return { text: `The minimum is ${formatUsd(min)}.`, error: true };
  if (note) return { text: note, error: false };
  if (balance != null) return { text: `${formatUsd(balance)} available`, error: false };
  return null;
}
