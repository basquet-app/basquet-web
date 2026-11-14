import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { SETTINGS_SECTIONS } from "@/constants/settings";
import { SettingsRowSkeleton } from "./SettingsRowSkeleton";
import { SettingsSection } from "./SettingsSection";

const row = (title: string, detail = true) => ({ title, detail });

const GROUPS = [
  { title: "Explore", rows: ["Portfolio", "Activity", "Withdraw", "Gifts", "Learn"].map((t) => row(t)) },
  { title: "Settings", rows: SETTINGS_SECTIONS.filter((s) => s.key !== "help").map((s) => row(s.label)) },
  // Privacy policy, Terms and Sign out have no detail line.
  { title: "Support", rows: [row("Help"), row("Privacy policy", false), row("Terms", false), row("Sign out", false)] },
];

// The phone Menu while it loads, laid out like MenuPage: you, then each group of rows with their labels as bars.
export function MenuSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Menu" />
      <AppBar left={<BackButton href="/" label="Back to home" />} title="Menu" />
      <div className="flex w-full max-w-160 flex-col gap-10 pt-2">
        <div className="flex items-center gap-4">
          <AvatarSkeleton size="xl" />
          <div className="min-w-0 flex-1">
            <SkeletonText className="w-40 text-title" />
            <SkeletonText className="w-24 text-small" />
          </div>
        </div>
        {GROUPS.map((g) => (
          <SettingsSection key={g.title} title={g.title}>
            <ul className="flex flex-col">
              {g.rows.map((r) => (
                <SettingsRowSkeleton key={r.title} title={r.title} detail={r.detail} />
              ))}
            </ul>
          </SettingsSection>
        ))}
      </div>
    </SkeletonPage>
  );
}
