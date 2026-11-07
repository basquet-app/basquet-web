import { Tag } from "@/components/ui/Tag";
import { formatUsd } from "@/lib/format";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

type PaymentsSettingsProps = {
  balance: number;
};

export function PaymentsSettings({ balance }: PaymentsSettingsProps) {
  return (
    <SettingsSection title="Payments" description="Where your money comes from when you buy or gift.">
      <ul className="flex flex-col">
        <SettingsRow icon="wallet" title="Basquet balance" detail={`${formatUsd(balance)} available`} end={<Tag tone="accent">Default</Tag>} />
        <SettingsRow icon="card" title="Apple Pay" detail="Top up as you buy" end={<Tag tone="up">Connected</Tag>} />
      </ul>
    </SettingsSection>
  );
}
