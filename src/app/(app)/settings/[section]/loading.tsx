"use client";

import { useParams } from "next/navigation";
import { findSettingsSection } from "@/constants/settings";
import { SettingsSkeleton } from "@/features/settings/SettingsSkeleton";

// The section comes from the URL so the phone app bar names it while the screen loads.
export default function Loading() {
  const { section } = useParams<{ section: string }>();
  return <SettingsSkeleton section={findSettingsSection(section)} />;
}
