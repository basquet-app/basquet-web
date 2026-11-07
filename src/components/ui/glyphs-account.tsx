import type { ReactNode } from "react";
import type { IconName } from "@/constants/icons";

// Duotone shapes for account and settings rows, drawn like the ones in glyphs.tsx.
const Soft = ({ children }: { children: ReactNode }) => <g fill="currentColor" opacity="0.28">{children}</g>;

export const ACCOUNT_GLYPHS: Partial<Record<IconName, ReactNode>> = {
  wallet: (
    <>
      <Soft>
        <path d="M4 7.5v10A2.5 2.5 0 0 0 6.5 20H19a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5z" />
      </Soft>
      <path d="M17.5 9V6.5A1.5 1.5 0 0 0 16 5H6.5A2.5 2.5 0 0 0 4 7.5v10A2.5 2.5 0 0 0 6.5 20H19a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5" />
      <circle cx="16" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  card: (
    <>
      <Soft>
        <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      </Soft>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="M3 10h18M7 15h3" />
    </>
  ),
  lock: (
    <>
      <Soft>
        <rect x="5" y="11" width="14" height="10" rx="1.5" />
      </Soft>
      <rect x="5" y="11" width="14" height="10" rx="1.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2" />
    </>
  ),
  shield: (
    <>
      <Soft>
        <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z" />
      </Soft>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6zM9 12l2.2 2.2L15.5 10" />
    </>
  ),
  mail: (
    <>
      <Soft>
        <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      </Soft>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  sliders: (
    <>
      <Soft>
        <circle cx="16" cy="7" r="2.5" />
        <circle cx="9" cy="17" r="2.5" />
      </Soft>
      <path d="M4 7h9.5M18.5 7H20M4 17h2.5M11.5 17H20" />
      <circle cx="16" cy="7" r="2.5" />
      <circle cx="9" cy="17" r="2.5" />
    </>
  ),
  zap: (
    <>
      <Soft>
        <path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z" />
      </Soft>
      <path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z" />
    </>
  ),
  "x-logo": (
    <>
      <Soft>
        <path d="M4.5 4h4.2l10.8 16h-4.2z" />
      </Soft>
      <path d="M4.5 4h4.2l10.8 16h-4.2zM19 4l-6.1 7M5 20l6.1-7" />
    </>
  ),
};
