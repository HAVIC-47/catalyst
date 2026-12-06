"use client";

// Mood ↔ money overlap chart with Day / Week / Month / Year ranges and
// prev/next navigation. Net cash flow (bars) vs mood index (line), dual Y-axes,
// over each bucket's sky: a full-height column in its mood's colour.
import { useMemo } from "react";
import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  eachDayOfInterval,
  eachMonthOfInterval,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  parseISO,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from "date-fns";
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceArea,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { moodPreset, type MoodLog, type Transaction } from "@/types";
import { pearson, correlationLabel } from "@/lib/math";
import { compactCurrency, formatCurrency, toDateKey, fmt } from "@/lib/utils";
import type { Range } from "@/lib/range";
import { RangeControls } from "@/components/charts/range-controls";
import { tr, digits } from "@/lib/i18n";

interface Point {
  key: string; // bucket key
  spend: number; // money out (expenses)
  income: number; // money in
  label: string; // x-axis label
  net: number; // signed (income - expense - break-saving expense)
  saving: number; // positive saving contribution
  mood: number | null;
}

// Single source of truth for the period — the dashboard owns range/offset and
// every chart (this one + all the donuts/bars) reads the same value.
export function OverlapChart({
  transactions,
  moods,
  range,
  offset,
  setRange,
  setOffset,
}: {
  transactions: Transaction[];
  moods: MoodLog[];
  range: Range;
  offset: number;
  setRange: (r: Range) => void;
  setOffset: (o: number | ((p: number) => number)) => void;
}) {
  const { points, periodLabel } = useMemo(
    () => buildPoints(transactions, moods, range, offset),
    [transactions, moods, range, offset],
  );

  const correlation = useMemo(() => {
    const paired = points.filter((p) => p.mood !== null);
    return pearson(
      paired.map((p) => p.mood as number),
      paired.map((p) => p.net),
    );
  }, [points]);

  const byMonth = range === "year";
  const incomeDays = points.filter((p) => p.income > 0).length;
  // Index of the first bucket still in the future (current period only), or -1.
  const notYet = useMemo(() => {
    if (offset !== 0 || range === "30d") return -1;
    const now = new Date();
    const cur = range === "day" ? `h${now.getHours()}` : range === "year" ? format(now, "yyyy-MM") : toDateKey(now);
    const i = points.findIndex((p) => (range === "day" ? Number(p.key.slice(1)) > now.getHours() : p.key > cur));
    return i;
  }, [points, range, offset]);

  return (
    <div>
      {/* Fixed three-line header (nothing wraps), so the phone layout can budget its height. */}
      <div className="mb-3 sm:mb-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
            {tr("Mood")} <span className="text-ink/45">×</span> {tr("money")}
          </h2>
          <div className="shrink-0 rounded-lg bg-ink/[0.05] px-2 py-0.5 font-mono text-sm text-ink/70">r = {digits(correlation.toFixed(2))}</div>
        </div>
        <div className="mt-0.5 truncate text-sm text-ink/60">
          {periodLabel}: {correlationLabel(correlation)}
        </div>
      </div>

      <div className="mb-3 sm:mb-4">
        <RangeControls range={range} setRange={setRange} offset={offset} setOffset={setOffset} />
      </div>

      {/* .trend-plot: shrinks on phones so the card fits the first screen. */}
      <div className="trend-plot w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={points} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="rgb(var(--c-ink) / 0.08)" vertical={false} />
            {/* The sky behind each bucket: a full-band area in its mood's colour. */}
            {points.map((p) =>
              p.mood === null ? null : (
                <ReferenceArea
                  key={`sky-${p.key}`}
                  xAxisId={0}
                  yAxisId="mood"
                  x1={p.label}
                  x2={p.label}
                  y1={0}
                  y2={5}
                  fill={`rgb(${moodPreset(Math.round(p.mood)).rgb})`}
                  fillOpacity={0.3}
                  stroke="none"
                  ifOverflow="hidden"
                  className="sky-band"
                />
              ),
            )}
            <XAxis
              xAxisId={0}
              dataKey="label"
              tick={{ fill: "rgb(var(--c-ink) / 0.55)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              minTickGap={byMonth ? 8 : 20}
              interval="preserveStartEnd"
            />
            <YAxis
              yAxisId="money"
              domain={[0, "auto"]}
              tick={{ fill: "rgb(var(--c-ink) / 0.55)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => compactCurrency(v)}
              width={48}
            />
            <YAxis
              yAxisId="mood"
              orientation="right"
              domain={[0, 5]}
              ticks={[1, 2, 3, 4, 5]}
              tickFormatter={(v) => digits(String(v))}
              tick={{ fill: "rgb(var(--c-violet-text))", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              width={22}
            />
            {/* The rest of the current period: not lived yet. */}
            {notYet >= 0 && (
              <ReferenceArea
                xAxisId={0}
                yAxisId="mood"
                x1={points[notYet].label}
                x2={points[points.length - 1].label}
                y1={0}
                y2={5}
                fill="rgb(var(--c-ink))"
                fillOpacity={0.035}
                stroke="none"
                label={{ value: tr("Not yet"), position: "insideTop", fill: "rgb(var(--c-ink) / 0.5)", fontSize: 12 }}
              />
            )}
            <Tooltip content={<OverlapTooltip />} cursor={{ fill: "rgb(var(--c-ink) / 0.06)" }} />
            <Bar xAxisId={0} yAxisId="money" dataKey="spend" name="Spent" fill="rgb(var(--c-expense))" fillOpacity={0.72} radius={[4, 4, 0, 0]} maxBarSize={byMonth ? 26 : 16} />
            <Line
              xAxisId={0}
              yAxisId="mood"
              type="monotone"
              dataKey="mood"
              name="Mood"
              stroke="rgb(var(--c-violet))"
              strokeWidth={2.25}
              dot={range === "day" || range === "week" ? { r: 3, fill: "rgb(var(--c-violet))" } : false}
              connectNulls
              activeDot={{ r: 4, fill: "rgb(var(--c-violet))" }}
            />
            {/* Money in and savings as marked dots along the top, on their own so a
                salary never flattens the day-to-day spend. */}
            {points.map((p) =>
              p.income > 0 ? (
                <ReferenceDot
                  key={`in-${p.key}`}
                  xAxisId={0}
                  yAxisId="mood"
                  x={p.label}
                  y={4.95}
                  r={5}
                  fill="rgb(var(--c-income))"
                  stroke="rgb(var(--c-card))"
                  strokeWidth={2}
                  label={incomeDays <= 6 ? { value: `+${compactCurrency(p.income)}`, position: "right", fill: "rgb(var(--c-income))", fontSize: 12, fontWeight: 600 } : undefined}
                />
              ) : null,
            )}
            {points.map((p) =>
              p.saving > 0 ? (
                <ReferenceDot
                  key={`sv-${p.key}`}
                  xAxisId={0}
                  yAxisId="mood"
                  x={p.label}
                  y={4.55}
                  r={5}
                  fill="rgb(var(--c-saving))"
                  stroke="rgb(var(--c-card))"
                  strokeWidth={2}
                />
              ) : null,
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink/65">
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-violet" aria-hidden />{tr("Mood")}</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-expense" aria-hidden />{tr("Money out")}</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-income" aria-hidden />{tr("Money in")}</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-saving" aria-hidden />{tr("Saved")}</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[rgb(var(--mood-4)/0.35)]" aria-hidden />{tr("The day's sky is its mood")}</span>
      </div>
    </div>
  );
}

const avg = (xs: number[]) =>
  xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null;

function buildPoints(
  transactions: Transaction[],
  moods: MoodLog[],
  range: Range,
  offset: number,
): { points: Point[]; periodLabel: string } {
  const now = new Date();

  const moneyDelta = (t: Transaction) =>
    t.kind === "income" ? t.amount : t.kind === "expense" ? -t.amount : 0;

  // ---- Day view: intraday hourly buckets (uses occurred_at / logged_at times) ----
  if (range === "day") {
    const day = addDays(now, offset);
    const dayKey = toDateKey(day);
    const netByHour = new Array(24).fill(0);
    const savingByHour = new Array(24).fill(0);
    const spendByHour = new Array(24).fill(0);
    const incomeByHour = new Array(24).fill(0);
    const moodsByHour: number[][] = Array.from({ length: 24 }, () => []);
    for (const t of transactions) {
      if (t.occurredOn !== dayKey) continue;
      const h = new Date(t.occurredAt).getHours();
      if (t.kind === "saving") savingByHour[h] += t.amount;
      else netByHour[h] += moneyDelta(t);
      if (t.kind === "expense") spendByHour[h] += t.amount;
      if (t.kind === "income") incomeByHour[h] += t.amount;
    }
    for (const m of moods) {
      if (m.loggedOn !== dayKey) continue;
      moodsByHour[new Date(m.loggedAt).getHours()].push(m.mood);
    }
    const points = Array.from({ length: 24 }, (_, h) => {
      const d = new Date(day);
      d.setHours(h, 0, 0, 0);
      return {
        spend: spendByHour[h],
        income: incomeByHour[h],
        key: `h${h}`,
        label: fmt(d, "ha"),
        net: Math.round(netByHour[h] * 100) / 100,
        saving: Math.round(savingByHour[h] * 100) / 100,
        mood: avg(moodsByHour[h]),
      };
    });
    return { points, periodLabel: fmt(day, "EEE, MMM d, yyyy") };
  }

  // Aggregate per day-key (moods averaged, savings separate from net).
  const netByDay = new Map<string, number>();
  const savingByDay = new Map<string, number>();
  const spendByDay = new Map<string, number>();
  const incomeByDay = new Map<string, number>();
  for (const t of transactions) {
    if (t.kind === "expense") spendByDay.set(t.occurredOn, (spendByDay.get(t.occurredOn) ?? 0) + t.amount);
    if (t.kind === "income") incomeByDay.set(t.occurredOn, (incomeByDay.get(t.occurredOn) ?? 0) + t.amount);
    if (t.kind === "saving") {
      savingByDay.set(t.occurredOn, (savingByDay.get(t.occurredOn) ?? 0) + t.amount);
    } else {
      netByDay.set(t.occurredOn, (netByDay.get(t.occurredOn) ?? 0) + moneyDelta(t));
    }
  }
  const moodsByDay = new Map<string, number[]>();
  for (const m of moods) (moodsByDay.get(m.loggedOn) ?? moodsByDay.set(m.loggedOn, []).get(m.loggedOn)!).push(m.mood);

  if (range === "year") {
    const anchor = addYears(now, offset);
    const months = eachMonthOfInterval({ start: startOfYear(anchor), end: endOfYear(anchor) });
    const points = months.map((mDate) => {
      const ym = format(mDate, "yyyy-MM");
      let net = 0;
      let savings = 0;
      let spend = 0;
      let income = 0;
      for (const [k, v] of spendByDay) if (k.startsWith(ym)) spend += v;
      for (const [k, v] of incomeByDay) if (k.startsWith(ym)) income += v;
      const moodVals: number[] = [];
      for (const [k, v] of netByDay) if (k.startsWith(ym)) net += v;
      for (const [k, v] of savingByDay) if (k.startsWith(ym)) savings += v;
      for (const [k, arr] of moodsByDay) if (k.startsWith(ym)) moodVals.push(...arr);
      return {
        spend,
        income,
        key: ym,
        label: fmt(mDate, "MMM"),
        net: Math.round(net * 100) / 100,
        saving: Math.round(savings * 100) / 100,
        mood: avg(moodVals),
      };
    });
    return { points, periodLabel: fmt(anchor, "yyyy") };
  }

  // week / month / last 30 days -> daily buckets
  let start: Date;
  let end: Date;
  let periodLabel: string;
  if (range === "week") {
    const anchor = addWeeks(now, offset);
    start = startOfWeek(anchor);
    end = endOfWeek(anchor);
    periodLabel = `${fmt(start, "MMM d")} – ${fmt(end, "MMM d")}`;
  } else if (range === "30d") {
    end = addDays(now, offset * 30);
    start = addDays(end, -29);
    periodLabel = `${fmt(start, "MMM d")} – ${fmt(end, "MMM d, yyyy")}`;
  } else {
    const anchor = addMonths(now, offset);
    start = startOfMonth(anchor);
    end = endOfMonth(anchor);
    periodLabel = fmt(anchor, "MMMM yyyy");
  }

  const points = eachDayOfInterval({ start, end }).map((d) => {
    const k = toDateKey(d);
    return {
      spend: spendByDay.get(k) ?? 0,
      income: incomeByDay.get(k) ?? 0,
      key: k,
      label: fmt(d, range === "week" ? "EEE" : "MMM d"),
      net: Math.round((netByDay.get(k) ?? 0) * 100) / 100,
      saving: Math.round((savingByDay.get(k) ?? 0) * 100) / 100,
      mood: avg(moodsByDay.get(k) ?? []),
    };
  });
  return { points, periodLabel };
}

function OverlapTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload as Point;
  return (
    <div className="card px-3 py-2 text-xs">
      <div className="mb-1 font-mono text-ink/50">{p.label}</div>
      {p.spend > 0 && <div className="text-expense">{tr("Spent {amount}", { amount: formatCurrency(p.spend) })}</div>}
      {p.income > 0 && <div className="text-income">{tr("In {amount}", { amount: formatCurrency(p.income) })}</div>}
      {p.saving > 0 && (
        <div style={{ color: "rgb(var(--c-saving))" }}>{tr("Saving +{amount}", { amount: formatCurrency(p.saving) })}</div>
      )}
      <div className="text-neon-purple">
        {tr("Mood")}{" "}{p.mood ?? "—"}
        {p.mood ? " / 5" : ""}
      </div>
    </div>
  );
}
