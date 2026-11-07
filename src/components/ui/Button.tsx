import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { IconName } from "@/constants/icons";
import { buttonClasses, ICON_SIZE, type ButtonSize, type ButtonVariant } from "./button-styles";
import { Icon } from "./Icon";
import { Spinner } from "./Spinner";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  leading?: ReactNode;
  block?: boolean;
  loading?: boolean;
};

export function Button({
  variant,
  size = "md",
  icon,
  leading,
  block,
  loading,
  disabled,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const iconOnly = Boolean(icon) && children == null;
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, block, iconOnly, className })}
      {...rest}
    >
      {loading ? <Spinner /> : icon ? <Icon name={icon} size={ICON_SIZE[size]} /> : leading}
      {children}
    </button>
  );
}
