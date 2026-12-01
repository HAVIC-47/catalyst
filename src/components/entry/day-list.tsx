"use client";

// The calendar day window's Transactions tab: that day's entries and dhar, with the
// day's totals (dhar money in counts as income, money out as expense). Each line
// can be changed or deleted from here.
import { useCallback, useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from "lucide-react";
import { useAppData } from "@/hooks/use-app-data";
import type { Transaction } from "@/types";
import { cn, formatCurrency } from "@/lib/utils";
import { defaultWallet, dharMoves, type DharMove } from "@/lib/money";
import { CategoryIcon } from "@/components/ui/category-icon";
import { DharLine, dharTotals } from "@/components/dhar/dhar-line";
import { DharEditor, useDharDelete } from "@/components/dhar/dhar-editor";
import { TransactionEditor } from "@/components/entry/transaction-editor";
import { tr } from "@/lib/i18n";

export function DayList({ dateKey }: { dateKey: string }) {
  const { transactions, categories, debts, debtPayments, wallets, setEntryTab, removeMoney } = useAppData();
  const items = transactions.filter((t) => t.occurredOn === dateKey).sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));
  const moves = useMemo(() => dharMoves(debts, debtPayments).filter((m) => m.date === dateKey), [debts, debtPayments, dateKey]);
  const walletName = (id: string | null) => tr((wallets.find((w) => w.id === id) ?? defaultWallet(wallets))?.name ?? "");
  const showWallets = wallets.filter((w) => !w.archived).length > 1;
  const dhar = dharTotals(moves);
  const income = items.filter((t) => t.kind === "income").reduce((s, t) => s + t.amount, 0) + dhar.in;
  const expense = items.filter((t) => t.kind === "expense").reduce((s, t) => s + t.amount, 0) + dhar.out;

  const [editing, setEditing] = useState<Transaction | null>(null);
  const closeEditor = useCallback(() => setEditing(null), []);
  const [editingDhar, setEditingDhar] = useState<DharMove | null>(null);
  const closeDharEditor = useCallback(() => setEditingDhar(null), []);
  const deleteDhar = useDharDelete();

  if (items.length === 0 && moves.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-ink/45">
        {tr("Nothing on this day yet.")}{" "}
        <button onClick={() => setEntryTab("money")} className="cursor-pointer text-amber hover:underline">
          {tr("Add an entry")}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3 font-mono text-xs tabular">
        <span className="text-income">{tr("In {amount}", { amount: formatCurrency(income) })}</span>
        <span className="text-expense">{tr("Out {amount}", { amount: formatCurrency(expense) })}</span>
        <span className={cn(income - expense >= 0 ? "text-income" : "text-expense")}>
          {tr("Net {amount}", { amount: formatCurrency(income - expense, { sign: true }) })}
        </span>
      </div>
      <ul className="-mx-6 divide-y divide-line border-y border-line">
        {items.map((t) => {
          const cat = categories.find((c) => c.name === t.categoryName);
          const Icon = t.kind === "income" ? ArrowDownLeft : ArrowUpRight;
          return (
            <li key={t.id} className="group flex items-center gap-3 px-5 py-3">
              <CategoryIcon name={t.categoryName} icon={cat?.icon ?? null} color={cat?.color ?? "#7A746A"} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm text-ink/85">{t.note || tr(t.categoryName)}</div>
                <div className="truncate text-[11px] text-ink/40">
                  {tr(t.categoryName)}
                  {showWallets && t.kind !== "saving" && ` · ${walletName(t.walletId)}`}
                  {t.place && ` · ${t.place}`}
                </div>
              </div>
              <Icon className={cn("h-3.5 w-3.5 shrink-0", t.kind === "income" ? "text-income" : "text-expense")} aria-hidden />
              <span className={cn("font-mono text-sm tabular", t.kind === "income" ? "text-income" : "text-ink/80")}>
                {formatCurrency(t.kind === "income" ? t.amount : -t.amount, { sign: true })}
              </span>
              <button
                onClick={() => setEditing(t)}
                aria-label={tr("Edit {x}", { x: t.note || t.categoryName })}
                title={tr("Edit")}
                className="-mr-1 cursor-pointer rounded-lg p-1 text-ink/35 transition-colors hover:bg-ink/5 hover:text-amber"
              >
                <Pencil className="h-4 w-4" aria-hidden />
              </button>
              <button
                onClick={() => {
                  if (window.confirm(tr("Delete this transaction?"))) void removeMoney(t.id);
                }}
                aria-label={tr("Delete")}
                title={tr("Delete")}
                className="cursor-pointer text-ink/30 transition-colors hover:text-expense sm:text-ink/0 sm:group-hover:text-ink/30 sm:focus-visible:text-ink/40"
              >
                <Trash2 className="h-4 w-4" aria-hidden />
              </button>
            </li>
          );
        })}
        {moves.map((m) => (
          <DharLine
            key={m.id}
            move={m}
            wallet={showWallets ? walletName(m.walletId) : undefined}
            onEdit={() => setEditingDhar(m)}
            onDelete={() => void deleteDhar(m)}
          />
        ))}
      </ul>
      {moves.length > 0 && <p className="text-[11px] text-ink/40">{tr("Dhar money in is counted with the day's income, money out with its expenses.")}</p>}
      <TransactionEditor tx={editing} onClose={closeEditor} />
      <DharEditor move={editingDhar} onClose={closeDharEditor} />
    </div>
  );
}
