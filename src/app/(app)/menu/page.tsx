import type { Metadata } from "next";
import { Avatar } from "@/components/ui/Avatar";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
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

// The phone avatar opens this, laid out like the app's Menu: you, the pages that aren't tabs (Explore), the settings sections,
// then Help and sign out. Privacy policy and Terms live inside Help, as in the app.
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
            <SettingsRow icon="swap" title="Activity" detail="Buys, sells, gifts and transfers" href="/activity" />
            <WithdrawRow balance={me.cash} menu />
            <SettingsRow icon="gift" title="Gifts" detail="Send baskets and claim yours" href="/gifts" />
            <SettingsRow icon="sparkle" title="Learn" detail="How baskets, buying and gifting work" href="/learn" />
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
            {me.handle ? <SignOutRow /> : <SettingsRow icon="log-out" title="Sign in" detail="Buy, gift and follow" href="/sign-in" />}
          </ul>
        </SettingsSection>
      </div>
    </>
  );
}
