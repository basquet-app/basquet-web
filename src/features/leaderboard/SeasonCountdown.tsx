import { Fragment } from "react";
import type { Season } from "@/types/social";

type SeasonCountdownProps = {
  season: Season;
};

const pad = (n: number) => String(n).padStart(2, "0");

export function SeasonCountdown({ season }: SeasonCountdownProps) {
  const parts = [
    { value: pad(season.daysLeft), unit: "Days" },
    { value: pad(season.hoursLeft), unit: "Hrs" },
    { value: pad(season.minutesLeft), unit: "Mins" },
  ];
  return (
    <div className="glass glass-rim rounded-lg p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-lead font-semibold">{season.name} ends in</div>
          <div className="text-small text-ink-2">Ranked by basket return</div>
        </div>
        <div className="flex items-start gap-2">
          {parts.map((p, i) => (
            <Fragment key={p.unit}>
              {i > 0 ? <span className="text-display leading-none font-bold text-ink-3">:</span> : null}
              <div className="flex flex-col items-center">
                <span className="text-display leading-none font-bold tabular-nums">{p.value}</span>
                <span className="mt-1.5 text-caption text-ink-2 uppercase">{p.unit}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
