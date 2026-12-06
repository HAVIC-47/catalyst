"use client";

import { PageMark } from "@/components/layout/page-mark";
import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import { eachDayOfInterval, subDays } from "date-fns";
import { ArrowUpRight, ArrowDownLeft, Smile, SlidersHorizontal, LayoutGrid } from "lucide-react";
import { moodPreset, moodName } from "@/types";
import { MoodIcon } from "@/components/ui/mood-icon";
import { useAppData } from "@/hooks/use-app-data";
import { OverlapChart } from "@/components/charts/overlap-chart";
import { RangeControls } from "@/components/charts/range-controls";
import { CategoryDonut } from "@/components/charts/category-donut";
import { MoodDonut } from "@/components/charts/mood-donut";
import { SavingsDonut } from "@/components/charts/savings-donut";
import { CategoryBars } from "@/components/charts/category-bars";
import { MoodTagBars } from "@/components/charts/mood-tag-bars";
import { AiInsights } from "@/components/ai/ai-insights";
import { NetWorthCard } from "@/components/dashboard/net-worth";
import { HabitsStrip } from "@/components/dashboard/habits-strip";
import { cn, compactCurrency, fmt, formatCurrency, toDateKey } from "@/lib/utils";
import { dayFlows, walletBalances } from "@/lib/money";
import { rangeWindow, type Range } from "@/lib/range";
import type { DashboardSectionId } from "@/lib/dashboard-sections";
import { tr, digits } from "@/lib/i18n";

export default function DashboardPage() {
  const { transactions, moods, categories, debts, debtPayments, openEntry, loading, dashboardHidden, dashboardOrder } = useAppData();
  const now = new Date();
  const todayKey = toDateKey(now);

  // One period selector drives every chart on the dashboard (set in the top trend chart).
  const [range, setRange] = useState<Range>("month");
  const [offset, setOffset] = useState(0);

  // Daily money from the same source as the calendar: incomes, expenses and dhar.
  const flows = useMemo(() => dayFlows(transactions, debts, debtPayments), [transactions, debts, debtPayments]);
  const monthPrefix = todayKey.slice(0, 7);
  let spent = 0;
  let earned = 0;
  for (const [k, f] of flows) {
    if (!k.startsWith(monthPrefix)) continue;
    spent += f.expense;
    earned += f.income;
  }
  const saved = earned - spent;
  const savedRate = earned > 0 ? Math.round((saved / earned) * 100) : 0;

  const avgMood = useMemo(() => {
    const month = moods.filter((m) => m.loggedOn.startsWith(monthPrefix));
    if (!month.length) return 0;
    return Math.round((month.reduce((s, m) => s + m.mood, 0) / month.length) * 10) / 10;
  }, [moods, monthPrefix]);

  // The last seven days, ending today: each day's sky and what it cost.
  const week = useMemo(() => {
    const moodsByDay = new Map<string, number[]>();
    for (const m of moods) (moodsByDay.get(m.loggedOn) ?? moodsByDay.set(m.loggedOn, []).get(m.loggedOn)!).push(m.mood);
    return eachDayOfInterval({ start: subDays(now, 6), end: now }).map((d) => {
      const key = toDateKey(d);
      const ms = moodsByDay.get(key) ?? [];
      const f = flows.get(key);
      return {
        date: d,
        key,
        spend: f?.expense ?? 0,
        income: f?.income ?? 0,
        mood: ms.length ? Math.round(ms.reduce((a, b) => a + b, 0) / ms.length) : 0,
      };
    });
  }, [moods, flows, todayKey]);
  const today = week.find((d) => d.key === todayKey);
  const weekMax = Math.max(0, ...week.map((d) => d.spend));

  // Sections hidden in Settings are simply not rendered. Nothing renders until the
  // preference is read, so hidden sections never flash in.
  const show = (id: DashboardSectionId) => dashboardHidden !== null && !dashboardHidden.includes(id);

  const charts: { id: DashboardSectionId; title: string; accent: string; body: React.ReactNode }[] = [
    {
      id: "spent",
      title: tr("Spent"),
      accent: tr("by category"),
      body: <CategoryDonut transactions={transactions} categories={categories} kind="expense" range={range} offset={offset} />,
    },
    {
      id: "earned",
      title: tr("Earned"),
      accent: tr("by category"),
      body: <CategoryDonut transactions={transactions} categories={categories} kind="income" range={range} offset={offset} />,
    },
    {
      id: "mood",
      title: tr("Mood"),
      accent: tr("distribution"),
      body: <MoodDonut moods={moods} range={range} offset={offset} />,
    },
    {
      id: "savings",
      title: tr("Savings"),
      accent: tr("added vs broken"),
      body: <SavingsDonut transactions={transactions} range={range} offset={offset} />,
    },
    {
      id: "moodTags",
      title: tr("Mood was about"),
      accent: tr("frequency"),
      body: <MoodTagBars moods={moods} range={range} offset={offset} />,
    },
    {
      id: "categories",
      title: tr("Category"),
      accent: tr("frequency"),
      body: <CategoryBars transactions={transactions} categories={categories} range={range} offset={offset} />,
    },
  ];
  const nothingShown = dashboardHidden !== null && dashboardOrder.every((id) => !show(id));
  // The recap opens on last month during the first week of a month.
  const recapOffset = now.getDate() <= 7 ? -1 : 0;

  const avg = avgMood ? moodPreset(Math.round(avgMood)) : null;
  const todayMood = today?.mood ? moodPreset(today.mood) : null;
  // The balance panel: the deep-indigo field with this month's net, what came in and
  // went out, and today's sky; under it, the week as sky tiles.
  const kpis = (
    <>
      <section className="slate mb-3 grid gap-4 rounded-3xl p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-end lg:gap-8">
        <div className="min-w-0">
          <div className="text-sm text-[rgb(var(--c-on-slate)/0.72)]">{tr("{month} so far", { month: fmt(now, "MMMM") })}</div>
          <div className="mt-1 whitespace-nowrap font-mono text-[2.5rem] font-semibold leading-none tracking-tight [font-stretch:92%] sm:text-[3.25rem]">
            {formatCurrency(saved, { sign: true })}
          </div>
          <div className="mt-2 text-sm text-[rgb(var(--c-on-slate)/0.72)]">
            {earned > 0 ? tr("{rate}% of what came in stayed", { rate: digits(String(savedRate)) }) : tr("Nothing has come in yet this month")}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.5fr)] sm:gap-3">
          <div className="rounded-2xl bg-white/[0.07] px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-[rgb(var(--c-on-slate)/0.78)]">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[rgb(var(--mood-5))] text-[rgb(var(--c-on-sky))]">
                <ArrowDownLeft className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
              </span>
              {tr("Money in")}
            </div>
            <div className="mt-1 whitespace-nowrap font-mono text-xl font-semibold">{formatCurrency(earned)}</div>
          </div>
          <div className="rounded-2xl bg-white/[0.07] px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-[rgb(var(--c-on-slate)/0.78)]">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-expense text-white dark:text-[rgb(var(--c-on-sky))]">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
              </span>
              {tr("Money out")}
            </div>
            <div className="mt-1 whitespace-nowrap font-mono text-xl font-semibold">{formatCurrency(spent)}</div>
          </div>
          {/* Today's sky: the chip takes today's mood colour, lifted toward white. */}
          {todayMood ? (
            <div
              className="col-span-2 flex items-center gap-3 rounded-2xl px-4 py-3 text-[rgb(var(--c-on-sky))] sm:col-span-1"
              style={{ backgroundColor: `color-mix(in oklab, rgb(${todayMood.rgb}) 58%, white)` }}
            >
              <MoodIcon mood={todayMood.value} muted className="h-7 w-7 shrink-0" strokeWidth={2} />
              <div className="min-w-0">
                <div className="text-base font-semibold leading-tight">{tr("Today feels {mood}", { mood: moodName(todayMood).toLowerCase() })}</div>
                <div className="text-sm opacity-80">{tr("Spent {amount} so far", { amount: formatCurrency(today?.spend ?? 0) })}</div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => openEntry({ tab: "mood", date: todayKey })}
              className="col-span-2 flex items-center gap-3 rounded-2xl bg-white/[0.07] px-4 py-3 text-left transition-colors hover:bg-white/[0.12] sm:col-span-1"
            >
              <Smile className="h-7 w-7 shrink-0 text-[rgb(var(--c-on-slate)/0.8)]" aria-hidden />
              <div className="min-w-0">
                <div className="text-base font-semibold leading-tight">{tr("How is today?")}</div>
                <div className="text-sm text-[rgb(var(--c-on-slate)/0.72)]">{tr("Log a mood to colour the day")}</div>
              </div>
            </button>
          )}
        </div>
      </section>

      <section className="mb-4 lg:mb-6" aria-label={tr("Last 7 days")}>
        <div className="mb-2 flex items-baseline justify-between gap-3 px-1">
          <h2 className="font-display text-lg font-semibold text-ink">{tr("Last 7 days")}</h2>
          <span className="text-sm text-ink/60">
            {avg ? tr("This month feels {mood} on average", { mood: moodName(avg).toLowerCase() }) : null}
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {week.map((d) => {
            const p = d.mood ? moodPreset(d.mood) : null;
            const storm = !!p && d.mood <= 2 && weekMax > 0 && d.spend >= weekMax * 0.45;
            return (
              <button
                key={d.key}
                onClick={() => openEntry({ date: d.key, tab: "money" })}
                style={p ? ({ "--tile-mood": p.rgb } as React.CSSProperties) : undefined}
                className={cn(
                  "flex min-h-[5.5rem] min-w-0 flex-col justify-between rounded-xl p-1.5 text-left transition-[box-shadow,transform] duration-150 hover:ring-2 hover:ring-ink/25 active:scale-[0.97] sm:min-h-24 sm:rounded-2xl sm:p-3",
                  p ? "sky-tile" : "bg-card shadow-card",
                  storm && "ring-2 ring-inset ring-expense",
                )}
                aria-label={`${fmt(d.date, "EEEE, MMM d")}${p ? `, ${moodName(p)}` : ""}${d.spend ? `, −${compactCurrency(d.spend)}` : ""}`}
              >
                <div>
                  <div className="text-xs text-ink/60">{fmt(d.date, "EEE")}</div>
                  <div
                    className={cn(
                      "font-mono text-base font-semibold leading-tight sm:text-lg",
                      d.key === todayKey && "mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-amber text-sm text-[rgb(var(--c-on-accent-2))]",
                    )}
                  >
                    {fmt(d.date, "d")}
                  </div>
                </div>
                {p ? <MoodIcon mood={p.value} className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} /> : <span className="h-4 sm:h-5" aria-hidden />}
                <div className="whitespace-nowrap font-mono text-xs text-ink/85 [font-stretch:80%] sm:text-sm sm:[font-stretch:100%]">
                  {d.spend ? `−${compactCurrency(d.spend)}` : d.income ? <span className="font-semibold text-income">+{compactCurrency(d.income)}</span> : "–"}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const section = (id: DashboardSectionId): React.ReactNode => {
    switch (id) {
      case "kpis":
        return kpis;
      case "trend":
        // Owns the one period selector every chart follows.
        return (
          <div className="card mb-4 p-3 sm:p-6 lg:mb-6">
            <OverlapChart transactions={transactions} moods={moods} range={range} offset={offset} setRange={setRange} setOffset={setOffset} />
          </div>
        );
      case "wallets":
        return <WalletStrip />;
      case "netWorth":
        return <NetWorthCard className="mb-4 lg:mb-6" />;
      case "habits":
        return <HabitsStrip className="mb-4 lg:mb-6" />;
      case "recap":
        // The month (or year) in one AI read, with what to do differently next time.
        return <AiInsights topics={["recap"]} periods={["month", "year"]} defaultPeriod="month" defaultOffset={recapOffset} className="mb-4 lg:mb-6" />;
      case "insights":
        // AI read of mood, money and savings — its own period selector (week / month / year).
        return <AiInsights topics={["mood", "ledger", "savings"]} className="mb-4 lg:mb-6" />;
      default:
        return null;
    }
  };

  // The sections in the user's order (Settings → Dashboard). Charts that follow one
  // another share a grid, two per row on desktop; when the trend is hidden, the
  // period selector comes right before the first chart.
  const blocks: React.ReactNode[] = [];
  let run: typeof charts = [];
  let periodShown = show("trend");
  const flush = () => {
    if (!run.length) return;
    if (!periodShown) {
      periodShown = true;
      blocks.push(
        <div key="period" className="card mb-4 p-3 sm:p-4 lg:mb-6">
          <div className="label mb-2">{tr("Period · {x}", { x: rangeWindow(range, offset).label })}</div>
          <RangeControls range={range} setRange={setRange} offset={offset} setOffset={setOffset} />
        </div>,
      );
    }
    blocks.push(
      <div key={`charts-${run[0].id}`} className="mb-4 grid gap-4 lg:mb-6 lg:grid-cols-2 lg:gap-6">
        {run.map((c) => (
          <ChartCard key={c.id} title={c.title} accent={c.accent} tone={CHART_TONE[c.id]}>
            {c.body}
          </ChartCard>
        ))}
      </div>,
    );
    run = [];
  };
  for (const id of dashboardOrder) {
    if (!show(id)) continue;
    const chart = charts.find((c) => c.id === id);
    if (chart) {
      run.push(chart);
      continue;
    }
    flush();
    blocks.push(<Fragment key={id}>{section(id)}</Fragment>);
  }
  flush();

  return (
    <div className="mx-auto max-w-[90rem] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pt-7">
      <div className="mb-4 flex items-center justify-between gap-3 lg:mb-6">
        <h1 className="flex items-center gap-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"><PageMark icon={LayoutGrid} />{tr("Dashboard")}</h1>
        <Link
          href="/app/settings/dashboard"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-card px-3.5 text-sm font-medium text-ink/80 shadow-card transition-colors hover:text-ink"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden />
          {tr("Customize")}
        </Link>
      </div>

      {blocks}

      {nothingShown && (
        <div className="card px-6 py-12 text-center text-sm text-ink/40">
          {tr("Every dashboard section is hidden.")}{" "}
          <Link href="/app/settings/dashboard" className="text-amber hover:underline">
            {tr("Choose what to show")}
          </Link>{" "}
          {tr("— your data is all still there.")}
        </div>
      )}

      {loading && <p className="mt-4 text-center text-sm text-ink/55">{tr("Loading…")}</p>}
    </div>
  );
}

/** What's in each wallet right now. */
function WalletStrip() {
  const { wallets, transactions, transfers, debts, debtPayments, walletsReady } = useAppData();
  const live = wallets.filter((w) => !w.archived);
  const balances = useMemo(
    () => walletBalances(wallets, transactions, transfers, debts, debtPayments),
    [wallets, transactions, transfers, debts, debtPayments],
  );
  if (!walletsReady || live.length === 0) return null;
  return (
    <Link
      href="/app/wallets"
      aria-label={tr("Wallet balances")}
      className="mb-4 flex gap-2 overflow-x-auto pb-1 sm:gap-3 lg:mb-6"
    >
      {live.map((w) => {
        const b = balances.get(w.id) ?? 0;
        return (
          <div key={w.id} className="card min-w-[140px] flex-1 px-4 py-3 transition-transform duration-150 hover:-translate-y-0.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: w.color }} aria-hidden />
              <span className="truncate text-sm text-ink/65">{tr(w.name)}</span>
            </div>
            <div className={cn("mt-1 whitespace-nowrap font-mono text-base font-semibold tabular", b < 0 ? "text-expense" : "text-ink")}>
              {formatCurrency(b)}
            </div>
          </div>
        );
      })}
    </Link>
  );
}

/** Each chart's chip colour: the data colour it draws, or its own hue where it draws many. */
const CHART_TONE: Record<string, string> = {
  spent: "rgb(var(--c-expense))",
  earned: "rgb(var(--c-income))",
  mood: "rgb(var(--c-violet))",
  savings: "rgb(var(--c-saving))",
  moodTags: "rgb(var(--mood-3-ink))",
  categories: "rgb(var(--c-accent))",
};

function ChartCard({
  title,
  accent,
  tone,
  children,
}: {
  title: string;
  accent: string;
  tone?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card p-4 sm:p-6">
      <h2 className="mb-3 flex items-center gap-2.5 font-display text-lg font-semibold text-ink sm:mb-4 sm:text-xl">
        {tone && <span className="h-5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: tone }} aria-hidden />}
        <span>
          {title} <span className="font-normal text-ink/55">{accent}</span>
        </span>
      </h2>
      {children}
    </div>
  );
}
