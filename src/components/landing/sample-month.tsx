import { MoodIcon } from "@/components/ui/mood-icon";
import { tr } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// The landing's product picture: the app's home screen, built live with a sample
// month (December 2026). Each day is its mood's sky, its spend sits underneath as
// a bar, and the red ring marks a low mood that met a big spend. Labelled "Sample".
const MOODS = [0, 0, 3, 4, 2, 1, 4, 5, 3, 4, 2, 2, 4, 5, 3, 4, 1, 3, 4, 4, 5, 3, 2, 4, 4, 3, 5, 0, 0, 0, 0, 0, 0, 0, 0];
const SPEND = [0, 0, 640, 410, 1860, 2480, 520, 300, 760, 450, 1320, 1640, 380, 220, 690, 510, 2950, 610, 340, 480, 260, 870, 1490, 430, 380, 720, 180, 0, 0, 0, 0, 0, 0, 0, 0];
const MAX = 2950;
const short = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n));

export function SampleMonth({ className }: { className?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-3xl bg-card shadow-card", className)} aria-label="Sample month in the Catalyst calendar">
      <div className="slate flex flex-wrap items-end justify-between gap-3 px-5 py-4 sm:px-6">
        <div>
          <div className="text-xs text-[rgb(var(--c-on-slate)/0.7)]">December so far</div>
          <div className="font-display text-2xl font-semibold leading-tight sm:text-3xl">+৳18,240</div>
        </div>
        <div className="flex gap-4 text-sm">
          <div>
            <div className="text-xs text-[rgb(var(--c-on-slate)/0.7)]">Money in</div>
            <div className="font-display font-semibold">৳42,000</div>
          </div>
          <div>
            <div className="text-xs text-[rgb(var(--c-on-slate)/0.7)]">Money out</div>
            <div className="font-display font-semibold">৳23,760</div>
          </div>
        </div>
      </div>
      <div className="p-3 sm:p-4">
        <div className="mb-1.5 grid grid-cols-7 gap-1 text-[11px] text-ink/60 sm:gap-1.5 sm:text-xs">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="px-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
          {MOODS.map((m, i) => {
            const day = i - 1;
            const inMonth = day >= 1 && day <= 31;
            const spend = SPEND[i];
            const storm = m > 0 && m <= 2 && spend >= MAX * 0.45;
            return (
              <div
                key={i}
                className={cn(
                  "flex aspect-[4/5] min-w-0 flex-col justify-between rounded-lg p-1 sm:rounded-xl sm:p-1.5",
                  m ? "sky-tile" : inMonth ? "bg-paper" : "bg-transparent",
                  storm && "ring-2 ring-inset ring-expense",
                )}
                style={m ? ({ "--tile-mood": `var(--mood-${m})` } as React.CSSProperties) : undefined}
              >
                <div className="flex items-start justify-between">
                  <span className={cn("font-display text-[11px] font-medium leading-none sm:text-xs", !inMonth && "opacity-0")}>
                    {inMonth ? day : ""}
                  </span>
                  {m > 0 && <MoodIcon mood={m} className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2} />}
                </div>
                {spend > 0 && (
                  <div>
                    <div className="hidden font-display text-[11px] leading-none text-ink/80 sm:block">−{short(spend)}</div>
                    <span className="mt-1 block h-1 overflow-hidden rounded-full bg-ink/[0.08]">
                      <span
                        className="block h-full origin-left rounded-full bg-expense"
                        style={{ transform: `scaleX(${Math.max(0.15, Math.sqrt(spend / MAX)).toFixed(3)})` }}
                      />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <figcaption className="border-t border-line px-5 py-2.5 text-xs text-ink/60 sm:px-6">Sample month</figcaption>
    </figure>
  );
}

/** Fourteen sample days: the sky behind each day, its net as a bar, mood as a line. */
export function SampleTrend({ className }: { className?: string }) {
  const days = [
    { m: 3, net: -640 }, { m: 4, net: -410 }, { m: 2, net: -1860 }, { m: 1, net: -2480 }, { m: 4, net: -520 },
    { m: 5, net: 8500 }, { m: 3, net: -760 }, { m: 4, net: -450 }, { m: 2, net: -1320 }, { m: 2, net: -1640 },
    { m: 4, net: -380 }, { m: 5, net: -220 }, { m: 3, net: -690 }, { m: 1, net: -2950 },
  ];
  const W = 560, H = 240, top = 16, mid = 150, colW = W / days.length;
  const yNet = (v: number) => (v >= 0 ? mid - (v / 9000) * (mid - top) : mid + (-v / 3000) * (H - mid - 12));
  const yMood = (m: number) => top + ((5 - m) / 4) * (mid - top - 10);
  const line = days.map((d, i) => `${i ? "L" : "M"}${(i + 0.5) * colW},${yMood(d.m)}`).join(" ");
  return (
    <figure className={cn("w-full", className)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={tr("Sample chart: mood falls on the days spending rises")}>
        {days.map((d, i) => (
          <rect key={`s${i}`} x={i * colW + 2} y={top - 8} width={colW - 4} height={H - top} rx={6} fill={`rgb(var(--mood-${d.m}))`} fillOpacity={0.3} />
        ))}
        <line x1={0} x2={W} y1={mid} y2={mid} stroke="rgb(var(--c-ink) / 0.2)" />
        {days.map((d, i) => {
          const y = yNet(d.net);
          return (
            <rect
              key={`b${i}`}
              x={i * colW + colW * 0.3}
              y={Math.min(y, mid)}
              width={colW * 0.4}
              height={Math.max(2, Math.abs(y - mid))}
              rx={3}
              fill={d.net >= 0 ? "rgb(var(--c-income))" : "rgb(var(--c-expense))"}
              fillOpacity={0.78}
            />
          );
        })}
        <path d={line} fill="none" stroke="rgb(var(--c-violet))" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
        {days.map((d, i) => (
          <circle key={`c${i}`} cx={(i + 0.5) * colW} cy={yMood(d.m)} r={3.5} fill="rgb(var(--c-violet))" />
        ))}
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink/60">
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-violet" aria-hidden />{tr("Mood")}</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-expense" aria-hidden />{tr("Money out")}</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-income" aria-hidden />{tr("Money in")}</span>
        <span>{tr("Sample fortnight")}</span>
      </figcaption>
    </figure>
  );
}
