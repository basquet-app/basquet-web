import { Tag } from "@/components/ui/Tag";
import { formatUsd } from "@/lib/format";
import { AddFundsRow } from "./AddFundsRow";
import { RecentWithdrawals } from "./RecentWithdrawals";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";
import { WithdrawRow } from "./WithdrawRow";

type PaymentsSettingsProps = {
  balance: number;
};

export function PaymentsSettings({ balance }: PaymentsSettingsProps) {
  return (
    <SettingsSection title="Payments" description="Where your money comes from when you buy or gift.">
      <ul className="flex flex-col">
        <SettingsRow icon="wallet" title="Basquet balance" detail={`${formatUsd(balance)} available`} end={<Tag tone="accent">Default</Tag>} />
        <AddFundsRow />
        <WithdrawRow balance={balance} />
      </ul>
      <RecentWithdrawals />
    </SettingsSection>
  );
}
