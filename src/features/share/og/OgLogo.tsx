import { OG } from "@/constants/og-theme";

// The bowl-and-balls mark with the wordmark, for share images (next/og draws plain SVG and inline styles only).
export function OgLogo({ size = 36 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.3 }}>
      <svg width={size} height={size} viewBox="0 0 48 48">
        <path fill={OG.ink} d="M6 22.5h36a18 18 0 0 1-36 0z" />
        <circle fill={OG.lime} cx="14.5" cy="14.5" r="6.5" />
        <circle fill={OG.ink} cx="27" cy="16" r="5" />
        <circle fill={OG.ink} cx="37" cy="17.5" r="3.5" />
      </svg>
      <span style={{ fontSize: size * 0.9, fontWeight: 700, letterSpacing: -1 }}>basquet</span>
    </div>
  );
}
