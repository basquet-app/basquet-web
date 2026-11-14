import type { IconName } from "./icons";

export type PaymentMethodId = "balance";

export type PaymentMethod = {
  id: PaymentMethodId;
  title: string;
  detail: string;
  icon?: IconName;
  cta: string;
  /** "down" turns the detail red, e.g. a balance too small for the amount. */
  tone?: "down";
};
