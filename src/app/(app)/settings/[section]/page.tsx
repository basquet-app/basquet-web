import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { SETTINGS_SECTIONS, findSettingsSection } from "@/constants/settings";
import { SettingsTabs } from "@/features/settings/SettingsTabs";
import { getSettingsSections } from "@/features/settings/settings-sections";

export function generateStaticParams() {
  return SETTINGS_SECTIONS.map((s) => ({ section: s.key }));
}

export async function generateMetadata({ params }: PageProps<"/settings/[section]">): Promise<Metadata> {
  const section = findSettingsSection((await params).section);
  return { title: section?.label ?? "Settings" };
}

// One settings section on its own screen (phones open these from the Menu); desktop shows all tabs with it selected.
export default async function SettingsSectionPage({ params }: PageProps<"/settings/[section]">) {
  const section = findSettingsSection((await params).section);
  if (!section) notFound();
  const sections = await getSettingsSections();
  return (
    <>
      <TopBar title="Settings" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title={section.label} />
      <div className="w-full max-w-240">
        <SettingsTabs sections={sections} initial={section.key} phoneTabs={false} />
      </div>
    </>
  );
}
