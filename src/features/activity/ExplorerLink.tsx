import { buttonClasses } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/Icon";
import { txUrl } from "@/lib/explorer";

// View on Basescan, in a new tab; nothing until the money has moved on Base.
export function ExplorerLink({ hash }: { hash?: string | null }) {
  if (!hash) return null;
  return (
    <a href={txUrl(hash)} target="_blank" rel="noreferrer" className={buttonClasses({ variant: "tertiary", size: "lg", block: true })}>
      View on Basescan
      <Icon name="arrow-up-right" size={18} />
    </a>
  );
}
