export const STOCK_ICON_SIZES = {
  20: "size-5 text-tiny",
  22: "size-5.5 text-tiny",
  24: "size-6 text-tiny",
  26: "size-6.5 text-caption",
  28: "size-7 text-caption",
  30: "size-7.5 text-caption",
  32: "size-8 text-small",
  34: "size-8.5 text-control",
  36: "size-9 text-body",
  40: "size-10 text-lead",
  44: "size-11 text-section",
} as const;

export type StockIconSize = keyof typeof STOCK_ICON_SIZES;
