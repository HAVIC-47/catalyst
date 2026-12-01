"use client";

// Change a dhar line from the ledger (its pen button): the loan itself (person,
// amount, dates, wallet, note) or one payment on it (amount, date, wallet).
// Deleting a line lives on the line itself (useDharDelete).
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { parseISO } from "date-fns";
import { X } from "lucide-react";
import { useAppData } from "@/hooks/use-app-data";
import type { DebtPayment } from "@/types";
import type { DharMove } from "@/lib/money";
import { currencySymbol, fmt, formatCurrency } from "@/lib/utils";
import { debtRemaining } from "@/lib/money";
import { DebtForm } from "@/components/dhar/debt-form";
import { dharLabel } from "@/components/dhar/dhar-line";
import { WalletSelect } from "@/components/entry/wallet-select";
import { tr } from "@/lib/i18n";

const field =
  "min-h-[44px] w-full rounded-xl border border-line bg-ink/[0.02] px-3 text-sm text-ink outline-hidden focus:border-amber/50";

const message = (err: unknown) =>
  typeof err === "object" && err && "message" in err ? String((err as { message: unknown }).message) : tr("Something went wrong — try again.");

const paymentId = (m: DharMove) => (m.id.startsWith("pay:") ? m.id.slice(4) : null);

/** Ask, then delete a dhar line: a loan goes with its payments; a payment goes alone. */
export function useDharDelete() {
  const { removeDebt, removeDebtPayment } = useAppData();
  return async (m: DharMove) => {
    const pay = paymentId(m);
    const ask = pay
      ? tr("Remove this payment?")
      : m.kind === "lent"
        ? tr("Delete this loan to {person} and its payments?", { person: m.person })
        : tr("Delete this loan from {person} and its payments?", { person: m.person });
    if (!window.confirm(ask)) return;
    try {
      if (pay) await removeDebtPayment(pay);
      else await removeDebt(m.debtId);
    } catch (err) {
      window.alert(message(err));
    }
  };
}

export function DharEditor({ move, onClose }: { move: DharMove | null; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!move) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {move && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:pt-[8vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-xs" onClick={onClose} aria-hidden />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={tr("Edit dhar")}
            initial={{ opacity: 0, y: -10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="card relative my-auto w-full max-w-xl overflow-hidden"
          >
            <div className="flex items-start justify-between border-b border-line p-6 pb-5">
              <div>
                <div className="label">{fmt(parseISO(move.date), "EEE · MMM d, yyyy")}</div>
                <h2 className="mt-1 font-display text-3xl font-semibold text-ink">{dharLabel(move)}</h2>
              </div>
              <button
                onClick={onClose}
                aria-label={tr("Close")}
                className="cursor-pointer rounded-lg p-1 text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-6">
              <EditBody key={move.id} move={move} onClose={onClose} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function EditBody({ move, onClose }: { move: DharMove; onClose: () => void }) {
  const { debts, debtPayments } = useAppData();
  const debt = debts.find((d) => d.id === move.debtId);
  const payId = paymentId(move);
  const payment = payId ? debtPayments.find((p) => p.id === payId) : undefined;

  if (!debt || (payId && !payment)) {
    return <p className="text-sm text-ink/50">{tr("This dhar entry is gone — it may have been deleted.")}</p>;
  }
  if (payment) return <PaymentForm payment={payment} onClose={onClose} />;
  return <DebtForm debt={debt} onDone={onClose} />;
}

function PaymentForm({ payment, onClose }: { payment: DebtPayment; onClose: () => void }) {
  const { debts, debtPayments, editDebtPayment } = useAppData();
  const debt = debts.find((d) => d.id === payment.debtId)!;
  const lent = debt.direction === "lent";
  const [amount, setAmount] = useState(String(payment.amount));
  const [date, setDate] = useState(payment.paidOn);
  const [walletId, setWalletId] = useState<string | null>(payment.walletId ?? debt.walletId);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  // What's owed without this payment: the most it can be.
  const most = debtRemaining(debt, debtPayments.filter((p) => p.id !== payment.id));
  const value = parseFloat(amount);
  const valid = value > 0 && /^\d{4}-\d{2}-\d{2}$/.test(date);

  const save = async () => {
    if (!valid || saving) return;
    setSaving(true);
    setError("");
    try {
      await editDebtPayment(payment.id, { amount: Math.round(Math.min(value, most) * 100) / 100, paidOn: date, walletId });
      onClose();
    } catch (err) {
      setError(message(err));
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-ink/55">
        {lent
          ? tr("{person} paid you back. At most {amount} is owed on this loan.", { person: debt.person, amount: formatCurrency(most) })
          : tr("You paid {person} back. At most {amount} is owed on this loan.", { person: debt.person, amount: formatCurrency(most) })}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="label mb-1.5 block">{tr("Amount")}</span>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-ink/[0.02] px-3 focus-within:border-amber/50">
            <span className="font-mono text-ink/40">{currencySymbol()}</span>
            <input
              autoFocus
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
              aria-label={tr("Payment amount")}
              className="min-h-[44px] w-full bg-transparent font-mono text-sm text-ink outline-hidden"
            />
          </div>
        </label>
        <label className="block">
          <span className="label mb-1.5 block">{tr("Date")}</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label={tr("Payment date")} className={field} />
        </label>
      </div>
      <WalletSelect value={walletId} onChange={setWalletId} label={lent ? tr("Received into") : tr("Paid out of")} />
      {value > most && <p className="text-xs text-amber">{tr("Only {amount} is owed — that's what will be saved.", { amount: formatCurrency(most) })}</p>}
      {error && (
        <p className="text-xs text-expense" role="alert">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2">
        <button onClick={onClose} className="min-h-[44px] cursor-pointer rounded-xl px-4 text-sm text-ink/60 hover:bg-ink/[0.04]">
          {tr("Cancel")}
        </button>
        <button
          onClick={() => void save()}
          disabled={!valid || saving}
          className="entry-btn inline-flex min-h-[44px] cursor-pointer items-center rounded-xl px-5 text-sm font-semibold text-paper disabled:opacity-40"
        >
          {saving ? tr("Saving…") : tr("Save")}
        </button>
      </div>
    </div>
  );
}
