import type { ReactNode } from "react";

type SettingsSectionProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

// Open settings section: heading and content sit straight on the page, no card.
export function SettingsSection({ title, description, children }: SettingsSectionProps) {
  return (
    <section className="flex flex-col gap-5">
      <div>
        <h2 className="text-section">{title}</h2>
        {description ? <p className="mt-1.5 max-w-prose text-body text-ink-2">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
