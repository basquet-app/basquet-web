"use client";

import { useState } from "react";
import { TextButton } from "@/components/ui/TextButton";

type AskAnswerProps = {
  takeaway?: string;
  points?: string[];
  paragraphs: string[];
};

// Takeaway first, then a few points; the longer explanation waits behind "Show more".
export function AskAnswer({ takeaway, points, paragraphs }: AskAnswerProps) {
  const [open, setOpen] = useState(false);
  // Without a takeaway (short replies, user messages) the text simply shows in full.
  if (!takeaway) return paragraphs.map((p, i) => <p key={i}>{p}</p>);
  return (
    <>
      <p className="font-semibold text-ink">{takeaway}</p>
      {points?.length ? (
        <ul className="flex flex-col gap-1.5">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5 text-ink-2">
              <span aria-hidden className="mt-2.25 size-1.5 flex-none rounded-full bg-ink-3" />
              {p}
            </li>
          ))}
        </ul>
      ) : null}
      {paragraphs.length ? (
        open ? (
          paragraphs.map((p, i) => (
            <p key={i} className="text-ink-2">
              {p}
            </p>
          ))
        ) : (
          <TextButton onClick={() => setOpen(true)}>Show more</TextButton>
        )
      ) : null}
    </>
  );
}
