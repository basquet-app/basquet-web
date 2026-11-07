import { ButtonLink } from "@/components/ui/ButtonLink";

type BackButtonProps = {
  href: string;
  label?: string;
};

export function BackButton({ href, label = "Back" }: BackButtonProps) {
  return <ButtonLink href={href} variant="tertiary" icon="chevron-left" aria-label={label} />;
}
