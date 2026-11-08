import { ButtonLink } from "@/components/ui/ButtonLink";

type BackButtonProps = {
  href: string;
  label?: string;
};

export function BackButton({ href, label = "Back" }: BackButtonProps) {
  // Pulled left so the chevron lines up with the page content while keeping the full 48px tap area.
  return <ButtonLink href={href} variant="ghost" icon="chevron-left" aria-label={label} className="-ml-4" />;
}
