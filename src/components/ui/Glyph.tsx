import { Icon } from "./Icon";
import type { IconName } from "@/constants/icons";
import { GLYPHS } from "./glyphs";
import { ACCOUNT_GLYPHS } from "./glyphs-account";
import { EVENT_GLYPHS } from "./glyphs-events";

// Duotone icons for content (activity, notifications, states). Menus and controls keep the plain line Icon.
type GlyphProps = {
  icon: IconName;
  size?: number;
};

export function Glyph({ icon, size = 22 }: GlyphProps) {
  const glyph = GLYPHS[icon] ?? ACCOUNT_GLYPHS[icon] ?? EVENT_GLYPHS[icon];
  if (!glyph) return <Icon name={icon} size={size - 2} />;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {glyph}
    </svg>
  );
}
