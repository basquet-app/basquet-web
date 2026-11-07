import Link from "next/link";
import type { ComponentProps } from "react";
import type { IconName } from "@/constants/icons";
import { buttonClasses, ICON_SIZE, type ButtonSize, type ButtonVariant } from "./button-styles";
import { Icon } from "./Icon";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  block?: boolean;
};

export function ButtonLink({ variant, size = "md", icon, block, className, children, ...rest }: ButtonLinkProps) {
  const iconOnly = Boolean(icon) && children == null;
  return (
    <Link className={buttonClasses({ variant, size, block, iconOnly, className })} {...rest}>
      {icon ? <Icon name={icon} size={ICON_SIZE[size]} /> : null}
      {children}
    </Link>
  );
}
