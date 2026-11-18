import type { ReactNode } from "react";
import type { IconName } from "@/constants/icons";

const Soft = ({ children }: { children: ReactNode }) => <g fill="currentColor" opacity="0.28">{children}</g>;

// Duotone glyphs for the remaining notification and activity events, drawn like glyphs.tsx so every row reads as one set.
export const EVENT_GLYPHS: Partial<Record<IconName, ReactNode>> = {
  "trend-down": (
    <>
      <Soft>
        <rect x="4" y="9" width="3.5" height="11" rx="1" />
        <rect x="10.25" y="12" width="3.5" height="8" rx="1" />
        <rect x="16.5" y="15" width="3.5" height="5" rx="1" />
      </Soft>
      <path d="M4 4.5 9 8.5l3-2.2L19 11.5M15 12h4.2V7.8" />
    </>
  ),
  "smile-plus": (
    <>
      <Soft>
        <circle cx="12" cy="12" r="9" />
      </Soft>
      <path d="M20.9 11a9 9 0 1 1-7.9-7.9M8 14s1.5 2 4 2 4-2 4-2M16 5h6M19 2v6" />
      <circle cx="9" cy="9.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="9.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  "copy-trade": (
    <>
      <Soft>
        <rect x="4" y="7" width="16" height="10" rx="3" />
      </Soft>
      <path d="M20 12v-2a3 3 0 0 0-3-3H4M8 3 4 7l4 4M4 12v2a3 3 0 0 0 3 3h13M16 13l4 4-4 4" />
    </>
  ),
  "arrow-up": (
    <>
      <Soft>
        <circle cx="12" cy="12" r="9" />
      </Soft>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16.5v-9M8 11.3l4-3.8 4 3.8" />
    </>
  ),
  // The app's money in and out: an arrow into (or out of) a tray.
  deposit: (
    <>
      <Soft>
        <path d="M4 14h16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      </Soft>
      <path d="M12 3.5v11M8 10.5l4 4 4-4M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </>
  ),
  withdraw: (
    <>
      <Soft>
        <path d="M4 14h16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      </Soft>
      <path d="M12 14.5v-11M8 7.5l4-4 4 4M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </>
  ),
};
