"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { MoodIcon } from "@/components/ui/mood-icon";
import { SkyWeek } from "@/components/brand/sky-week";
import { MOOD_PRESETS } from "@/types";

// The hero's product: a bento of three tiles in three hues. The mood control is the
// thing to try: pick how today feels and the tile takes that mood's colour and shows
// what a day like it costs. The figures are a labelled sample, not real data.
const SAMPLE_SPEND: Record<number, number> = { 1: 2480, 2: 1640, 3: 680, 4: 470, 5: 390 };
const MAX = 2480;
const money = (n: number) => `৳${n.toLocaleString("en-IN")}`;
const compact = (n: number) => (n >= 1000 ? `৳${(n / 1000).toFixed(1)}K` : `৳${n}`);

export function HeroBento() {
  const [mood, setMood] = useState(2);
  const spend = SAMPLE_SPEND[mood];
  const name = MOOD_PRESETS[mood - 1].label.toLowerCase();

  return (
    <div className="grid w-full gap-3 sm:grid-cols-2" aria-label="Sample Catalyst screens">
      {/* The control to try: the tile takes the picked mood's colour. */}
      <div
        className="tile lp-rise lp-lift flex flex-col justify-between rounded-3xl p-5 transition-colors duration-300"
        style={{
          "--d": "120ms",
          backgroundColor: `color-mix(in oklab, rgb(var(--mood-${mood})) 42%, white)`,
        } as React.CSSProperties}
      >
        <div>
          <div className="font-display text-lg font-semibold">How does today feel?</div>
          <div className="mt-3 flex gap-2" role="group" aria-label="Pick a mood">
            {MOOD_PRESETS.map((m) => (
              <button
                key={m.value}
                type="button"
                aria-pressed={mood === m.value}
                aria-label={m.label}
                onClick={() => setMood(m.value)}
                className="flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-150 active:scale-95"
                style={{
                  backgroundColor: `rgb(var(--mood-${m.value}))`,
                  boxShadow: mood === m.value ? "0 0 0 2px rgb(var(--c-ink))" : "0 0 0 1px rgb(var(--c-ink) / 0.12)",
                  transform: mood === m.value ? "scale(1.1)" : undefined,
                }}
              >
                <MoodIcon mood={m.value} muted className="h-5 w-5 text-ink" strokeWidth={2.25} />
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6" aria-live="polite">
          <div className="text-sm text-ink/75">Typical spend on a {name} day</div>
          <div className="font-display text-5xl font-semibold leading-none tracking-tight [font-stretch:92%]">{money(spend)}</div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10">
            <div
              className="h-full origin-left rounded-full bg-ink transition-transform duration-500"
              style={{ transform: `scaleX(${(spend / MAX).toFixed(3)})`, transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            />
          </div>
        </div>
      </div>

      {/* Balance: the deep field, with in and out each in its own colour. */}
      <div className="slate lp-rise lp-lift flex flex-col justify-between rounded-3xl p-5" style={{ "--d": "220ms" } as React.CSSProperties}>
        <div>
          <div className="text-sm text-[rgb(var(--c-on-slate)/0.75)]">This month</div>
          <div className="mt-1 font-display text-[2.5rem] font-semibold leading-none tracking-tight [font-stretch:92%]">+৳18,240</div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <div className="rounded-2xl bg-white/[0.08] p-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[rgb(var(--mood-5))] text-[rgb(var(--c-on-sky))]">
              <ArrowDownLeft className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
            </span>
            <div className="mt-2 text-xs text-[rgb(var(--c-on-slate)/0.75)]">Money in</div>
            <div className="font-display text-lg font-semibold">৳42,000</div>
          </div>
          <div className="rounded-2xl bg-white/[0.08] p-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-expense text-white dark:text-[rgb(var(--c-on-sky))]">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
            </span>
            <div className="mt-2 text-xs text-[rgb(var(--c-on-slate)/0.75)]">Money out</div>
            <div className="font-display text-lg font-semibold">৳23,760</div>
          </div>
        </div>
      </div>

      {/* The last seven days, each in its mood's colour. */}
      <div className="lp-rise lp-lift rounded-3xl bg-card p-4 shadow-card sm:col-span-2" style={{ "--d": "320ms" } as React.CSSProperties}>
        <div className="mb-3 flex items-baseline justify-between px-1">
          <div className="font-display text-base font-semibold text-ink">Last 7 days</div>
          <div className="text-xs text-ink/60">Today follows the mood you pick</div>
        </div>
        <SkyWeek today={{ mood, spend: compact(spend) }} />
      </div>
      <p className="text-sm text-ink/65 sm:col-span-2">All figures here are sample data.</p>
    </div>
  );
}
