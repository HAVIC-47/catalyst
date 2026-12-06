"use client";

import { useMemo, useState, type CSSProperties } from "react";
import {
  addMonths,
  addWeeks,
  addYears,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  endOfYear,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAppData } from "@/hooks/use-app-data";
import { MOOD_PRESETS, moodPreset, moodName } from "@/types";
import { cn, compactCurrency, formatCurrency, toDateKey, fmt } from "@/lib/utils";
import { MoodIcon } from "@/components/ui/mood-icon";
import { tr, trn } from "@/lib/i18n";
import { dayFlows } from "@/lib/money";

type Range = "week" | "month" | "year";
const RANGES: Range[] = ["week", "month", "year"];
const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
/** A weekday head in the interface language, sentence case in English. */
const weekday = (d: string) => {
  const t = tr(d);
  return t === d ? d[0] + d.slice(1).toLowerCase() : t;
};

interface CellData {
  net: number;
  income: number;
  expense: number;
  mood?: number;
}
type DayMap = Map<string, CellData & { moodSum: number; moodN: number }>;

/** The day's mood colour, read by .sky-tile (globals.css). No mood, no colour. */
function skyStyle(data: CellData | undefined): CSSProperties {
  if (!data?.mood) return {};
  return { "--tile-mood": moodPreset(data.mood).rgb } as CSSProperties;
}

/** A storm day: a low mood and a heavy spend for the period. */
const isStorm = (data: CellData | undefined, maxSpend: number) =>
  !!data?.mood && data.mood <= 2 && maxSpend > 0 && data.expense >= maxSpend * 0.45;

/**
 * Year-view tint, for tiny cells where colour is the only signal: the mood sky,
 * or a spend wash (√-scaled, with a floor) on days with money but no mood.
 */
function yearCellStyle(data: CellData | undefined, maxFlow: number): CSSProperties {
  if (!data || (!data.mood && data.income + data.expense === 0)) return {};
  if (data.mood) return { backgroundColor: `rgb(${moodPreset(data.mood).rgb} / var(--yr-mood))` };
  const spendHeavier = data.expense >= data.income;
  const flow = spendHeavier ? data.expense : data.income;
  const level = maxFlow > 0 ? Math.sqrt(Math.min(1, flow / maxFlow)) : 1;
  const rgb = spendHeavier ? "var(--c-expense)" : "var(--c-income)";
  return { backgroundColor: `rgb(${rgb} / calc((var(--yr-floor) + var(--yr-span) * ${level.toFixed(3)}) * 0.6))` };
}

export default function CalendarPage() {
  const { transactions, moods, debts, debtPayments, openEntry, loading } = useAppData();
  const [range, setRange] = useState<Range>("month");
  const [cursor, setCursor] = useState(() => new Date());

  // Index every day across all data once.
  const byDay = useMemo(() => {
    type Cell = CellData & { moodSum: number; moodN: number };
    const map = new Map<string, Cell>();
    const get = (k: string): Cell =>
      map.get(k) ?? map.set(k, { net: 0, income: 0, expense: 0, moodSum: 0, moodN: 0 }).get(k)!;
    // One source for daily money (lib/money dayFlows): incomes, expenses and dhar.
    for (const [k, f] of dayFlows(transactions, debts, debtPayments)) {
      const e = get(k);
      e.income += f.income;
      e.expense += f.expense;
      e.net += f.income - f.expense;
    }
    for (const m of moods) {
      const e = get(m.loggedOn);
      e.moodSum += m.mood;
      e.moodN += 1;
    }
    for (const e of map.values()) if (e.moodN > 0) e.mood = Math.round(e.moodSum / e.moodN);
    return map;
  }, [transactions, moods, debts, debtPayments]);

  const period = useMemo(() => {
    if (range === "week") {
      const s = startOfWeek(cursor);
      const e = endOfWeek(cursor);
      return { start: s, end: e, label: `${fmt(s, "MMM d")} – ${fmt(e, "MMM d, yyyy")}` };
    }
    if (range === "year") {
      const s = startOfYear(cursor);
      const e = endOfYear(cursor);
      return { start: s, end: e, label: fmt(cursor, "yyyy") };
    }
    return {
      start: startOfMonth(cursor),
      end: endOfMonth(cursor),
      label: fmt(cursor, "MMMM yyyy"),
    };
  }, [range, cursor]);

  const summary = useMemo(() => {
    let income = 0,
      expense = 0,
      count = 0,
      maxFlow = 0,
      maxSpend = 0;
    const startKey = toDateKey(period.start);
    const endKey = toDateKey(period.end);
    for (const [key, v] of byDay) {
      if (key < startKey || key > endKey) continue;
      income += v.income;
      expense += v.expense;
      if (v.income || v.expense || v.mood) count++;
      maxFlow = Math.max(maxFlow, v.income + v.expense);
      maxSpend = Math.max(maxSpend, v.expense);
    }
    return { income, expense, net: income - expense, count, maxFlow, maxSpend };
  }, [byDay, period]);

  const goPrev = () =>
    setCursor((c) => (range === "week" ? addWeeks(c, -1) : range === "year" ? addYears(c, -1) : addMonths(c, -1)));
  const goNext = () =>
    setCursor((c) => (range === "week" ? addWeeks(c, 1) : range === "year" ? addYears(c, 1) : addMonths(c, 1)));

  // Week + month fit the phone screen exactly (see .cal-fit); the 12-month year
  // view is too tall for that and scrolls normally.
  const fit = range !== "year";

  const navBtn =
    "flex h-10 min-w-10 items-center justify-center rounded-xl bg-card text-ink/70 shadow-card transition-colors hover:text-ink";

  return (
    <div className={cn("mx-auto flex max-w-[90rem] flex-col px-4 pb-3 pt-4 sm:px-6 lg:block lg:px-8 lg:py-7", fit && "cal-fit")}>
      {/* Header: the period, its three figures, then the controls. */}
      <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 lg:mb-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {/* Scales with screen height (and width) on phones so short screens keep
                room for the grid. */}
            <h1 className="font-display text-[length:clamp(1.625rem,min(4.4vh,8.4vw),2.25rem)] font-semibold leading-none tracking-tight text-ink sm:text-[2.75rem]">
              {period.label}
            </h1>
            <span className="text-sm text-ink/55">
              {loading ? tr("loading…") : trn(summary.count, "{n} active day", "{n} active days")}
            </span>
          </div>
          <dl className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-1 lg:mt-3">
            <div className="flex items-baseline gap-1.5">
              <dt className="text-sm text-ink/55">{tr("Net")}</dt>
              <dd className={cn("font-mono text-base font-semibold sm:text-lg", summary.net >= 0 ? "text-income" : "text-expense")}>
                {formatCurrency(summary.net, { sign: true })}
              </dd>
            </div>
            <div className="flex items-baseline gap-1.5">
              <dt className="text-sm text-ink/55">{tr("In")}</dt>
              <dd className="font-mono text-base font-medium text-ink sm:text-lg">{compactCurrency(summary.income)}</dd>
            </div>
            <div className="flex items-baseline gap-1.5">
              <dt className="text-sm text-ink/55">{tr("Out")}</dt>
              <dd className="font-mono text-base font-medium text-ink sm:text-lg">{compactCurrency(summary.expense)}</dd>
            </div>
          </dl>
        </div>

        {/* One row on phones: range tabs left, prev / today / next right. */}
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <div className="flex gap-0.5 rounded-xl bg-ink/[0.06] p-1" role="tablist" aria-label={tr("Range")}>
            {RANGES.map((r) => (
              <button
                key={r}
                role="tab"
                aria-selected={range === r}
                onClick={() => {
                  setRange(r);
                  setCursor(new Date());
                }}
                className={cn(
                  "min-h-8 rounded-lg px-3 text-sm font-medium transition-colors duration-150",
                  range === r ? "seg-on text-ink" : "text-ink/60 hover:text-ink",
                )}
              >
                {tr(r[0].toUpperCase() + r.slice(1))}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:ml-0">
            <button onClick={goPrev} aria-label={tr("Previous")} className={navBtn}>
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
            <button onClick={() => setCursor(new Date())} className={cn(navBtn, "px-3.5 text-sm font-medium")}>
              {tr("Today")}
            </button>
            <button onClick={goNext} aria-label={tr("Next")} className={navBtn}>
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* Legend: the five skies, each with its face, and the storm mark. */}
      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink/60 lg:mb-4">
        <div className="flex items-center gap-1" aria-label={tr("Mood")}>
          <span className="mr-1 text-ink/60">{tr("Mood")}</span>
          {MOOD_PRESETS.map((m) => (
            <span
              key={m.value}
              title={moodName(m)}
              className="sky-tile flex h-6 w-6 items-center justify-center rounded-md"
              style={{ "--tile-mood": m.rgb } as CSSProperties}
            >
              <MoodIcon mood={m.value} className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          ))}
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-1 w-6 rounded-full bg-expense" aria-hidden />
          {tr("Spend")}
        </div>
        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-md ring-2 ring-inset ring-expense" aria-hidden />
          {tr("Low mood, big spend")}
        </div>
      </div>

      {range === "week" && <WeekView cursor={cursor} byDay={byDay} maxSpend={summary.maxSpend} openEntry={openEntry} />}
      {range === "month" && <MonthGrid cursor={cursor} byDay={byDay} maxSpend={summary.maxSpend} openEntry={openEntry} />}
      {range === "year" && <YearView cursor={cursor} byDay={byDay} openEntry={openEntry} />}
    </div>
  );
}

/** Spend as a short bar along the bottom of the tile, √-scaled to the period's heaviest day. */
function SpendBar({ expense, maxSpend }: { expense: number; maxSpend: number }) {
  if (!expense || !maxSpend) return null;
  const w = Math.max(0.12, Math.sqrt(Math.min(1, expense / maxSpend)));
  return (
    <span className="mt-1 block h-1 w-full overflow-hidden rounded-full bg-ink/[0.08]" aria-hidden>
      <span className="block h-full origin-left rounded-full bg-expense" style={{ transform: `scaleX(${w.toFixed(3)})` }} />
    </span>
  );
}

/* ----------------------------------------------------------- Month grid */
function MonthGrid({
  cursor,
  byDay,
  maxSpend,
  openEntry,
}: {
  cursor: Date;
  byDay: DayMap;
  maxSpend: number;
  openEntry: (o: { date: string; tab: "money" }) => void;
}) {
  const monthStart = startOfMonth(cursor);
  const monthEnd = endOfMonth(cursor);
  const gridStart = new Date(monthStart);
  gridStart.setDate(monthStart.getDate() - monthStart.getDay());
  const gridEnd = new Date(monthEnd);
  gridEnd.setDate(monthEnd.getDate() + (6 - monthEnd.getDay()));
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });

  return (
    // Below lg the grid takes all height left in .cal-fit and the 4–6 week rows
    // split it evenly; on desktop rows keep their fixed minimum height.
    <div className="flex min-h-0 flex-1 flex-col lg:block">
      <div className="mb-1.5 grid grid-cols-7 gap-1 sm:gap-1.5">
        {WEEKDAYS.map((d) => (
          <div key={d} className="px-1.5 text-xs font-medium text-ink/55 sm:px-2.5">
            {weekday(d)}
          </div>
        ))}
      </div>
      <div
        className="grid min-h-0 flex-1 grid-cols-7 gap-1 sm:gap-1.5"
        style={{ gridTemplateRows: `repeat(${days.length / 7}, minmax(0, 1fr))` }}
      >
        {days.map((day) => {
          const key = toDateKey(day);
          const inMonth = isSameMonth(day, cursor);
          const data = byDay.get(key);
          const today = isToday(day);
          const preset = data?.mood ? moodPreset(data.mood) : null;
          const hasFlow = !!data && (data.income > 0 || data.expense > 0);
          const storm = inMonth && isStorm(data, maxSpend);
          return (
            <button
              key={key}
              onClick={() => openEntry({ date: key, tab: "money" })}
              style={skyStyle(data)}
              aria-label={`${fmt(day, "EEEE, MMM d")}${preset ? `, ${moodName(preset)}` : ""}${data?.expense ? `, −${compactCurrency(data.expense)}` : ""}`}
              className={cn(
                "cal-cell group relative flex flex-col overflow-hidden rounded-lg p-1 text-left transition-[box-shadow,transform] duration-150 hover:ring-2 hover:ring-ink/25 active:scale-[0.98] sm:rounded-xl sm:p-2 lg:min-h-[112px]",
                data?.mood ? "sky-tile" : inMonth ? "bg-card" : "bg-ink/[0.03]",
                !inMonth && "opacity-45",
                storm && "ring-2 ring-inset ring-expense",
              )}
            >
              <div className="flex items-start justify-between gap-0.5">
                <span
                  className={cn(
                    "font-mono text-xs leading-none sm:text-sm",
                    today
                      ? "flex h-5 min-w-5 items-center justify-center rounded-full bg-amber px-1 font-semibold text-[rgb(var(--c-on-accent-2))] sm:h-6 sm:min-w-6"
                      : "font-medium text-ink/80",
                  )}
                >
                  {fmt(day, "d")}
                </span>
                {preset && <MoodIcon mood={preset.value} className="h-3.5 w-3.5 shrink-0 text-ink/80 sm:h-4 sm:w-4" strokeWidth={2} />}
              </div>
              {hasFlow && (
                <div className="mt-auto whitespace-nowrap font-mono text-xs leading-tight text-ink/85 lg:text-sm">
                  {/* Roomy cells: separate out / in lines. */}
                  <div className="cal-flow space-y-0.5">
                    {data.expense > 0 && <div>−{compactCurrency(data.expense)}</div>}
                    {data.income > 0 && <div className="font-semibold text-income">+{compactCurrency(data.income)}</div>}
                  </div>
                  {/* Short cells: one net line. */}
                  <div className={cn("cal-net", data.net >= 0 && "font-semibold text-income")}>
                    {data.net >= 0 ? "+" : ""}
                    {compactCurrency(data.net)}
                  </div>
                  <SpendBar expense={data.expense} maxSpend={maxSpend} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- Week strip */
function WeekView({
  cursor,
  byDay,
  maxSpend,
  openEntry,
}: {
  cursor: Date;
  byDay: DayMap;
  maxSpend: number;
  openEntry: (o: { date: string; tab: "money" }) => void;
}) {
  const start = startOfWeek(cursor);
  const days = eachDayOfInterval({ start, end: endOfWeek(cursor) });
  return (
    // Below lg the single week row stretches to the height left in .cal-fit.
    <div className="grid min-h-0 flex-1 grid-cols-7 gap-1 sm:gap-2 lg:min-h-[260px]">
      {days.map((day) => {
        const key = toDateKey(day);
        const data = byDay.get(key);
        const today = isToday(day);
        const preset = data?.mood ? moodPreset(data.mood) : null;
        const storm = isStorm(data, maxSpend);
        return (
          <button
            key={key}
            onClick={() => openEntry({ date: key, tab: "money" })}
            style={skyStyle(data)}
            className={cn(
              "flex flex-col overflow-hidden rounded-xl p-1.5 text-left transition-[box-shadow,transform] duration-150 hover:ring-2 hover:ring-ink/25 active:scale-[0.98] sm:rounded-2xl sm:p-3",
              data?.mood ? "sky-tile" : "bg-card",
              storm && "ring-2 ring-inset ring-expense",
            )}
          >
            <span className="text-xs text-ink/60">{weekday(WEEKDAYS[day.getDay()])}</span>
            <span
              className={cn(
                "mt-0.5 font-mono text-lg font-semibold leading-tight sm:text-2xl",
                today && "flex h-8 w-8 items-center justify-center rounded-full bg-amber text-base text-[rgb(var(--c-on-accent-2))] sm:h-9 sm:w-9",
              )}
            >
              {fmt(day, "d")}
            </span>
            {preset && <MoodIcon mood={preset.value} className="mt-2 h-5 w-5 text-ink/80 sm:h-6 sm:w-6" strokeWidth={1.75} />}
            <div className="mt-auto space-y-1 whitespace-nowrap font-mono text-xs text-ink/85 sm:text-sm">
              {data?.expense ? <div>−{compactCurrency(data.expense)}</div> : null}
              {data?.income ? <div className="font-semibold text-income">+{compactCurrency(data.income)}</div> : null}
              {preset && <div className="hidden font-sans text-ink/65 sm:block">{moodName(preset)}</div>}
              {data?.expense ? <SpendBar expense={data.expense} maxSpend={maxSpend} /> : null}
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------- Year (12 mini months) */
function YearView({
  cursor,
  byDay,
  openEntry,
}: {
  cursor: Date;
  byDay: DayMap;
  openEntry: (o: { date: string; tab: "money" }) => void;
}) {
  const year = cursor.getFullYear();
  const months = Array.from({ length: 12 }, (_, i) => new Date(year, i, 1));

  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
      {months.map((mDate) => {
        const ms = startOfMonth(mDate);
        const me = endOfMonth(mDate);
        const gs = new Date(ms);
        gs.setDate(ms.getDate() - ms.getDay());
        const ge = new Date(me);
        ge.setDate(me.getDate() + (6 - me.getDay()));
        const days = eachDayOfInterval({ start: gs, end: ge });

        // local maxFlow per month so each tile reads independently
        let maxFlow = 0;
        for (const d of days) {
          const c = byDay.get(toDateKey(d));
          if (c) maxFlow = Math.max(maxFlow, c.income + c.expense);
        }

        return (
          <div key={mDate.getMonth()} className="card p-2.5 sm:p-3.5">
            <div className="mb-2 flex items-baseline justify-between px-0.5">
              <h3 className="font-display text-lg font-semibold text-ink">{fmt(mDate, "MMM")}</h3>
              <span className="font-mono text-xs text-ink/50">{fmt(mDate, "yyyy")}</span>
            </div>
            <div className="grid grid-cols-7 gap-0.5">
              {WEEKDAYS.map((d) => (
                <div key={d} className="text-center text-[10px] text-ink/45">
                  {weekday(d).slice(0, 1)}
                </div>
              ))}
              {days.map((day) => {
                const key = toDateKey(day);
                const data = byDay.get(key);
                const inMonth = isSameMonth(day, mDate);
                const today = isToday(day);
                return (
                  <button
                    key={key}
                    onClick={() => openEntry({ date: key, tab: "money" })}
                    style={yearCellStyle(data, maxFlow)}
                    title={
                      data
                        ? tr("{date} · spent {spent} · earned {earned}", {
                            date: fmt(day, "MMM d"),
                            spent: compactCurrency(data.expense),
                            earned: compactCurrency(data.income),
                          }) + (data.mood ? ` · ${tr("mood {value}/5", { value: data.mood })}` : "")
                        : fmt(day, "MMM d")
                    }
                    className={cn(
                      "flex aspect-square items-center justify-center rounded-[4px] font-mono text-[10px] transition-shadow hover:ring-1 hover:ring-ink/50",
                      !inMonth && "opacity-25",
                      today && "ring-2 ring-inset ring-amber hover:ring-2 hover:ring-amber",
                      !data && "bg-ink/[0.04]",
                    )}
                  >
                    <span className={data ? "font-medium text-ink" : "text-ink/50"}>{fmt(day, "d")}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
