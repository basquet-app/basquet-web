import Image from "next/image";
import { cn } from "@/lib/cn";
import { hashString, initials } from "@/lib/identity";
import { avatarFor } from "@/services/media";

export const AVATAR_SIZES = {
  xs: { box: "size-5.5 text-micro", px: 22 },
  sm: { box: "size-6 text-tiny", px: 24 },
  md: { box: "size-9 text-control", px: 36 },
  lg: { box: "size-10 text-lead", px: 40 },
  xl: { box: "size-16 text-section", px: 64 },
  "2xl": { box: "size-20 text-title", px: 80 },
};

type AvatarProps = {
  name: string;
  /** Their uploaded or X photo; seeded demo people fall back to a portrait by name. */
  src?: string;
  size?: keyof typeof AVATAR_SIZES;
  className?: string;
};

export function Avatar({ name, src, size = "lg", className }: AvatarProps) {
  const photo = src ?? avatarFor(name);
  const lime = hashString(name) % 4 === 0;
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "relative inline-grid flex-none place-items-center overflow-hidden rounded-full leading-none font-semibold",
        lime ? "bg-lime text-on-lime" : "bg-glass-2 text-ink",
        AVATAR_SIZES[size].box,
        className,
      )}
    >
      {initials(name)}
      {photo ? <Image src={photo} alt="" width={AVATAR_SIZES[size].px * 2} height={AVATAR_SIZES[size].px * 2} className="absolute inset-0 size-full object-cover" /> : null}
    </span>
  );
}
