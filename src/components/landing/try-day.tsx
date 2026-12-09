"use client";

import { useState, type CSSProperties } from "react";
import { MoodIcon } from "@/components/ui/mood-icon";
import { useLandingLang } from "@/components/landing/landing-lang";
import { MOOD_PRESETS, moodName } from "@/types";
import { digits, tr } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// The landing's "try it": the entry flow in three small controls (a mood face, an impulse
// switch, tags) and, beside it, the calendar day the entry paints. A low mood plus an
// impulse spend draws the red inset ring the app calls a storm. Everything here is a
// sample entry; nothing is saved. Starts in a resting state, so it reads with scripting off.

const TAGS = ["Work", "Friends", "Tired"] as const;
// Literal tr() calls, so scripts/check-i18n.mjs can see them.
const tagName = (t: string) => (t === "Work" ? tr("Work") : t === "Friends" ? tr("Friends") : tr("Tired"));

function line(mood: number, storm: boolean): string {
  if (storm) return tr("A low day that met a big spend gets a red ring. Catalyst calls it a storm.");
  if (mood <= 2) return tr("A low day, logged. Switch on impulse to see what a storm looks like.");
  if (mood === 3) return tr("Okay days sit in the middle of the colour ramp.");
  return tr("A good day takes its colour too, so the calendar reads like a weather map.");
}

export function TryDay() {
  useLandingLang(); // re-render when the language changes
  const [mood, setMood] = useState(4);
  const [impulse, setImpulse] = useState(false);
  const [tags, setTags] = useState<string[]>(["Work"]);
  const preset = MOOD_PRESETS[mood - 1];
  const storm = mood <= 2 && impulse;
  const toggleTag = (t: string) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  const names = [...tags.map(tagName), ...(impulse ? [tr("Impulse")] : [])];
  const meta = names.join(", ") || tr("No tags");
  const amount = `৳${digits("260")}`;

  return (
    <div className="mt-10 grid gap-3 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6">
      {/* The entry. */}
      <div className="rounded-3xl bg-card p-5 shadow-card sm:p-7">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold text-ink">{tr("New entry")}</h3>
          <span className="text-sm text-ink/60">{tr("Sample entry")}</span>
        </div>

        <div className="mt-5 flex items-end justify-between gap-3 rounded-2xl bg-ink/[0.05] px-4 py-3">
          <div>
            <div className="text-sm text-ink/70">{tr("Lunch")}</div>
            <div className="font-display text-4xl font-semibold leading-tight tabular text-ink">{amount}</div>
          </div>
          <span className="rounded-full bg-ink/10 px-3 py-1.5 text-sm font-medium text-ink">{tr("Food")}</span>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-ink/70">{tr("How did it feel?")}</legend>
          <div className="mt-3 flex items-center justify-between gap-2 sm:justify-start sm:gap-3">
            {MOOD_PRESETS.map((m) => (
              <button
                key={m.value}
                type="button"
                aria-pressed={mood === m.value}
                aria-label={moodName(m)}
                onClick={() => setMood(m.value)}
                className="lp-mood lp-mood-ring flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: `rgb(var(--mood-${m.value}))` }}
              >
                <MoodIcon mood={m.value} muted className="h-6 w-6 text-[rgb(var(--c-on-sky))]" strokeWidth={2.25} />
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-line px-4 py-3">
          <div>
            <div className="font-medium text-ink" id="lp-impulse">{tr("Impulse buy")}</div>
            <div className="text-sm text-ink/70">{tr("Not planned before you paid.")}</div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={impulse}
            aria-labelledby="lp-impulse"
            onClick={() => setImpulse((v) => !v)}
            className={cn(
              "lp-chip relative h-8 w-14 shrink-0 rounded-full",
              impulse ? "bg-[rgb(var(--c-accent-2))]" : "bg-ink/20",
            )}
          >
            <span
              className={cn(
                "lp-chip lp-knob absolute left-1 top-1 h-6 w-6 rounded-full bg-white",
                impulse && "translate-x-6",
              )}
            />
          </button>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-ink/70">{tr("Tags")}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tags.includes(t)}
                onClick={() => toggleTag(t)}
                className="lp-chip min-h-11 rounded-full px-4 text-sm font-medium text-ink ring-1 ring-ink/15 aria-pressed:bg-ink aria-pressed:text-[rgb(var(--c-card))] aria-pressed:ring-ink"
              >
                {tagName(t)}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* The day it paints. */}
      <div className="flex flex-col justify-center gap-5 lg:pl-4">
        <div className="text-sm font-medium text-ink/70">{tr("In your calendar")}</div>
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end">
          <div
            className={cn(
              "sky-tile lp-day flex aspect-[4/5] w-full max-w-[15rem] shrink-0 flex-col justify-between rounded-3xl p-4",
              storm && "ring-2 ring-inset ring-expense",
            )}
            style={{ "--tile-mood": preset.rgb } as CSSProperties}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-sm text-ink/70">{tr("Today")}</div>
                <div className="font-display text-xl font-semibold leading-tight text-ink">{moodName(preset)}</div>
              </div>
              <MoodIcon mood={mood} className="h-9 w-9" strokeWidth={2} />
            </div>
            <div>
              <div className="font-display text-3xl font-semibold leading-tight tabular text-ink">−{amount}</div>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-ink/10">
                <span
                  className="lp-chip block h-full origin-left rounded-full bg-expense"
                  style={{ transform: `scaleX(${impulse ? 0.9 : 0.4})` }}
                />
              </span>
            </div>
          </div>
          <p aria-live="polite" className="max-w-[16rem] text-base leading-relaxed text-ink/80">
            {line(mood, storm)}
            {storm && (
              <span className="mt-3 flex items-center gap-2 text-sm text-ink/70">
                <span aria-hidden className="h-4 w-6 rounded-md ring-2 ring-inset ring-expense" />
                {tr("Red ring: a storm day")}
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-card">
          <span
            className="sky-tile lp-day flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{ "--tile-mood": preset.rgb } as CSSProperties}
          >
            <MoodIcon mood={mood} className="h-5 w-5" strokeWidth={2.25} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="font-medium text-ink">{tr("Lunch")}</div>
            <div className="truncate text-sm text-ink/70">{meta}</div>
          </div>
          <div className="font-display text-lg font-semibold tabular text-expense">−{amount}</div>
        </div>
      </div>
    </div>
  );
}
