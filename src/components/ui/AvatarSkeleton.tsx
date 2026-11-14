import { Skeleton } from "@/components/data-display/Skeleton";
import { cn } from "@/lib/cn";
import { AVATAR_SIZES } from "./Avatar";

export function AvatarSkeleton({ size = "lg", className }: { size?: keyof typeof AVATAR_SIZES; className?: string }) {
  return <Skeleton className={cn("flex-none rounded-full", AVATAR_SIZES[size].box, className)} />;
}
