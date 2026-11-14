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


// A small frosted chip, e.g. who made the trade, at the top of a share card.
export const GLASS_CHIP = {
  backgroundImage: "linear-gradient(160deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 60%)",
  backgroundColor: "rgba(21,22,19,0.7)",
  border: "1.5px solid rgba(255,255,255,0.14)",
  boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.25), 0 12px 24px rgba(0,0,0,0.5)",
};

// Light on a logo ball from the top left and shade at the bottom right, so a flat logo reads as a glossy sphere.
export const SPHERE_SHINE = {
  backgroundImage: "radial-gradient(circle at 32% 24%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.08) 26%, transparent 46%), radial-gradient(circle at 72% 82%, rgba(0,0,0,0.38) 0%, transparent 55%)",
  border: "1.5px solid rgba(255,255,255,0.25)",
};
