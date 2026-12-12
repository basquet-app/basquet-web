import { buttonClasses } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/Icon";
import { txUrl } from "@/lib/explorer";

type ExplorerLinkProps = {
  hash?: string | null;
  size?: "sm" | "lg" | "inline" | "icon";
  context?: string;
};

// Only link to an actual transaction. Order IDs and gift codes aren't transaction hashes.
export function ExplorerLink({ hash, size = "lg", context }: ExplorerLinkProps) {
  if (!hash) return null;
  const label = context ? `View on Basescan: ${context}` : "View on Basescan";
  const style = size === "inline"
    ? "inline-flex items-center gap-1 rounded-sm text-small font-medium text-ink-2 hover:text-ink focus-ring"
    : size === "icon"
      ? "inline-grid size-9 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-glass hover:text-ink focus-ring"
      : buttonClasses({ variant: "ghost", size });
  return (
    <a href={txUrl(hash)} target="_blank" rel="noopener noreferrer" className={style} aria-label={label} title={size === "icon" ? label : undefined}>
      {size !== "icon" && "View on Basescan"}
      <Icon name="arrow-up-right" size={size === "inline" ? 14 : size === "sm" ? 16 : 18} />
    </a>
  );
}
