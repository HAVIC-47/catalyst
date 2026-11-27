import { MoodIcon } from "@/components/ui/mood-icon";
import { moodPreset } from "@/types";
import { MARKED, MOODS } from "./sample";
import { Spread } from "./spread";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MARKED_DAYS = new Set(MARKED.map((d) => d.day));

function hexToRgb(hex: string) {
  const m = hex.replace("#", "");
  return `${parseInt(m.slice(0, 2), 16)} ${parseInt(m.slice(2, 4), 16)} ${parseInt(m.slice(4, 6), 16)}`;
}

// Spread two: the month as a calendar, tinted by mood, and the days it cost the most.
export function PairingSpread() {
  return (
    <Spread
      left={
        <figure>
          <div
            className="grid grid-cols-7 gap-px border border-line bg-[var(--c-line)]"
            role="img"
            aria-label="A sample month as a calendar, each day tinted by its mood. Four days are ringed in clay."
          >
            {WEEKDAYS.map((d, i) => (
              <div key={i} className="lp-cap bg-paper py-2 text-center text-ink/70">
                {d}
              </div>
            ))}
            {MOODS.map((m, i) => {
              const day = i + 1;
              const marked = MARKED_DAYS.has(day);
              return (
                <div
                  key={day}
                  className="relative flex aspect-[1/0.9] items-start justify-start p-1.5 sm:p-2.5"
                  style={{ backgroundColor: `rgb(${hexToRgb(moodPreset(m).color)} / 0.3)` }}
                >
                  <span className="lp-display text-[1.15rem] leading-none text-ink">{day}</span>
                  {marked && <span aria-hidden className="absolute inset-1 rounded-full border-[1.5px] border-amber" />}
                </div>
              );
            })}
          </div>
          <figcaption className="mt-3 text-[13px] text-ink/70">
            Sample month. Each day is tinted by its mood; clay rings mark a low mood with a big spend.
          </figcaption>
        </figure>
      }
      right={
        <div>
          <h2 className="lp-display text-[clamp(2.4rem,5vw,4rem)] text-ink">
            See the days
            <br />
            they <em>collide.</em>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            Spending alone tells half the story. Catalyst draws the other half, the mood under each transaction, so
            the trigger stops hiding.
          </p>

          <table className="mt-9 w-full max-w-xl border-collapse text-left">
            <caption className="lp-cap pb-3 text-left text-ink/70">Marked in this sample</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Mood</th>
                <th scope="col">Spent</th>
              </tr>
            </thead>
            <tbody>
              {MARKED.map((d) => (
                <tr key={d.day} className="border-t border-line">
                  <th scope="row" className="py-3 pr-3 text-[15px] font-medium text-ink">
                    {WEEKDAY_NAMES[(d.day - 1) % 7]} {d.day}
                  </th>
                  <td className="py-3 pr-3">
                    <span className="inline-flex items-center gap-2 text-[15px] text-ink/80">
                      <MoodIcon mood={d.mood} className="h-[18px] w-[18px]" strokeWidth={1.75} />
                      {moodPreset(d.mood).label}
                    </span>
                  </td>
                  <td className="lp-display py-3 text-right text-[1.5rem] text-amber">
                    <span className="mr-[0.08em]">৳</span>
                    {d.spent.toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      }
    />
  );
}
