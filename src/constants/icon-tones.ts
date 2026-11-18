import type { IconName } from "@/constants/icons";

// Tinted chip colours per kind of event, shared by activity and notifications.
export const ICON_TONES: Partial<Record<IconName, string>> = {
  plus: "bg-up-soft text-up",
  repeat: "bg-up-soft text-up",
  "trend-up": "bg-up-soft text-up",
  gift: "bg-violet/15 text-violet",
  "arrow-down-left": "bg-sky/15 text-sky",
  deposit: "bg-sky/15 text-sky",
  withdraw: "bg-amber/15 text-amber",
  users: "bg-sky/15 text-sky",
  copy: "bg-sky/15 text-sky",
  swap: "bg-amber/15 text-amber",
  trophy: "bg-gold/15 text-gold",
  wallet: "bg-lime/15 text-lime",
  card: "bg-violet/15 text-violet",
  lock: "bg-amber/15 text-amber",
  shield: "bg-up-soft text-up",
  mail: "bg-sky/15 text-sky",
  sliders: "bg-violet/15 text-violet",
  zap: "bg-lime/15 text-lime",
  pie: "bg-lime/15 text-lime",
  bell: "bg-gold/15 text-gold",
  "trend-down": "bg-down-soft text-down",
  alert: "bg-down-soft text-down",
  "smile-plus": "bg-gold/15 text-gold",
  check: "bg-up-soft text-up",
  "copy-trade": "bg-sky/15 text-sky",
  "arrow-up": "bg-amber/15 text-amber",
  // The app's tones for the glyphs it added (glyphs-more).
  minus: "bg-down-soft text-down",
  sparkle: "bg-lime/15 text-lime",
  globe: "bg-sky/15 text-sky",
  pencil: "bg-sky/15 text-sky",
  bookmark: "bg-gold/15 text-gold",
  search: "bg-sky/15 text-sky",
  send: "bg-violet/15 text-violet",
  help: "bg-sky/15 text-sky",
};

export const NEUTRAL_TONE = "bg-glass-2 text-ink";
