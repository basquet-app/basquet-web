import { cn } from "@/lib/cn";

// Fixed spots, sizes and delays so the burst looks scattered but renders the same on server and client.
const PIECES = [
  "left-[2%] top-[10%] h-2.5 w-1 bg-lime [animation-delay:120ms]",
  "left-[6%] top-[0%] h-1.5 w-1.5 rounded-full bg-lime [animation-delay:60ms]",
  "left-[10%] top-[2%] h-1.5 w-1.5 rounded-full bg-up [animation-delay:330ms]",
  "left-[14%] top-[0%] h-1.5 w-1.5 rounded-full bg-ink-2 [animation-delay:870ms]",
  "left-[17%] top-[6%] size-2 bg-lime [animation-delay:30ms]",
  "left-[21%] top-[14%] size-2 bg-lime [animation-delay:390ms]",
  "left-[25%] top-[6%] h-1.5 w-1.5 rounded-full bg-lime [animation-delay:60ms]",
  "left-[29%] top-[14%] h-1.5 w-1.5 rounded-full bg-up [animation-delay:30ms]",
  "left-[33%] top-[2%] h-1.5 w-1.5 rounded-full bg-ink-2 [animation-delay:210ms]",
  "left-[37%] top-[0%] h-1.5 w-1.5 rounded-full bg-lime [animation-delay:540ms]",
  "left-[40%] top-[14%] h-1 w-2.5 bg-lime [animation-delay:30ms]",
  "left-[44%] top-[0%] h-1 w-2.5 bg-lime [animation-delay:510ms]",
  "left-[48%] top-[8%] h-1 w-2.5 bg-up [animation-delay:390ms]",
  "left-[52%] top-[24%] h-1.5 w-1.5 rounded-full bg-ink-2 [animation-delay:90ms]",
  "left-[56%] top-[8%] h-1 w-2.5 bg-lime [animation-delay:510ms]",
  "left-[60%] top-[2%] h-1.5 w-1.5 rounded-full bg-lime [animation-delay:540ms]",
  "left-[63%] top-[6%] size-2 bg-lime [animation-delay:330ms]",
  "left-[67%] top-[24%] size-2 bg-up [animation-delay:660ms]",
  "left-[71%] top-[30%] h-1.5 w-1.5 rounded-full bg-ink-2 [animation-delay:30ms]",
  "left-[75%] top-[6%] h-1.5 w-1.5 rounded-full bg-lime [animation-delay:450ms]",
  "left-[79%] top-[14%] size-1.5 bg-lime [animation-delay:720ms]",
  "left-[83%] top-[18%] h-2.5 w-1 bg-lime [animation-delay:540ms]",
  "left-[86%] top-[10%] h-1 w-2.5 bg-up [animation-delay:270ms]",
  "left-[90%] top-[4%] h-1 w-2.5 bg-ink-2 [animation-delay:660ms]",
  "left-[94%] top-[2%] size-1.5 bg-lime [animation-delay:540ms]",
  "left-[98%] top-[24%] size-1.5 bg-lime [animation-delay:450ms]",
];

// Lime confetti raining down the whole dialog, over the receipt; it never catches a click.
export function Confetti() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {PIECES.map((piece) => (
        <span key={piece} className={cn("absolute rounded-[2px] confetti-fall", piece)} />
      ))}
    </span>
  );
}
