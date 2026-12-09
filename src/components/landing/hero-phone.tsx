"use client";

import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, HandCoins, Wallet, type LucideIcon } from "lucide-react";
import { MoodIcon } from "@/components/ui/mood-icon";
import { useLandingLang } from "@/components/landing/landing-lang";
import { MOOD_PRESETS, moodName } from "@/types";
import { tr } from "@/lib/i18n";

// The hero's picture: the app's one daily moment, on a phone. A big face wears the
// mood you pick (the mouth bends, the colour changes) and a wash behind the phone
// follows it. No figures, no charts and no calendar; three chips say what else it does.

/** The face's mouth for a mood: a smile for great, flat for okay, a frown for awful. */
const mouth = (mood: number) => {
  const k = (mood - 3) / 2;
  return `M 30 ${66 - 6 * k} Q 50 ${66 + 22 * k} 70 ${66 - 6 * k}`;
};

// Built at render, so the labels follow the language.
const chips = (): { icon: LucideIcon; label: string; tile: string; place: string; delay: string }[] => [
  { icon: Camera, label: tr("Scan a memo"), tile: "tile-coral", place: "left-0 top-[14%]", delay: "700ms" },
  { icon: HandCoins, label: tr("Dhar and baki"), tile: "tile-teal", place: "right-0 top-[44%]", delay: "820ms" },
  { icon: Wallet, label: tr("Every wallet"), tile: "tile-magenta", place: "bottom-[27%] left-0", delay: "940ms" },
];

export function HeroPhone() {
  useLandingLang(); // re-render when the language changes
  const [mood, setMood] = useState(4);
  const still = useReducedMotion();
  const preset = MOOD_PRESETS[mood - 1];

  return (
    <div className="relative mx-auto w-full max-w-[34rem] py-4">
      {/* The wash behind the phone follows the mood. */}
      <span
        aria-hidden
        className="lp-halo absolute left-1/2 top-1/2 -z-10 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ backgroundColor: `color-mix(in oklab, rgb(var(--mood-${mood})) var(--halo-k), rgb(var(--c-paper)))` } as CSSProperties}
      />

      <div className="lp-rise mx-auto w-[18rem] rounded-[2.75rem] bg-slate p-2.5 shadow-[0_32px_64px_-28px_rgb(var(--c-ink)/0.55)] ring-1 ring-ink/10" style={{ "--d": "200ms" } as CSSProperties}>
        <div
          className="sky-tile lp-screen flex aspect-[9/18.5] flex-col items-center rounded-[2.25rem] px-5 pb-6 pt-4 text-ink"
          style={{ "--tile-mood": preset.rgb } as CSSProperties}
        >
          <span aria-hidden className="h-1.5 w-14 rounded-full bg-ink/15" />
          <h2 className="mt-8 text-center font-display text-xl font-semibold leading-tight">{tr("How does today feel?")}</h2>

          <svg viewBox="0 0 100 100" aria-hidden className="mt-6 w-[64%]">
            <circle cx="50" cy="50" r="46" style={{ fill: `rgb(var(--mood-${mood}))`, transition: "fill 0.4s" }} />
            <circle cx="36" cy="42" r="5" fill="rgb(var(--c-on-sky))" />
            <circle cx="64" cy="42" r="5" fill="rgb(var(--c-on-sky))" />
            <motion.path
              d={mouth(mood)}
              animate={{ d: mouth(mood) }}
              transition={{ duration: still ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              fill="none"
              stroke="rgb(var(--c-on-sky))"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
          <div className="mt-5 font-display text-3xl font-semibold" aria-live="polite">
            {moodName(preset)}
          </div>

          <div role="group" aria-label={tr("How does today feel?")} className="mt-auto flex items-center justify-center gap-2">
            {MOOD_PRESETS.map((m) => (
              <button
                key={m.value}
                type="button"
                aria-pressed={mood === m.value}
                aria-label={moodName(m)}
                onClick={() => setMood(m.value)}
                className="lp-mood flex h-11 w-11 items-center justify-center rounded-full"
                style={{ backgroundColor: `rgb(var(--mood-${m.value}))` }}
              >
                <MoodIcon mood={m.value} muted className="h-5 w-5 text-[rgb(var(--c-on-sky))]" strokeWidth={2.25} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {chips().map(({ icon: Icon, label, tile, place, delay }) => (
        <div
          key={label}
          className={`lp-pop lp-lift absolute hidden items-center gap-3 rounded-2xl bg-card py-2.5 pl-2.5 pr-4 shadow-card lg:flex ${place}`}
          style={{ "--d": delay } as CSSProperties}
        >
          <span className={`tile ${tile} flex h-10 w-10 items-center justify-center rounded-xl`}>
            <Icon className="h-5 w-5" aria-hidden strokeWidth={2} />
          </span>
          <span className="text-sm font-semibold text-ink">{label}</span>
        </div>
      ))}
    </div>
  );
}
