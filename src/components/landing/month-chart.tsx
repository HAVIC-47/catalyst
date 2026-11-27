"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { DAYS, MARKED, MOODS, R, SPENT, smooth } from "./sample";

type View = "mood" | "money" | "both";
const VIEWS: { id: View; label: string }[] = [
  { id: "mood", label: "Mood" },
  { id: "money", label: "Money" },
  { id: "both", label: "Together" },
];

// Plot box inside a 600 x 500 viewBox. Labels are sized in viewBox units from the width the
// svg is actually drawn at, so they stay about 13px on screen from a phone to a desktop.
const W = 600;
const H = 500;
const Y0 = 36; // top
const Y1 = 404; // bottom
const X1 = 566;
const MAX_SPENT = Math.max(...SPENT);
const moodY = (m: number) => Y1 - ((m - 1) / 4) * (Y1 - Y0);
const moneyY = (s: number) => Y1 - (s / MAX_SPENT) * (Y1 - Y0);
const MOOD_NAMES = ["Awful", "Low", "Okay", "Good", "Great"];
const LABEL_PX = 13;

/** The left page of the opening spread: a month drawn as two lines, mood in ink and money in
 *  clay. The three words under it switch which line is lit. */
export function MonthChart() {
  const [view, setView] = useState<View>("both");
  const [fs, setFs] = useState(LABEL_PX);
  const svgRef = useRef<SVGSVGElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setFs(Math.max(LABEL_PX, LABEL_PX * (W / w)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Room on the left for the five mood names grows with the label size.
  const x0 = 46 + Math.max(0, fs - LABEL_PX) * 3;
  const x = (i: number) => x0 + (i / (DAYS - 1)) * (X1 - x0);
  const moodPath = useMemo(() => smooth(MOODS.map((m, i) => [x(i), moodY(m)] as [number, number])), [x0]); // eslint-disable-line react-hooks/exhaustive-deps
  const moneyPath = useMemo(() => smooth(SPENT.map((s, i) => [x(i), moneyY(s)] as [number, number])), [x0]); // eslint-disable-line react-hooks/exhaustive-deps

  const moodOn = view !== "money";
  const moneyOn = view !== "mood";

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = VIEWS.findIndex((v) => v.id === view);
    const next = (i + step + VIEWS.length) % VIEWS.length;
    setView(VIEWS[next].id);
    buttons.current[next]?.focus();
  };

  return (
    <figure>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="A sample month drawn as two lines: mood in ink and spending in clay. When the mood line dips, the spending line rises."
        className="h-auto w-full"
      >
        {/* Five mood levels as hairlines, named on the left. */}
        {MOOD_NAMES.map((name, i) => {
          const y = moodY(i + 1);
          return (
            <g key={name}>
              <line x1={x0} x2={X1} y1={y} y2={y} stroke="rgb(var(--c-ink) / 0.16)" strokeWidth="1" />
              <text x={x0 - 10} y={y + fs * 0.32} textAnchor="end" fontSize={fs} fill="rgb(var(--c-ink) / 0.7)">
                {name}
              </text>
            </g>
          );
        })}
        {[1, 10, 20, 30].map((d) => (
          <text key={d} x={x(d - 1)} y={Y1 + 18 + fs} textAnchor="middle" fontSize={fs} fill="rgb(var(--c-ink) / 0.7)">
            {d}
          </text>
        ))}

        {/* The days a low mood met a big spend. */}
        {MARKED.map((d) => (
          <circle
            key={d.day}
            cx={x(d.day - 1)}
            cy={moneyY(d.spent)}
            r="11"
            fill="none"
            stroke="rgb(var(--c-accent))"
            strokeWidth="1.5"
            style={{ opacity: moneyOn ? 1 : 0, transition: "opacity 0.4s ease" }}
          />
        ))}

        <path
          d={moodPath}
          pathLength={1}
          fill="none"
          stroke="rgb(var(--c-ink))"
          strokeWidth="2"
          strokeLinecap="round"
          className="lp-draw"
          style={{ opacity: moodOn ? 1 : 0.14, transition: "opacity 0.4s ease" }}
        />
        <path
          d={moneyPath}
          pathLength={1}
          fill="none"
          stroke="rgb(var(--c-accent))"
          strokeWidth="2"
          strokeLinecap="round"
          className="lp-draw lp-draw-late"
          style={{ opacity: moneyOn ? 1 : 0.14, transition: "opacity 0.4s ease" }}
        />
      </svg>

      <div
        role="radiogroup"
        aria-label="Which line to show"
        onKeyDown={onKey}
        className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-1"
      >
        {VIEWS.map((v, i) => {
          const on = view === v.id;
          return (
            <button
              key={v.id}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setView(v.id)}
              className={cn(
                "lp-cap min-h-[44px] border-b-2 px-0.5 transition-colors duration-200",
                on ? "border-amber text-ink" : "border-transparent text-ink/65 hover:text-ink",
              )}
            >
              {v.id !== "both" && (
                <span
                  aria-hidden
                  className="mr-2 inline-block h-[2px] w-4 align-middle"
                  style={{ backgroundColor: v.id === "mood" ? "rgb(var(--c-ink))" : "rgb(var(--c-accent))" }}
                />
              )}
              {v.label}
            </button>
          );
        })}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[13px] text-ink/70">
        <span>Sample month. Clay rings: a low mood, a big spend. The lines run opposite, r = {R.toFixed(2).replace("-", "−")}.</span>
        <span lang="bn" className="lp-bn text-[15px]">
          টাকা আর মনের হিসাব
        </span>
      </figcaption>
    </figure>
  );
}
