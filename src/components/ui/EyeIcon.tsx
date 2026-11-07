import { cn } from "@/lib/cn";

const OPEN_EYE = "M2.5 12C4.5 7.8 8 5.5 12 5.5s7.5 2.3 9.5 6.5c-2 4.2-5.5 6.5-9.5 6.5S4.5 16.2 2.5 12z";
const CLOSED_LID = "M3 11c2.2 3 5.4 4.5 9 4.5s6.8-1.5 9-4.5";
const LASHES = ["M6.2 13.9 4.8 16", "M9.1 15.1 8.5 17.6", "M12 15.5v2.6", "M14.9 15.1l.6 2.5", "M17.8 13.9l1.4 2.1"];

type EyeIconProps = {
  closed: boolean;
  size?: number;
};

export function EyeIcon({ closed, size = 18 }: EyeIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="block flex-none"
    >
      <g className={cn("origin-center transition-transform duration-200 ease-snappy transform-fill", closed ? "scale-y-0" : "scale-y-100")}>
        <path d={OPEN_EYE} />
        <circle cx={12} cy={12} r={3} />
      </g>
      <g className={cn("transition-opacity duration-150", closed ? "opacity-100 delay-100" : "opacity-0")}>
        <path d={CLOSED_LID} />
        {LASHES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
