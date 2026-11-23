import { CopyGiftLink } from "./CopyGiftLink";

// A waiting gift: pass its link on again. A sent gift can't be taken back; it returns to the sender if it expires unclaimed.
export function PendingGiftActions({ code }: { code: string }) {
  return (
    <span className="flex items-center gap-2">
      <CopyGiftLink code={code} />
    </span>
  );
}
