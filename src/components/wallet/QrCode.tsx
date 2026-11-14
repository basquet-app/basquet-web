import { qrPath } from "@/lib/qr-path";

// A scannable code, dark on white with a quiet border so wallet cameras read it in any theme. The white is drawn in the
// SVG itself: scanners need true black on white, which isn't one of the theme's colour tokens.
export function QrCode({ value, label }: { value: string; label: string }) {
  const { size, d } = qrPath(value);
  return (
    <svg role="img" aria-label={label} viewBox={`-2 -2 ${size + 4} ${size + 4}`} className="size-44" shapeRendering="crispEdges">
      <rect x={-2} y={-2} width={size + 4} height={size + 4} rx={2} fill="#ffffff" />
      <path d={d} fill="#000000" />
    </svg>
  );
}
