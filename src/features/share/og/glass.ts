import { OG } from "@/constants/og-theme";

// next/og has no backdrop blur, so the share cards' glass is drawn: a translucent gradient fill, a bright top rim,
// a darker lower edge and a soft drop shadow, which together read as a raised frosted pill.
export const GLASS_PILL = {
  backgroundImage: "linear-gradient(160deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0.02) 100%)",
  backgroundColor: "rgba(21,22,19,0.72)",
  border: "1.5px solid rgba(255,255,255,0.14)",
  boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.28), inset 0 -2px 0 rgba(0,0,0,0.35), 0 14px 28px rgba(0,0,0,0.55)",
};

// The action: glossy lime, lit from the top, sitting on a shadow so it reads as the thing to press.
export const LIME_PILL = {
  backgroundImage: `linear-gradient(180deg, #e6fb93 0%, ${OG.lime} 48%, #b9d850 100%)`,
  border: "1.5px solid rgba(255,255,255,0.55)",
  boxShadow: "inset 0 2px 0 rgba(255,255,255,0.7), inset 0 -3px 0 rgba(60,80,0,0.28), 0 18px 40px rgba(0,0,0,0.6), 0 0 60px rgba(212,243,107,0.18)",
};

// The design system's Backdrop: smoky light from the top left, a lime ember behind the action.
export const BACKDROP = {
  backgroundColor: OG.canvas,
  backgroundImage: `radial-gradient(circle at 8% 0%, ${OG.glow} 0%, transparent 45%), radial-gradient(circle at 78% 62%, ${OG.glow2} 0%, transparent 42%)`,
};

// A stock logo's glass ring: a thin light edge and a small shadow, so each ball looks set into the pill.
export const BALL_RING = { border: "1.5px solid rgba(255,255,255,0.22)", boxShadow: "0 4px 10px rgba(0,0,0,0.45)" };
