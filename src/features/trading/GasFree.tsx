import { Icon } from "@/components/ui/Icon";

// Network fee value: Basquet covers gas, so it reads "Gas-free" in white with a lime lightning bolt.
export function GasFree() {
  return (
    <span className="inline-flex items-center gap-1 font-semibold text-ink">
      <Icon name="zap" size={14} className="text-up" />
      Gas-free
    </span>
  );
}
