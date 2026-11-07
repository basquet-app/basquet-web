import type { ReactNode } from "react";
import type { IconName } from "@/constants/icons";

// Duotone shapes on a 24px grid: a soft tinted fill under a crisp outline, both in currentColor.
const Soft = ({ children }: { children: ReactNode }) => <g fill="currentColor" opacity="0.28">{children}</g>;

const BASKET = "M3.5 10h17M5 10l1.3 8.2a2 2 0 0 0 2 1.8h7.4a2 2 0 0 0 2-1.8L19 10M8.5 10V8.5a3.5 3.5 0 0 1 7 0V10";
const BASKET_FILL = "M5 10h14l-1.3 8.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z";

export const GLYPHS: Partial<Record<IconName, ReactNode>> = {
  users: (
    <>
      <Soft>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 19.5a6.5 6.5 0 0 1 13 0z" />
      </Soft>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 19.5a6.5 6.5 0 0 1 13 0M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14a6.5 6.5 0 0 1 4 5.5" />
    </>
  ),
  plus: (
    <>
      <Soft>
        <path d={BASKET_FILL} />
      </Soft>
      <path d={`${BASKET}M12 12.8v4.4M9.8 15h4.4`} />
    </>
  ),
  basket: (
    <>
      <Soft>
        <path d={BASKET_FILL} />
      </Soft>
      <path d={BASKET} />
    </>
  ),
  check: (
    <>
      <Soft>
        <circle cx="12" cy="12" r="9" />
      </Soft>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.3 2.7 2.7L16 9.5" />
    </>
  ),
  x: (
    <>
      <Soft>
        <circle cx="12" cy="12" r="9" />
      </Soft>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6M15 9l-6 6" />
    </>
  ),
  alert: (
    <>
      <Soft>
        <path d="M10.3 4.2a2 2 0 0 1 3.4 0l7.4 12.8A2 2 0 0 1 19.4 20H4.6a2 2 0 0 1-1.7-3z" />
      </Soft>
      <path d="M10.3 4.2a2 2 0 0 1 3.4 0l7.4 12.8A2 2 0 0 1 19.4 20H4.6a2 2 0 0 1-1.7-3zM12 9.5v4" />
      <circle cx="12" cy="16.6" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  globe: (
    <>
      <Soft>
        <circle cx="12" cy="12" r="9" />
      </Soft>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </>
  ),
  gift: (
    <>
      <Soft>
        <rect x="5" y="11" width="14" height="9" rx="1.5" />
      </Soft>
      <rect x="3.5" y="7.5" width="17" height="3.5" rx="1.2" />
      <path d="M5 11v7.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V11M12 7.5V20" />
      <path d="M12 7.5C10.5 4.5 7 4.2 7 6.1 7 7.5 9.5 7.5 12 7.5zM12 7.5c1.5-3 5-3.3 5-1.4 0 1.4-2.5 1.4-5 1.4z" />
    </>
  ),
  repeat: (
    <>
      <Soft>
        <circle cx="12" cy="12" r="4.5" />
      </Soft>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M4.6 9.5A8 8 0 0 1 17.7 6.3M18 3v3.4h-3.4M19.4 14.5A8 8 0 0 1 6.3 17.7M6 21v-3.4h3.4" />
    </>
  ),
  "trend-up": (
    <>
      <Soft>
        <rect x="4" y="15" width="3.5" height="5" rx="1" />
        <rect x="10.25" y="12" width="3.5" height="8" rx="1" />
        <rect x="16.5" y="9" width="3.5" height="11" rx="1" />
      </Soft>
      <path d="M4 11.5 9 7.5l3 2.2L19 4.5M15 4h4.2v4.2" />
    </>
  ),
  copy: (
    <>
      <Soft>
        <rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
      </Soft>
      <rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
      <path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5M14.5 12v5M12 14.5h5" />
    </>
  ),
  trophy: (
    <>
      <Soft>
        <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
      </Soft>
      <path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H5a2 2 0 0 0 0 4h2.4M17 6h2a2 2 0 0 1 0 4h-2.4M12 14v3.5M8.5 20.5h7M10 17.5h4" />
      <path d="m12 6.6.7 1.4 1.5.2-1.1 1 .3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1 1.5-.2z" fill="currentColor" stroke="none" />
    </>
  ),
  swap: (
    <>
      <Soft>
        <path d="M2.5 13a2.5 2.5 0 0 0 5 0zM16.5 13a2.5 2.5 0 0 0 5 0z" />
      </Soft>
      <path d="M12 5v15M8 20h8M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5z" />
      <circle cx="12" cy="4.5" r="1" fill="currentColor" />
    </>
  ),
  "arrow-down-left": (
    <>
      <Soft>
        <rect x="3" y="8" width="18" height="12" rx="2.5" />
      </Soft>
      <rect x="3" y="8" width="18" height="12" rx="2.5" />
      <path d="M12 3v8M9 8l3 3 3-3M16 15.5h2" />
    </>
  ),
};
