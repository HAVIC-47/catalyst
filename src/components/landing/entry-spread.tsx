import { MoodIcon } from "@/components/ui/mood-icon";
import { MOOD_PRESETS } from "@/types";
import { cn } from "@/lib/utils";
import { Spread } from "./spread";

const STEPS = [
  { t: "Amount and category", b: "Type the taka, pick Food or Transport or your own. Place and time are optional." },
  { t: "How the day felt", b: "Tap one of five moods and, if you like, what it was about: Family time, Work, Travel." },
  { t: "Save", b: "The spend and the mood are written together, and every chart updates." },
];

// Spread three, mirrored: the words on the left page, the entry itself on the right.
export function EntrySpread() {
  return (
    <Spread
      left={
        <div>
          <h2 className="lp-display text-[clamp(2.4rem,5vw,4rem)] text-ink">
            Three taps from
            <br />a spend to <em>a feeling.</em>
          </h2>
          <ol className="mt-9 max-w-xl">
            {STEPS.map((s) => (
              <li key={s.t} className="border-t border-line py-4">
                <div className="lp-display text-[1.5rem] text-ink">{s.t}</div>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/75">{s.b}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/75">
            On a computer, press{" "}
            <kbd className="rounded-sm border border-line px-1.5 py-0.5 text-[13px] font-semibold text-ink">Ctrl</kbd>{" "}
            <kbd className="rounded-sm border border-line px-1.5 py-0.5 text-[13px] font-semibold text-ink">K</kbd> anywhere to
            log without leaving the page.
          </p>
        </div>
      }
      right={
        <div aria-hidden className="mx-auto max-w-lg lg:mt-6">
          <div className="flex items-baseline gap-4">
            <span className="text-[15px] text-ink/70">Amount</span>
            <span className="lp-display text-[clamp(4rem,9vw,7rem)] text-ink">
              <span className="mr-[0.1em]">৳</span>350
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-3 text-[15px] text-ink/80">
            <span className="font-semibold text-amber">Food</span>
            <span>Transport</span>
            <span>Shopping</span>
          </div>

          <div className="mt-10 grid grid-cols-5 gap-2">
            {MOOD_PRESETS.map((m) => (
              <div key={m.value} className="flex flex-col items-center gap-2">
                <span
                  className={cn(
                    "rounded-full",
                    m.value === 4 && "shadow-[0_0_0_3px_rgb(var(--c-paper)),0_0_0_4.5px_rgb(var(--c-accent))]",
                  )}
                >
                  <MoodIcon mood={m.value} className="h-9 w-9" strokeWidth={1.5} />
                </span>
                <span className={cn("text-[13px]", m.value === 4 ? "font-semibold text-ink" : "text-ink/65")}>
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-3 text-[15px] text-ink/80">
            <span className="font-semibold text-amber">Family time</span>
            <span>Work</span>
            <span>Travel</span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[15px] text-ink">
            <span>Impulse buy</span>
            <span className="text-ink/70">Yes</span>
          </div>
        </div>
      }
    />
  );
}
