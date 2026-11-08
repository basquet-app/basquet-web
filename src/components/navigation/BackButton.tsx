import { ButtonLink } from "@/components/ui/ButtonLink";
import { NO_HOVER_FILL } from "@/components/ui/button-styles";
import { cn } from "@/lib/cn";

type BackButtonProps = {
  href: string;
  label?: string;
};

export function BackButton({ href, label = "Back" }: BackButtonProps) {
  // Pulled left so the chevron lines up with the page content while keeping the full 48px tap area; no hover fill, just a dim.
  return <ButtonLink href={href} variant="ghost" icon="chevron-left" aria-label={label} className={cn("-ml-4", NO_HOVER_FILL)} />;
}
