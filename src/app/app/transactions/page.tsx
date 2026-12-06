"use client";

import { PageMark } from "@/components/layout/page-mark";
import { useCallback, useMemo, useState } from "react";
import { format, parseISO } from "date-fns";
import { ArrowUpRight, ArrowDownLeft, Pencil, Trash2, MapPin, Search, SlidersHorizontal, X, Plus, Receipt } from "lucide-react";
import { useAppData } from "@/hooks/use-app-data";
import { useDebounce } from "@/hooks/use-debounce";
import type { Kind, Transaction } from "@/types";
import { cn, currencySymbol, formatCurrency, fmt } from "@/lib/utils";
import { CategoryIcon } from "@/components/ui/category-icon";
import { currency } from "@/lib/currency";
import { defaultWallet, dharMoves, needsPrice, type DharMove } from "@/lib/money";
import { DharLine, dharLabel, dharTotals } from "@/components/dhar/dhar-line";
import { DharEditor, useDharDelete } from "@/components/dhar/dhar-editor";
import { inRange, rangeWindow, type Range } from "@/lib/range";
import { AiInsights } from "@/components/ai/ai-insights";
import { TransactionEditor } from "@/components/entry/transaction-editor";
import { tr } from "@/lib/i18n";

type KindFilter = "all" | Kind;
type PeriodFilter = "all" | Range | "custom";

const KIND_OPTIONS: { value: KindFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "expense", label: "Expense" },
  { value: "income", label: "Income" },
  { value: "saving", label: "Saving" },
];

const PERIOD_OPTIONS: { value: PeriodFilter; label: string }[] = [
  { value: "all", label: "All time" },
  { value: "day", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "30d", label: "Last 30 days" },
  { value: "year", label: "This year" },
  { value: "custom", label: "Custom" },
];

const amountOrNull = (s: string) => {
  const n = Number(s);
  return s.trim() === "" || !Number.isFinite(n) ? null : n;
};

export default function TransactionsPage() {
  const { transactions, categories, wallets, walletsReady, removeMoney, openEntry, openPrices, loading, debts, debtPayments } = useAppData();
  // Each entry's wallet (no wallet = the default one); shown once there's a choice of wallets.
  const walletOf = useMemo(() => {
    const byId = new Map(wallets.map((w) => [w.id, w]));
    const fallback = defaultWallet(wallets);
    return (t: Transaction) => (t.walletId ? byId.get(t.walletId) : undefined) ?? fallback;
  }, [wallets]);
  const showWallets = walletsReady && wallets.filter((w) => !w.archived).length > 1;
  const colorOf = useMemo(
    () => new Map(categories.map((c) => [c.name, c.color])),
    [categories],
  );
  const iconOf = useMemo(() => new Map(categories.map((c) => [c.name, c.icon ?? null])), [categories]);

  // The transaction open in the editor (its pen button).
  const [editing, setEditing] = useState<Transaction | null>(null);
  const closeEditor = useCallback(() => setEditing(null), []);
  // The dhar line open in its editor; deleting asks first.
  const [editingDhar, setEditingDhar] = useState<DharMove | null>(null);
  const closeDharEditor = useCallback(() => setEditingDhar(null), []);
  const deleteDhar = useDharDelete();

  // search + filters
  const [query, setQuery] = useState("");
  const q = useDebounce(query, 150);
  const [showFilters, setShowFilters] = useState(false);
  const [kind, setKind] = useState<KindFilter>("all");
  const [period, setPeriod] = useState<PeriodFilter>("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [category, setCategory] = useState("");
  const [minAmt, setMinAmt] = useState("");
  const [maxAmt, setMaxAmt] = useState("");
  const [walletFilter, setWalletFilter] = useState("");

  const activeFilters =
    (kind !== "all" ? 1 : 0) +
    (period !== "all" ? 1 : 0) +
    (category ? 1 : 0) +
    (walletFilter ? 1 : 0) +
    (minAmt.trim() || maxAmt.trim() ? 1 : 0);
  const filtering = activeFilters > 0 || q.trim() !== "";

  const resetFilters = () => {
    setKind("all");
    setPeriod("all");
    setFrom("");
    setTo("");
    setCategory("");
    setMinAmt("");
    setMaxAmt("");
    setWalletFilter("");
  };
  const clearAll = () => {
    resetFilters();
    setQuery("");
  };

  // Searchable text per transaction: note, category, place, kind, amount (raw and
  // grouped, e.g. "13000" and "13,000") and the spelled-out date ("monday october 12").
  const haystacks = useMemo(() => {
    const grouped = new Intl.NumberFormat(currency().locale);
    return new Map(
      transactions.map((t) => [
        t.id,
        [
          t.note,
          t.categoryName,
          t.place,
          showWallets ? (walletOf(t)?.name ?? "") : "",
          t.kind,
          String(t.amount),
          grouped.format(t.amount),
          format(parseISO(t.occurredOn), "EEEE MMMM d yyyy"),
          // the date and category as shown (Bangla month names, category names)
          fmt(parseISO(t.occurredOn), "EEEE MMMM d yyyy"),
          tr(t.categoryName),
        ]
          .join(" ")
          .toLowerCase(),
      ]),
    );
  }, [transactions, showWallets, walletOf]);

  const categoryOptions = useMemo(() => {
    const names = new Set<string>();
    for (const c of categories) if (kind === "all" || c.kind === kind) names.add(c.name);
    for (const t of transactions) if (kind === "all" || t.kind === kind) names.add(t.categoryName);
    if (category) names.add(category);
    return [...names].sort((a, b) => a.localeCompare(b));
  }, [categories, transactions, kind, category]);

  const filtered = useMemo(() => {
    // Every word must match somewhere ("food dhaka" = food AND dhaka).
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let win: { startKey: string; endKey: string } | null = null;
    if (period === "custom") {
      if (from || to) {
        const [a, b] = from && to && from > to ? [to, from] : [from, to];
        win = { startKey: a || "0000-01-01", endKey: b || "9999-12-31" };
      }
    } else if (period !== "all") {
      win = rangeWindow(period, 0);
    }
    const min = amountOrNull(minAmt);
    const max = amountOrNull(maxAmt);
    return transactions.filter((t) => {
      if (kind !== "all" && t.kind !== kind) return false;
      if (category && t.categoryName !== category) return false;
      if (walletFilter && walletOf(t)?.id !== walletFilter) return false;
      if (win && !inRange(t.occurredOn, win.startKey, win.endKey)) return false;
      if (min !== null && t.amount < min) return false;
      if (max !== null && t.amount > max) return false;
      if (words.length) {
        const hay = haystacks.get(t.id) ?? "";
        if (!words.every((w) => hay.includes(w))) return false;
      }
      return true;
    });
  }, [transactions, haystacks, q, kind, category, walletFilter, walletOf, period, from, to, minAmt, maxAmt]);

  // Dhar shown next to the day's entries (borrowing +, paying back −; lending −, getting it back +).
  // Money in counts as the day's income, money out as its expenses, so the Type
  // filter and the amount range apply to it too; a category filter hides it.
  const dhar = useMemo(() => {
    if (kind === "saving" || category) return [] as DharMove[];
    const min = amountOrNull(minAmt);
    const max = amountOrNull(maxAmt);
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let win: { startKey: string; endKey: string } | null = null;
    if (period === "custom") {
      if (from || to) {
        const [a, b] = from && to && from > to ? [to, from] : [from, to];
        win = { startKey: a || "0000-01-01", endKey: b || "9999-12-31" };
      }
    } else if (period !== "all") win = rangeWindow(period, 0);
    const fallback = defaultWallet(wallets)?.id ?? null;
    return dharMoves(debts, debtPayments).filter((m) => {
      if (kind === "income" && m.amount <= 0) return false;
      if (kind === "expense" && m.amount >= 0) return false;
      if (min !== null && Math.abs(m.amount) < min) return false;
      if (max !== null && Math.abs(m.amount) > max) return false;
      if (walletFilter && (m.walletId ?? fallback) !== walletFilter) return false;
      if (win && !inRange(m.date, win.startKey, win.endKey)) return false;
      if (words.length) {
        const hay = [dharLabel(m), tr("Dhar"), "dhar", String(Math.abs(m.amount)), fmt(parseISO(m.date), "EEEE MMMM d yyyy")].join(" ").toLowerCase();
        if (!words.every((w) => hay.includes(w))) return false;
      }
      return true;
    });
  }, [debts, debtPayments, wallets, kind, category, minAmt, maxAmt, q, period, from, to, walletFilter]);
  const dharByDay = useMemo(() => {
    const m = new Map<string, DharMove[]>();
    for (const d of dhar) (m.get(d.date) ?? m.set(d.date, []).get(d.date)!).push(d);
    return m;
  }, [dhar]);
  const walletNameOf = (id: string | null) => tr((wallets.find((w) => w.id === id) ?? defaultWallet(wallets))?.name ?? "");

  const totals = useMemo(() => {
    let income = 0,
      expense = 0,
      saving = 0;
    for (const t of filtered) {
      if (t.kind === "income") income += t.amount;
      else if (t.kind === "expense") expense += t.amount;
      else saving += t.amount;
    }
    const d = dharTotals(dhar);
    income += d.in;
    expense += d.out;
    return { income, expense, saving, net: income - expense };
  }, [filtered, dhar]);

  const groups = useMemo(() => {
    const m = new Map<string, Transaction[]>();
    for (const t of filtered) {
      (m.get(t.occurredOn) ?? m.set(t.occurredOn, []).get(t.occurredOn)!).push(t);
    }
    for (const d of dharByDay.keys()) if (!m.has(d)) m.set(d, []);
    return [...m.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered, dharByDay]);

  return (
    <div className="mx-auto max-w-[90rem] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pt-7">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"><PageMark icon={Receipt} />{tr("Transactions")}</h1>
          <p className="mt-1 text-sm text-ink/60">{tr("{n} in total", { n: transactions.length + debts.length + debtPayments.length })}</p>
        </div>
        <button
          onClick={() => openEntry({ tab: "money" })}
          className="entry-btn inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold shadow-entry"
        >
          <Plus className="h-4 w-4" aria-hidden strokeWidth={2.5} />
          {tr("Add")}
        </button>
      </div>

      <AiInsights topics={["ledger"]} />

      {/* Search + filter toggle */}
      <div className="mb-4 flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setQuery("")}
            placeholder={tr("Search note, category, place, amount, date…")}
            aria-label={tr("Search transactions")}
            className="min-h-[42px] w-full rounded-xl border border-line bg-card pl-9 pr-9 text-sm text-ink outline-hidden placeholder:text-ink/30 focus:border-amber/50 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label={tr("Clear search")}
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowFilters((v) => !v)}
          aria-expanded={showFilters}
          aria-controls="ledger-filters"
          aria-label={tr("Filters")}
          className={cn(
            "inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors duration-200",
            showFilters || activeFilters > 0
              ? "border-amber/40 bg-amber/[0.08] text-amber"
              : "border-line text-ink/60 hover:bg-ink/[0.04] hover:text-ink",
          )}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">{tr("Filters")}</span>
          {activeFilters > 0 && (
            <span className="entry-btn rounded-full px-1.5 font-mono text-xs leading-4">{activeFilters}</span>
          )}
        </button>
      </div>

      {showFilters && (
        <div id="ledger-filters" className="card mb-4 space-y-4 p-4 sm:p-5">
          <FilterRow label={tr("Type")}>
            <Segmented options={KIND_OPTIONS} value={kind} onChange={setKind} />
          </FilterRow>

          <FilterRow label={tr("Period")}>
            <Segmented options={PERIOD_OPTIONS} value={period} onChange={setPeriod} />
            {period === "custom" && (
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="date"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  aria-label={tr("From date")}
                  className={cn(fieldCls, "w-0 min-w-0 flex-1")}
                />
                <span className="text-ink/30">–</span>
                <input
                  type="date"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  aria-label={tr("To date")}
                  className={cn(fieldCls, "w-0 min-w-0 flex-1")}
                />
              </div>
            )}
          </FilterRow>

          <div className="grid gap-4 sm:grid-cols-2">
            <FilterRow label={tr("Category")}>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label={tr("Category")}
                className={cn(fieldCls, "w-full cursor-pointer")}
              >
                <option value="">{tr("All categories")}</option>
                {categoryOptions.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </FilterRow>

            <FilterRow label={tr("Amount ({x})", { x: currencySymbol() })}>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={minAmt}
                  onChange={(e) => setMinAmt(e.target.value)}
                  placeholder={tr("Min")}
                  aria-label={tr("Minimum amount")}
                  className={cn(fieldCls, "w-0 min-w-0 flex-1")}
                />
                <span className="text-ink/30">–</span>
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={maxAmt}
                  onChange={(e) => setMaxAmt(e.target.value)}
                  placeholder={tr("Max")}
                  aria-label={tr("Maximum amount")}
                  className={cn(fieldCls, "w-0 min-w-0 flex-1")}
                />
              </div>
            </FilterRow>
          </div>

          {showWallets && (
            <FilterRow label={tr("Wallet")}>
              <Segmented
                options={[{ value: "", label: tr("All") }, ...wallets.filter((w) => !w.archived).map((w) => ({ value: w.id, label: tr(w.name) }))]}
                value={walletFilter}
                onChange={setWalletFilter}
              />
            </FilterRow>
          )}

          {activeFilters > 0 && (
            <div className="flex justify-end border-t border-line pt-3">
              <button
                onClick={resetFilters}
                className="cursor-pointer font-mono text-xs text-amber/80 transition-colors hover:text-amber"
              >
                {tr("Reset filters")}
              </button>
            </div>
          )}
        </div>
      )}

      {/* What the current search / filters add up to */}
      {filtering && (
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tabular">
          <span className="text-ink/55">{tr("{n} of {n2}", { n: filtered.length + dhar.length, n2: transactions.length + dharMoves(debts, debtPayments).length })}</span>
          {totals.income > 0 && <span className="text-income">{tr("In {amount}", { amount: formatCurrency(totals.income) })}</span>}
          {totals.expense > 0 && <span className="text-expense">{tr("Out {amount}", { amount: formatCurrency(totals.expense) })}</span>}
          {totals.saving > 0 && <span className="text-saving">{tr("Saved {amount}", { amount: formatCurrency(totals.saving) })}</span>}
          <span className={cn(totals.net >= 0 ? "text-income" : "text-expense")}>{tr("Net {amount}", { amount: formatCurrency(totals.net, { sign: true }) })}</span>
          <button
            onClick={clearAll}
            className="ml-auto cursor-pointer text-amber/80 transition-colors hover:text-amber"
          >
            {tr("Clear")}
          </button>
        </div>
      )}

      {!loading && transactions.length === 0 && dhar.length === 0 && (
        <div className="card px-6 py-16 text-center text-sm text-ink/40">
          {tr("No transactions yet. Hit")}{" "}<span className="text-ink/70">{tr("Add")}</span>{" "}{tr("or click a calendar day.")}
        </div>
      )}

      {!loading && transactions.length > 0 && filtered.length === 0 && dhar.length === 0 && (
        <div className="card px-6 py-16 text-center text-sm text-ink/40">
          {tr("Nothing matches.")}{" "}
          <button onClick={clearAll} className="cursor-pointer text-amber hover:underline">
            {tr("Clear search & filters")}
          </button>
        </div>
      )}

      <div className="space-y-6">
        {groups.map(([date, items]) => {
          const dayDhar = dharTotals(dharByDay.get(date) ?? []);
          const dayIncome = items.filter((t) => t.kind === "income").reduce((s, t) => s + t.amount, 0) + dayDhar.in;
          const dayExpense = items.filter((t) => t.kind === "expense").reduce((s, t) => s + t.amount, 0) + dayDhar.out;
          const daySaving = items.filter((t) => t.kind === "saving").reduce((s, t) => s + t.amount, 0);
          const dayNet = dayIncome - dayExpense;
          return (
            <div key={date} className="card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-5 py-3">
                <span className="font-mono text-xs text-ink/45">
                  {fmt(parseISO(date), "EEE · MMM d, yyyy")}
                </span>
                <div className="flex items-center gap-3 font-mono text-xs tabular">
                  {dayIncome > 0 && (
                    <span className="text-income">{tr("In {amount}", { amount: formatCurrency(dayIncome) })}</span>
                  )}
                  {dayExpense > 0 && (
                    <span className="text-expense">{tr("Out {amount}", { amount: formatCurrency(dayExpense) })}</span>
                  )}
                  {daySaving > 0 && (
                    <span className="text-saving">{tr("Saved {amount}", { amount: formatCurrency(daySaving) })}</span>
                  )}
                  <span className="text-ink/30">·</span>
                  <span className={cn(dayNet >= 0 ? "text-income" : "text-expense")}>{tr("Net {amount}", { amount: formatCurrency(dayNet, { sign: true }) })}</span>
                </div>
              </div>
              <ul className="divide-y divide-line">
                {items.map((t) => {
                  const Icon = t.kind === "income" ? ArrowDownLeft : ArrowUpRight;
                  const color = colorOf.get(t.categoryName) ?? "#7A746A";
                  return (
                    <li key={t.id} className="group flex items-center gap-3 px-5 py-3">
                      <CategoryIcon name={t.categoryName} icon={iconOf.get(t.categoryName)} color={color} size="lg" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm text-ink/85">
                          {t.note || tr(t.categoryName)}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-ink/40">
                          <span>{tr(t.categoryName)}</span>
                          {showWallets && t.kind !== "saving" && <span className="shrink-0">· {tr(walletOf(t)?.name ?? "")}</span>}
                          {t.place && (
                            <>
                              <MapPin className="h-3 w-3" aria-hidden />
                              <span className="truncate">{t.place}</span>
                            </>
                          )}
                        </div>
                      </div>
                      {needsPrice(t) ? (
                        <button
                          type="button"
                          onClick={openPrices}
                          className="shrink-0 cursor-pointer rounded-lg border border-amber/40 bg-amber/[0.08] px-2 py-1 font-mono text-xs text-amber transition-colors hover:bg-amber/15"
                        >
                          {tr("Add price")}
                        </button>
                      ) : (
                        <>
                          <Icon
                            className={cn("h-3.5 w-3.5 shrink-0", t.kind === "income" ? "text-income" : "text-expense")}
                            aria-hidden
                          />
                          <span className={cn("font-mono text-sm tabular", t.kind === "income" ? "text-income" : "text-ink/80")}>
                            {formatCurrency(t.kind === "income" ? t.amount : -t.amount, { sign: true })}
                          </span>
                        </>
                      )}
                      <button
                        onClick={() => setEditing(t)}
                        aria-label={tr("Edit {x}", { x: t.note || t.categoryName })}
                        title={tr("Edit")}
                        className="-mr-1 cursor-pointer rounded-lg p-1 text-ink/35 transition-colors hover:bg-ink/5 hover:text-amber"
                      >
                        <Pencil className="h-4 w-4" aria-hidden />
                      </button>
                      <button
                        onClick={() => removeMoney(t.id)}
                        aria-label={tr("Delete")}
                        className="cursor-pointer text-ink/0 transition-colors group-hover:text-ink/30 hover:text-expense!"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden />
                      </button>
                    </li>
                  );
                })}
                {(dharByDay.get(date) ?? []).map((m) => (
                  <DharLine
                    key={m.id}
                    move={m}
                    wallet={showWallets ? walletNameOf(m.walletId) : undefined}
                    onEdit={() => setEditingDhar(m)}
                    onDelete={() => void deleteDhar(m)}
                  />
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <TransactionEditor tx={editing} onClose={closeEditor} />
      <DharEditor move={editingDhar} onClose={closeDharEditor} />
    </div>
  );
}

const fieldCls =
  "min-h-[38px] rounded-lg border border-line bg-card px-2.5 text-sm text-ink outline-hidden placeholder:text-ink/30 focus:border-amber/50";

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <div className="label mb-2">{label}</div>
      {children}
    </div>
  );
}

function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "min-h-[34px] cursor-pointer rounded-lg border px-3 text-xs font-medium transition-colors duration-200",
            value === o.value
              ? "border-amber/40 bg-amber/[0.08] text-amber"
              : "border-line text-ink/55 hover:bg-ink/[0.03] hover:text-ink/80",
          )}
        >
          {tr(o.label)}
        </button>
      ))}
    </div>
  );
}
