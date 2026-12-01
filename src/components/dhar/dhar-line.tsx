"use client";

// A dhar movement shown among a day's entries: + into a wallet, − out of it.
// Money in counts with the day's income, money out with its expenses.
import Link from "next/link";
import { HandCoins, Pencil, Trash2 } from "lucide-react";
import type { DharMove } from "@/lib/money";
import { cn, formatCurrency } from "@/lib/utils";
import { tr } from "@/lib/i18n";

export function dharLabel(m: DharMove): string {
  switch (m.kind) {
    case "borrowed":
      return tr("Borrowed from {person}", { person: m.person });
    case "lent":
      return tr("Lent to {person}", { person: m.person });
    case "repaid":
      return tr("Paid back {person}", { person: m.person });
    case "paidBack":
      return tr("{person} paid back", { person: m.person });
  }
}

/** Money a day's dhar put in (+) and took out (−). */
export function dharTotals(moves: DharMove[]): { in: number; out: number } {
  let i = 0;
  let o = 0;
  for (const m of moves) {
    if (m.amount > 0) i += m.amount;
    else o -= m.amount;
  }
  return { in: i, out: o };
}

export function DharLine({
  move,
  wallet,
  onEdit,
  onDelete,
}: {
  move: DharMove;
  wallet?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  return (
    <li className="group flex items-center gap-3 px-5 py-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber/10 text-amber">
        <HandCoins className="h-4 w-4" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm text-ink/85">{dharLabel(move)}</div>
        <div className="text-[11px] text-ink/40">
          <Link href="/app/dhar" className="hover:text-amber">
            {tr("Dhar")}
          </Link>
          {wallet && <span> · {wallet}</span>}
        </div>
      </div>
      <span className={cn("font-mono text-sm tabular", move.amount > 0 ? "text-income" : "text-ink/80")}>
        {formatCurrency(move.amount, { sign: true })}
      </span>
      {onEdit && (
        <button
          onClick={onEdit}
          aria-label={tr("Edit {x}", { x: dharLabel(move) })}
          title={tr("Edit")}
          className="-mr-1 cursor-pointer rounded-lg p-1 text-ink/35 transition-colors hover:bg-ink/5 hover:text-amber"
        >
          <Pencil className="h-4 w-4" aria-hidden />
        </button>
      )}
      {onDelete && (
        <button
          onClick={onDelete}
          aria-label={tr("Delete")}
          title={tr("Delete")}
          className="cursor-pointer text-ink/30 transition-colors hover:text-expense sm:text-ink/0 sm:group-hover:text-ink/30 sm:focus-visible:text-ink/40"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
      )}
    </li>
  );
}
