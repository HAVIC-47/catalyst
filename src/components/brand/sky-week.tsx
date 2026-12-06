import { MoodIcon } from "@/components/ui/mood-icon";
import { cn } from "@/lib/utils";

// A sample week drawn the way the app draws every day: its mood as the sky, what
// it cost underneath, and a red ring on the day a low mood met a big spend. Used
// on the landing and sign-in pages; the figures are illustrative and labelled so.
const WEEK = [
  { d: "Sun", n: 1, mood: 1, spend: "৳2.5K", storm: true },
  { d: "Mon", n: 2, mood: 2, spend: "৳1.6K" },
  { d: "Tue", n: 3, mood: 4, spend: "৳670" },
  { d: "Wed", n: 4, mood: 3, spend: "৳470" },
  { d: "Thu", n: 5, mood: 5, spend: "+8.5K", income: true },
  { d: "Fri", n: 6, mood: 4, spend: "৳460" },
  { d: "Sat", n: 7, mood: 3, spend: "৳890" },
];

export function SkyWeek({
  className,
  onSlate = false,
  today,
}: {
  className?: string;
  onSlate?: boolean;
  /** Replaces the last day: a live "Today" tile in the picked mood. */
  today?: { mood: number; spend: string };
}) {
  const week = today ? [...WEEK.slice(0, 6), { d: "Today", n: 7, mood: today.mood, spend: today.spend, storm: today.mood <= 2, income: false }] : WEEK;
  return (
    <figure className={cn("w-full", className)}>
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {week.map((w) => (
          <div
            key={w.d}
            className={cn(
              "flex aspect-[3/5] min-w-0 flex-col justify-between rounded-xl p-1 sm:rounded-2xl sm:p-2.5",
              onSlate ? "text-[rgb(var(--c-on-sky))]" : "sky-tile text-ink",
              "storm" in w && w.storm && "ring-2 ring-inset ring-expense",
            )}
            style={onSlate ? { backgroundColor: `color-mix(in oklab, rgb(var(--mood-${w.mood})) 62%, white)` } : ({ "--tile-mood": `var(--mood-${w.mood})` } as React.CSSProperties)}
          >
            <div>
              <div className={cn("text-[11px] sm:text-xs", onSlate ? "opacity-75" : "text-ink/65")}>{w.d}</div>
              <div className="font-display text-base font-semibold leading-tight sm:text-xl">{w.n}</div>
            </div>
            <MoodIcon mood={w.mood} muted={onSlate} className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
            <div className={cn("whitespace-nowrap font-display text-[11px] font-medium sm:text-sm", w.income && !onSlate && "text-income")}>{w.spend}</div>
          </div>
        ))}
      </div>
    </figure>
  );
}
