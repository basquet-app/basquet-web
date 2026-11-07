import { ICON_PATHS, type IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

type IconProps = {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  title?: string;
  className?: string;
};

export function Icon({ name, size = 20, strokeWidth = 1.5, title, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      className={cn("block flex-none", className)}
    >
      {title ? <title>{title}</title> : null}
      {ICON_PATHS[name].map((part, i) =>
        typeof part === "string" ? (
          <path key={i} d={part} />
        ) : (
          <circle key={i} cx={part.cx} cy={part.cy} r={part.r} fill="currentColor" stroke="none" />
        ),
      )}
    </svg>
  );
}
