import { OG } from "@/constants/og-theme";

// next/og has no backdrop blur, so the share cards' glass is drawn: a translucent gradient fill, a bright top rim,
// a darker lower edge and a soft drop shadow, which together read as raised frosted glass.

// The action: glossy lime, lit from the top, sitting on a shadow so it reads as the thing to press.
export const LIME_PILL = {
  backgroundImage: `linear-gradient(180deg, #e6fb93 0%, ${OG.lime} 48%, #b9d850 100%)`,
  border: "1.5px solid rgba(255,255,255,0.55)",
  boxShadow: "inset 0 2px 0 rgba(255,255,255,0.7), inset 0 -3px 0 rgba(60,80,0,0.28), 0 18px 40px rgba(0,0,0,0.6), 0 0 60px rgba(212,243,107,0.18)",
};

// The design system's Backdrop: smoky light from the top left, lime embers behind the action and the glass stack.
export const BACKDROP = {
  backgroundColor: OG.canvas,
  backgroundImage: `radial-gradient(circle at 8% 0%, ${OG.glow} 0%, transparent 45%), radial-gradient(circle at 20% 92%, ${OG.glow2} 0%, transparent 40%), radial-gradient(circle at 78% 50%, ${OG.glow2} 0%, transparent 34%)`,
};

// A stock logo's glass ring: a thin light edge and a small shadow, so each ball looks set into the pill.
export const BALL_RING = { border: "1.5px solid rgba(255,255,255,0.22)", boxShadow: "0 4px 10px rgba(0,0,0,0.45)" };

// The big frosted card on the right of a share image: same drawn glass as the pills, with a wider rim and a deeper shadow.
export const GLASS_TILE = {
  backgroundImage: "linear-gradient(150deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 40%, rgba(255,255,255,0.02) 100%)",
  backgroundColor: "rgba(21,22,19,0.86)",
  border: "1.5px solid rgba(255,255,255,0.16)",
  boxShadow: "inset 0 2px 0 rgba(255,255,255,0.22), inset 0 -3px 0 rgba(0,0,0,0.35), 0 30px 60px rgba(0,0,0,0.65)",
};

// The cards stacked behind it: emptier glass, so they read as depth rather than content.
export const GLASS_GHOST = {
  backgroundImage: "linear-gradient(150deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 60%)",
  backgroundColor: "rgba(21,22,19,0.55)",
  border: "1.5px solid rgba(255,255,255,0.10)",
  boxShadow: "0 24px 48px rgba(0,0,0,0.5)",
};
