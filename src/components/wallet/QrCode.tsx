import { qrPath } from "@/lib/qr-path";

// A scannable code, dark on white with a quiet border so wallet cameras read it in any theme.
export function QrCode({ value, label }: { value: string; label: string }) {
  const { size, d } = qrPath(value);
  return (
    <svg role="img" aria-label={label} viewBox={`-2 -2 ${size + 4} ${size + 4}`} className="size-44 rounded-md bg-white" shapeRendering="crispEdges">
      <path d={d} fill="black" />
    </svg>
  );
}
