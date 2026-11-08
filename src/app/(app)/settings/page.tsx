import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { SettingsTabs } from "@/features/settings/SettingsTabs";
import { getSettingsSections } from "@/features/settings/settings-sections";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const sections = await getSettingsSections();
  return (
    <>
      <TopBar title="Settings" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Settings" />
      <div className="w-full max-w-240">
        <SettingsTabs sections={sections} />
      </div>
    </>
  );
}
