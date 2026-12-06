"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { RANGE_LABELS, RANGES, type Range } from "@/lib/range";
import { cn } from "@/lib/utils";
import { tr } from "@/lib/i18n";

// The dashboard's single period selector: Day / Week / Month / Last 30 days / Year +
// prev / Now / next.
// Compact on phones so both groups share one row. `ranges` narrows the choice
// (the AI summaries offer Week / Month / Last 30 days / Year).
export function RangeControls({
  range,
  setRange,
  offset,
  setOffset,
  ranges = RANGES,
}: {
  range: Range;
  setRange: (r: Range) => void;
  offset: number;
  setOffset: (o: number | ((p: number) => number)) => void;
  ranges?: readonly Range[];
}) {
  const navCls =
    "flex h-9 items-center justify-center rounded-xl bg-card text-ink/70 shadow-card transition-colors hover:text-ink disabled:opacity-40";
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      {/* Scrolls sideways if the tabs are wider than a small phone. */}
      <div className="flex max-w-full gap-0.5 overflow-x-auto rounded-xl bg-ink/[0.06] p-1">
        {ranges.map((r) => (
          <button
            key={r}
            onClick={() => {
              setRange(r);
              setOffset(0);
            }}
            className={cn(
              "min-h-8 whitespace-nowrap rounded-lg px-2.5 text-sm font-medium transition-colors duration-150 sm:px-3",
              range === r ? "seg-on text-ink" : "text-ink/60 hover:text-ink",
            )}
          >
            {tr(RANGE_LABELS[r])}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => setOffset((o) => o - 1)}
          aria-label={tr("Previous period")}
          className={cn(navCls, "w-9")}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </button>
        <button
          onClick={() => setOffset(0)}
          disabled={offset === 0}
          className={cn(navCls, "px-3 text-sm font-medium")}
        >
          {tr("Now")}
        </button>
        <button
          onClick={() => setOffset((o) => Math.min(0, o + 1))}
          disabled={offset >= 0}
          aria-label={tr("Next period")}
          className={cn(navCls, "w-9")}
        >
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
