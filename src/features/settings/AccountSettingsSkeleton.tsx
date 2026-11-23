import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { ROW_BUTTON } from "./row-button";
import { SettingsRowSkeleton } from "./SettingsRowSkeleton";
import { SettingsSection } from "./SettingsSection";

// Which fields carry a hint line under the box, as AccountSettings has them: display name, username, email.
const FIELDS = [false, true, true];

// AccountSettings while it loads: headings for real, then your photo and name, the three fields and the connected rows.
export function AccountSettingsSkeleton() {
  return (
    <div className="flex flex-col gap-12">
      <SettingsSection title="Account" description="How you show up on Basquet.">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <AvatarSkeleton size="xl" />
            <div className="min-w-0 flex-1">
              <SkeletonText className="w-36 text-lead" />
              <SkeletonText className="w-24 text-small" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {FIELDS.map((hint, i) => (
              <div key={i} className="flex min-w-0 flex-col gap-1.5">
                <SkeletonText className="w-24 text-small" />
                <Skeleton className="h-12 rounded-sm" />
                {hint ? <SkeletonText className="w-48 text-caption" /> : null}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end gap-2">
            <ButtonSkeleton size="sm">Save changes</ButtonSkeleton>
          </div>
        </div>
      </SettingsSection>
      <SettingsSection title="Connected" description="Your X account and the wallet that holds your stocks.">
        <ul className="flex flex-col">
          <SettingsRowSkeleton title="X" detail="Show your X username and photo on Basquet" end={<ButtonSkeleton size="sm" className={ROW_BUTTON}>Connect</ButtonSkeleton>} />
          <SettingsRowSkeleton title="Base wallet" end={<ButtonSkeleton size="sm" icon className={ROW_BUTTON}>Copy</ButtonSkeleton>} />
        </ul>
      </SettingsSection>
    </div>
  );
}
