import type { Season } from "@/types/social";

type SeasonCountdownProps = {
  season: Season;
};

const pad = (n: number) => String(n).padStart(2, "0");

// Time left in the season as three even tiles, with the end date alongside the title.
export function SeasonCountdown({ season }: SeasonCountdownProps) {
  const parts = [
    { value: pad(season.daysLeft), unit: "Days" },
    { value: pad(season.hoursLeft), unit: "Hours" },
    { value: pad(season.minutesLeft), unit: "Mins" },
  ];
  return (
    <div className="glass glass-rim flex flex-col gap-4 rounded-lg p-5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-lead font-semibold">{season.name} ends in</span>
        <span className="text-small text-ink-2">{season.endsLabel}</span>
      </div>
      <dl className="grid grid-cols-3 gap-2">
        {parts.map((p) => (
          <div key={p.unit} className="flex flex-col-reverse items-center rounded-md bg-glass-2 py-3 shadow-hairline">
            <dt className="text-caption tracking-label text-ink-3 uppercase">{p.unit}</dt>
            <dd className="text-heading tabular-nums">{p.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
