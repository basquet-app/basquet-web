import type { Metadata } from "next";
import { Avatar } from "@/components/ui/Avatar";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { PRIVACY_URL, TERMS_URL } from "@/constants/env";
import { SETTINGS_SECTIONS } from "@/constants/settings";
import { SettingsRow } from "@/features/settings/SettingsRow";
import { SettingsSection } from "@/features/settings/SettingsSection";
import { atHandle } from "@/lib/identity";
import { SignOutRow } from "@/features/settings/SignOutRow";
import { WithdrawRow } from "@/features/settings/WithdrawRow";
import { viewer } from "@/services/session";

export const metadata: Metadata = { title: "Menu" };

const SETTINGS = SETTINGS_SECTIONS.filter((s) => s.key !== "help");
const HELP = SETTINGS_SECTIONS.filter((s) => s.key === "help");

// The phone avatar opens this: you, the pages that aren't tabs, every settings section, help and sign out.
export default async function MenuPage() {
  const me = await viewer();
  return (
    <>
      <TopBar title="Menu" />
      <AppBar left={<BackButton href="/" label="Back to home" />} title="Menu" />
      <div className="flex w-full max-w-160 flex-col gap-10 pt-2">
        <div className="flex items-center gap-4">
          <Avatar name={me.name} src={me.avatar} size="xl" />
          <div className="min-w-0">
            <h1 className="truncate text-title">{me.name}</h1>
            <p className="truncate text-small text-ink-2">{atHandle(me.handle)}</p>
          </div>
        </div>
        <SettingsSection title="Explore">
          <ul className="flex flex-col">
            {me.handle ? <SettingsRow icon="pie" title="Portfolio" detail="Your baskets and holdings" href="/portfolio" /> : null}
            <SettingsRow icon="swap" title="Activity" detail="Buys, sells, gifts and transfers" href="/activity" />
            <WithdrawRow balance={me.cash} menu />
            <SettingsRow icon="gift" title="Gifts" detail="Send baskets and claim yours" href="/gifts" />
            <SettingsRow icon="help" title="Learn" detail="How baskets, buying and gifting work" href="/learn" />
          </ul>
        </SettingsSection>
        <SettingsSection title="Settings">
          <ul className="flex flex-col">
            {SETTINGS.map((s) => (
              <SettingsRow key={s.key} icon={s.icon} title={s.label} detail={s.detail} href={`/settings/${s.key}`} />
            ))}
          </ul>
        </SettingsSection>
        <SettingsSection title="Support">
          <ul className="flex flex-col">
            {HELP.map((s) => (
              <SettingsRow key={s.key} icon={s.icon} title={s.label} detail={s.detail} href={`/settings/${s.key}`} />
            ))}
            <SettingsRow icon="lock" title="Privacy policy" href={PRIVACY_URL} />
            <SettingsRow icon="shield" title="Terms" href={TERMS_URL} />
            <SignOutRow />
          </ul>
        </SettingsSection>
      </div>
    </>
  );
}
