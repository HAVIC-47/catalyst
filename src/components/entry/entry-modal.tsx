"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ChangeEvent } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { PopFrame } from "@/components/ui/pop-frame";
import { parseISO } from "date-fns";
import { X, ArrowUpRight, ArrowDownLeft, MapPin, Camera, ImageUp, Plus, Check } from "lucide-react";
import { useAppData, type EntryTab } from "@/hooks/use-app-data";
import { MOOD_PRESETS, MOOD_TAGS, type Category, type Kind, moodName, moodPreset } from "@/types";
import { currencySymbol, cn, combineDateTime, formatCurrency, nowTime, tintText, fmt, vivid, withAlpha } from "@/lib/utils";
import { CategoryIcon } from "@/components/ui/category-icon";
import { MoodIcon } from "@/components/ui/mood-icon";
import { LIMITS } from "@/lib/limits";
import { WalletSelect, rememberWallet, useStartWallet } from "@/components/entry/wallet-select";
import { tr } from "@/lib/i18n";
import { DebtForm } from "@/components/dhar/debt-form";
import { DayList } from "@/components/entry/day-list";

const TAB_LABELS: Record<EntryTab, string> = { money: "Money", mood: "Mood", saving: "Saving", dhar: "Dhar", day: "Transactions" };

export function TimeField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <div className="label mb-2">{tr("Time")}</div>
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={tr("Time")}
        className="min-h-[44px] rounded-xl border border-line bg-ink/[0.02] px-3 text-sm text-ink/80 outline-hidden focus:border-amber/50"
      />
    </div>
  );
}

/** True on a phone-width screen (below Tailwind's `sm`), where the window is a bottom sheet. */
function useIsPhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return phone;
}

export function EntryModal() {
  const { entryOpen, entryTab, entryDate, closeEntry, setEntryTab, moods } = useAppData();
  const [mounted, setMounted] = useState(false);
  // The day's mood, worked out the way its calendar tile is (the rounded average), so
  // the window's band wears the same colour as the tile that was clicked.
  const dayMood = useMemo(() => {
    const day = moods.filter((m) => m.loggedOn === entryDate);
    return day.length ? moodPreset(Math.round(day.reduce((sum, m) => sum + m.mood, 0) / day.length)) : null;
  }, [moods, entryDate]);
  const isPhone = useIsPhone();
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!entryOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeEntry();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entryOpen, closeEntry]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {entryOpen && (
        <PopFrame
          // Phone: a sheet that rises from the bottom edge, like the More menu and the app.
          // From `sm` up: a window that opens out of the button that was pressed.
          onClose={closeEntry}
          variant={isPhone ? "sheet" : "window"}
          className="items-end sm:items-start sm:p-4 sm:pt-[8vh]"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={tr("New entry")}
            // The Money tab gets a wide two-column window on a computer (Category on the right);
            // the other tabs stay narrow. max-width eases between the two when the tab changes.
            className={cn(
              "card relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-b-none rounded-t-2xl",
              "sm:my-auto sm:max-h-[84vh] sm:max-w-xl sm:rounded-lg sm:transition-[max-width] sm:duration-300",
              entryTab === "money" && "lg:max-w-4xl",
            )}
          >
            {/* The band: the sheet handle and the date, in the day's own colour (its mood's
                sky, like its calendar tile, or the area's light when it has no mood). */}
            <div
              className={cn("shrink-0 border-b border-line", dayMood ? "sky-tile" : "day-band")}
              style={dayMood ? ({ "--tile-mood": dayMood.rgb } as CSSProperties) : undefined}
            >
              {/* Sheet handle (phone only) */}
              <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden>
                <span className="h-1 w-10 rounded-full bg-ink/20" />
              </div>

              <div className="flex items-start justify-between gap-3 p-5 pb-4 sm:p-6 sm:pb-5">
                <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  {fmt(parseISO(entryDate), "EEEE, MMM d")}
                  <span className="font-normal text-ink/50">, {fmt(parseISO(entryDate), "yyyy")}</span>
                  {dayMood && <span className="sr-only">, {moodName(dayMood)}</span>}
                </h2>
                <div className="flex shrink-0 items-center gap-2">
                  {dayMood && <MoodIcon mood={dayMood.value} className="h-6 w-6 text-ink/75" strokeWidth={2} aria-hidden />}
                  <button
                    onClick={closeEntry}
                    aria-label={tr("Close")}
                    className="cursor-pointer rounded-lg p-1 text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    <X className="h-5 w-5" aria-hidden />
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex shrink-0 border-b border-line px-1 pt-4 sm:px-6" role="tablist">
              {(["money", "mood", "saving", "dhar", "day"] as EntryTab[]).map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={entryTab === t}
                  onClick={() => setEntryTab(t)}
                  className={cn(
                    "relative min-w-0 flex-auto cursor-pointer truncate whitespace-nowrap rounded-t-lg px-1.5 py-2.5 text-[13px] font-medium transition-colors duration-200 sm:px-3 sm:text-sm",
                    entryTab === t ? "text-ink" : "text-ink/40 hover:text-ink/70",
                  )}
                >
                  {tr(TAB_LABELS[t])}
                  {/* A plain underline: a shared-layout (layoutId) one kept the window from
                      leaving the page after a save once the tab had been switched. */}
                  {entryTab === t && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-amber" aria-hidden />}
                </button>
              ))}
            </div>

            <div
              className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6"
              style={isPhone ? { paddingBottom: "calc(env(safe-area-inset-bottom) + 1.25rem)" } : undefined}
            >
              {entryTab === "money" && <MoneyForm dateKey={entryDate} />}
              {entryTab === "mood" && <MoodForm dateKey={entryDate} />}
              {entryTab === "saving" && <SavingForm dateKey={entryDate} />}
              {entryTab === "dhar" && <DebtForm key={entryDate} date={entryDate} onDone={closeEntry} />}
              {entryTab === "day" && <DayList dateKey={entryDate} />}
            </div>
          </div>
        </PopFrame>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/* ---------------------------------------------------------------- Money tab */

interface MoneyFields {
  amount: string;
  categoryId: string | null;
  place: string;
  note: string;
  time: string;
  walletId: string | null; // null = the wallet new entries start with
}
const emptyFields = (): MoneyFields => ({
  amount: "",
  categoryId: null,
  place: "",
  note: "",
  time: nowTime(),
  walletId: null,
});

type MoneyKind = "expense" | "income";

function MoneyForm({ dateKey }: { dateKey: string }) {
  const { categories, addMoney, closeEntry } = useAppData();
  const startWallet = useStartWallet();
  const [kind, setKind] = useState<MoneyKind>("expense");
  // Expense and income keep their OWN fields, so switching the sub-tab preserves
  // whatever was typed. Both are saved together on submit if both have an amount.
  const [forms, setForms] = useState<Record<MoneyKind, MoneyFields>>(() => ({
    expense: emptyFields(),
    income: emptyFields(),
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const f = forms[kind];
  const set = (patch: Partial<MoneyFields>) =>
    setForms((p) => ({ ...p, [kind]: { ...p[kind], ...patch } }));

  const list = categories.filter((c) => c.kind === kind);
  const selected = list.find((c) => c.id === f.categoryId) ?? list[0];

  const buildEntry = (k: MoneyKind) => {
    const ff = forms[k];
    const v = parseFloat(ff.amount);
    if (!(v > 0)) return null;
    const cats = categories.filter((c) => c.kind === k);
    const cat = cats.find((c) => c.id === ff.categoryId) ?? cats[0];
    if (!cat) return null;
    return {
      kind: k as Kind,
      amount: Math.round(v * 100) / 100,
      categoryId: cat.id,
      categoryName: cat.name,
      place: ff.place.trim(),
      note: ff.note.trim(),
      occurredOn: dateKey,
      occurredAt: combineDateTime(dateKey, ff.time),
      walletId: ff.walletId ?? startWallet,
    };
  };

  const pending = [buildEntry("expense"), buildEntry("income")].filter(Boolean);
  const valid = pending.length > 0;

  const submit = async () => {
    if (!valid || saving) return;
    setSaving(true);
    setError(null);
    try {
      // Save expense + income together (whichever have a valid amount).
      for (const e of pending) await addMoney(e!);
      rememberWallet(pending[pending.length - 1]?.walletId ?? null);
      closeEntry();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(
        msg.toLowerCase().includes("column") || msg.includes("PGRST")
          ? tr("Database missing a column — run the migration in db/supabase.sql, then retry.")
          : msg,
      );
    } finally {
      setSaving(false);
    }
  };

  // One column on a phone. From `lg` (the wide window) the left column holds everything
  // but Category, which sits on the right and spans the left column's six rows (the other
  // blocks flow down column 1 around it).
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-x-8">
      <MemoShortcut dateKey={dateKey} />

      {/* expense / income — each keeps its own values */}
      <div className="grid grid-cols-2 gap-2 rounded-xl border border-line bg-ink/[0.02] p-1">
        {([
          { k: "expense" as MoneyKind, label: tr("Expense"), Icon: ArrowUpRight, color: "text-expense" },
          { k: "income" as MoneyKind, label: tr("Income"), Icon: ArrowDownLeft, color: "text-income" },
        ]).map(({ k, label, Icon, color }) => {
          const filled = parseFloat(forms[k].amount) > 0;
          return (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={cn(
                "relative flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors duration-200",
                kind === k ? cn("bg-ink/[0.06]", color) : "text-ink/45 hover:text-ink/70",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
              {filled && (
                <span
                  className={cn(
                    "absolute right-2 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full",
                    k === "expense" ? "bg-expense" : "bg-income",
                  )}
                  aria-label={tr("has amount")}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* amount */}
      <div>
        <div className="label mb-2">{tr("Amount")}</div>
        <div className="flex items-center gap-3 rounded-xl border border-line bg-ink/[0.02] px-4 py-3 focus-within:border-amber/50">
          <span className="font-mono text-2xl text-ink/40">{currencySymbol()}</span>
          <input
            autoFocus
            inputMode="decimal"
            value={f.amount}
            onChange={(e) => set({ amount: e.target.value.replace(/[^0-9.]/g, "") })}
            placeholder="0"
            aria-label={tr("Amount")}
            className="w-full bg-transparent font-mono text-3xl font-semibold tabular text-ink outline-hidden"
          />
        </div>
      </div>

      {/* category — right column on the wide window */}
      <div className="lg:col-start-2 lg:row-span-6 lg:row-start-1 lg:self-start">
        <div className="label mb-2">{tr("Category")}</div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
          {list.map((c) => (
            <CategoryTile
              key={c.id}
              cat={c}
              active={selected?.id === c.id}
              onClick={() => set({ categoryId: c.id })}
            />
          ))}
          <AddCategoryTile key={kind} kind={kind} onAdded={(id) => set({ categoryId: id })} />
        </div>
      </div>

      {/* wallet */}
      <WalletSelect
        value={f.walletId ?? startWallet}
        onChange={(id) => set({ walletId: id })}
        label={kind === "expense" ? tr("Paid from") : tr("Received in")}
      />

      {/* time + place (side by side on the wide window) */}
      <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-3">
        <TimeField value={f.time} onChange={(v) => set({ time: v })} />

        {/* place */}
        <div>
          <div className="label mb-2">{tr("Place")}</div>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" aria-hidden />
            <input
              value={f.place}
              onChange={(e) => set({ place: e.target.value })}
              placeholder={tr("Star Kabab, Aarong, Pathao…")}
              maxLength={LIMITS.place}
              aria-label={tr("Place")}
              className="min-h-[44px] w-full rounded-xl border border-line bg-ink/[0.02] pl-10 pr-3 text-sm text-ink outline-hidden focus:border-amber/50"
            />
          </div>
        </div>
      </div>

      {/* note */}
      <div>
        <div className="label mb-2">{tr("Note · optional")}</div>
        <input
          value={f.note}
          onChange={(e) => set({ note: e.target.value })}
          placeholder={tr("What was it for?")}
          maxLength={LIMITS.note}
          aria-label={tr("Note")}
          className="min-h-[44px] w-full rounded-xl border border-line bg-ink/[0.02] px-3 text-sm text-ink outline-hidden focus:border-amber/50"
        />
      </div>

      {error && (
        <p className="rounded-xl border border-expense/30 bg-expense/10 px-3 py-2 text-xs text-expense lg:col-span-2">
          {error}
        </p>
      )}

      <button
        onClick={submit}
        disabled={!valid || saving}
        className="entry-btn min-h-[48px] w-full cursor-pointer rounded-xl text-sm font-semibold text-paper shadow-entry transition-transform duration-200 hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none lg:col-span-2"
      >
        {pending.length === 2 ? tr("Save expense + income") : pending.length === 1 ? tr("Save entry") : tr("Save")}
      </button>
    </div>
  );
}

export function CategoryTile({
  cat,
  active,
  onClick,
}: {
  cat: Category;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-3 transition-colors duration-200",
        active ? "border-amber bg-amber/15 ring-1 ring-amber" : "border-line hover:bg-ink/[0.03]",
      )}
    >
      <CategoryIcon name={cat.name} icon={cat.icon} color={cat.color} />
      <span className="max-w-full truncate text-xs text-ink/70">{tr(cat.name)}</span>
    </button>
  );
}

/* A calendar day's shortcut into the memo scanner: what it reads lands on this day. */
function MemoShortcut({ dateKey }: { dateKey: string }) {
  const { openMemo } = useAppData();
  const cameraInput = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  // Phones open their own camera app; computers use the webcam in the scanner.
  const scan = () => {
    if (window.matchMedia("(pointer: coarse)").matches) cameraInput.current?.click();
    else openMemo({ date: dateKey, camera: true });
  };
  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) openMemo({ date: dateKey, file });
  };
  const btn =
    "hairline inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium text-ink/75 transition-colors hover:bg-ink/[0.04] hover:text-ink";

  return (
    <div>
      <div className="label mb-2">{tr("From a memo or receipt")}</div>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={scan} className={btn}>
          <Camera className="h-4 w-4 text-amber" aria-hidden />
          {tr("Scan memo")}
        </button>
        <button type="button" onClick={() => fileInput.current?.click()} className={btn}>
          <ImageUp className="h-4 w-4 text-amber" aria-hidden />
          {tr("Upload photo")}
        </button>
      </div>
      <input ref={cameraInput} type="file" accept="image/*" capture="environment" hidden onChange={onFile} />
      <input ref={fileInput} type="file" accept="image/*" hidden onChange={onFile} />
    </div>
  );
}

// Colors a category made from the entry window can take (the first Settings swatches).
const NEW_CATEGORY_COLORS = ["#C06A33", "#2E8159", "#3D80BC", "#7A4E86", "#B0527E", "#CB453B"];

/* The last tile of a category grid: make a new category without leaving the entry. */
export function AddCategoryTile({ kind, onAdded }: { kind: "expense" | "income"; onAdded: (id: string) => void }) {
  const { categories, createCategory } = useAppData();
  const mine = categories.filter((c) => c.kind === kind);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState(() => NEW_CATEGORY_COLORS[mine.length % NEW_CATEGORY_COLORS.length]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const close = () => {
    setOpen(false);
    setName("");
    setError("");
  };

  const add = async () => {
    const n = name.trim();
    if (!n || busy) return;
    // Already have it: just pick it.
    const same = (c: Category) => c.name.toLowerCase() === n.toLowerCase() || tr(c.name).toLowerCase() === n.toLowerCase();
    const existing = mine.find(same);
    if (existing) {
      onAdded(existing.id);
      close();
      return;
    }
    setBusy(true);
    setError("");
    try {
      // Last in its list, where this tile was.
      const sort = mine.length ? Math.max(...mine.map((c) => c.sort)) + 1 : 0;
      const c = await createCategory({ name: n, kind, color, sort });
      onAdded(c.id);
      close();
    } catch (err) {
      setError(err instanceof Error ? err.message : tr("Couldn't save that — try again."));
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line p-3 text-ink/50 transition-colors duration-200 hover:border-amber/50 hover:bg-ink/[0.03] hover:text-amber"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink/[0.04]">
          <Plus className="h-4 w-4" aria-hidden strokeWidth={2.5} />
        </span>
        <span className="max-w-full truncate text-xs">{tr("Add category")}</span>
      </button>
    );
  }

  return (
    <div className="col-span-full rounded-xl border border-dashed border-amber/40 bg-ink/[0.02] p-3">
      <div className="flex items-center gap-2">
        <CategoryIcon name={name || "—"} icon={null} color={color} />
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") void add();
          }}
          placeholder={tr("New {kind} category", { kind: tr(kind) })}
          maxLength={LIMITS.name}
          aria-label={tr("New {kind} category name", { kind: tr(kind) })}
          className="min-h-[40px] w-0 min-w-0 flex-1 rounded-lg border border-line bg-card px-3 text-sm text-ink outline-hidden focus:border-amber/50"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {NEW_CATEGORY_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setColor(c)}
            aria-label={tr("Pick color {s}", { s: c })}
            aria-pressed={color === c}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110"
            style={{ backgroundColor: vivid(c) }}
          >
            {color === c && <Check className="h-3.5 w-3.5 text-white" aria-hidden strokeWidth={3} />}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={close}
            className="min-h-[36px] cursor-pointer rounded-lg px-3 text-xs text-ink/60 hover:bg-ink/[0.04]"
          >
            {tr("Cancel")}
          </button>
          <button
            type="button"
            onClick={() => void add()}
            disabled={!name.trim() || busy}
            className="entry-btn inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-paper disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden strokeWidth={2.5} />
            {tr("Add")}
          </button>
        </div>
      </div>
      {error && (
        <p className="mt-2 text-xs text-expense" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------- Mood tab */

function MoodForm({ dateKey }: { dateKey: string }) {
  const { saveMood, closeEntry, moodsForDate } = useAppData();
  const dayMoods = moodsForDate(dateKey);
  const [mood, setMood] = useState<number>(3);
  const [note, setNote] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [time, setTime] = useState(nowTime);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleTag = (t: string) =>
    setTags((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const submit = async () => {
    if (saving) return;
    setSaving(true);
    setError(null);
    try {
      await saveMood({
        mood,
        note: note.trim(),
        tags,
        loggedOn: dateKey,
        loggedAt: combineDateTime(dateKey, time),
      });
      closeEntry();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(
        msg.toLowerCase().includes("column") || msg.includes("PGRST")
          ? tr("Database missing a column — run the migration in db/supabase.sql, then retry.")
          : msg,
      );
    } finally {
      setSaving(false);
    }
  };

  const active = MOOD_PRESETS.find((m) => m.value === mood)!;

  return (
    <div className="space-y-6">
      <div>
        <div className="label mb-3">{tr("How was the day?")}</div>
        <div className="flex items-center justify-between gap-2">
          {MOOD_PRESETS.map((m) => {
            const on = mood === m.value;
            return (
              <button
                key={m.value}
                onClick={() => setMood(m.value)}
                aria-label={moodName(m)}
                aria-pressed={on}
                className={cn(
                  "flex h-20 min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border transition-colors duration-200",
                  on ? "font-semibold" : "border-line text-ink/40 hover:bg-ink/[0.03] hover:text-ink/70",
                )}
                style={
                  on
                    ? {
                        borderColor: withAlpha(m.color, 0.5),
                        backgroundColor: withAlpha(m.color, 0.1),
                        boxShadow: `0 0 26px -10px ${m.color}`,
                        color: tintText(m.color),
                      }
                    : undefined
                }
              >
                <MoodIcon mood={m.value} muted={!on} className="h-7 w-7" strokeWidth={1.75} />
                <span className="text-xs font-medium">{moodName(m)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="label mb-2">{tr("What was it about? · optional")}</div>
        <div className="flex flex-wrap gap-2">
          {MOOD_TAGS.map((t) => {
            const on = tags.includes(t);
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggleTag(t)}
                aria-pressed={on}
                className={cn(
                  "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-150",
                  on
                    ? "border-amber/50 bg-amber/15 text-amber"
                    : "border-line text-ink/55 hover:bg-ink/[0.04] hover:text-ink/80",
                )}
              >
                {tr(`${t}|tag`)}
              </button>
            );
          })}
        </div>
      </div>

      <TimeField value={time} onChange={setTime} />

      <div>
        <div className="label mb-2">{tr("Note · optional")}</div>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          placeholder={tr("What shaped the mood right now?")}
          maxLength={LIMITS.note}
          aria-label={tr("Mood note")}
          className="w-full resize-none rounded-xl border border-line bg-ink/[0.02] p-3 text-sm text-ink outline-hidden focus:border-amber/50"
        />
      </div>

      {dayMoods.length > 0 && (
        <div>
          <div className="label mb-2">{tr("Already logged today · {n}", { n: dayMoods.length })}</div>
          <div className="flex flex-wrap gap-2">
            {dayMoods.map((m) => (
              <span
                key={m.id}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink/[0.02] px-2.5 py-1 text-xs text-ink/60"
              >
                <MoodIcon mood={m.mood} className="h-3.5 w-3.5" />
                {new Date(m.loggedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-ink/35">
            {tr("Multiple moods per day are kept — the day shows their average.")}{" "}
            <Link href="/app/moods" onClick={closeEntry} className="text-amber underline-offset-2 hover:underline">
              {tr("Edit or delete them in Mood log →")}
            </Link>
          </p>
        </div>
      )}

      {error && (
        <p className="rounded-xl border border-expense/30 bg-expense/10 px-3 py-2 text-xs text-expense">
          {error}
        </p>
      )}

      <button
        onClick={submit}
        disabled={saving}
        className="min-h-[48px] w-full cursor-pointer rounded-xl border text-sm font-semibold transition-all duration-200 active:scale-[0.99] disabled:opacity-40"
        style={{
          borderColor: withAlpha(active.color, 0.4),
          backgroundColor: withAlpha(active.color, 0.12),
          color: tintText(active.color),
        }}
      >
        {tr("Save mood")}
      </button>
    </div>
  );
}

/* --------------------------------------------------------------- Saving tab */

function SavingForm({ dateKey }: { dateKey: string }) {
  const { addMoney, closeEntry, transactions, vaultMode } = useAppData();
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [time, setTime] = useState(nowTime);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Vault Mode folds all income/expense into the savings pool.
  const added = transactions
    .filter((t) => t.kind === "saving" || (vaultMode && t.kind === "income"))
    .reduce((s, t) => s + t.amount, 0);
  const broken = transactions
    .filter(
      (t) =>
        (t.kind === "expense" && t.categoryName === "Break saving") ||
        (vaultMode && t.kind === "expense" && t.categoryName !== "Break saving"),
    )
    .reduce((s, t) => s + t.amount, 0);
  const total = added - broken;

  const value = parseFloat(amount);
  const valid = value > 0;

  const submit = async () => {
    if (!valid || saving) return;
    setSaving(true);
    setError(null);
    try {
      await addMoney({
        kind: "saving",
        amount: Math.round(value * 100) / 100,
        categoryId: null,
        categoryName: "Saving",
        place: "",
        note: note.trim(),
        occurredOn: dateKey,
        occurredAt: combineDateTime(dateKey, time),
      });
      closeEntry();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(
        msg.toLowerCase().includes("constraint") ||
          msg.toLowerCase().includes("column") ||
          msg.includes("PGRST")
          ? tr("Database hasn't been migrated for savings yet — run the latest db/supabase.sql, then retry.")
          : msg,
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Total savings tile */}
      <div className="rounded-2xl border border-line bg-ink/[0.02] p-5 text-center">
        <div className="label">{tr("Total savings")}</div>
        <div className="mt-1 font-mono text-3xl font-semibold tabular text-saving">{formatCurrency(total)}</div>
        <div className="mt-2 font-mono text-xs text-ink/40">{tr("{amount} added · {amount2} broken", { amount: formatCurrency(added), amount2: formatCurrency(broken) })}</div>
      </div>

      {/* Amount */}
      <div>
        <div className="label mb-2">{tr("Add to savings")}</div>
        <div className="flex items-center gap-3 rounded-xl border border-line bg-ink/[0.02] px-4 py-3 focus-within:border-saving/50">
          <span className="font-mono text-2xl text-ink/40">{currencySymbol()}</span>
          <input
            autoFocus
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
            placeholder="0"
            aria-label={tr("Saving amount")}
            className="w-full bg-transparent font-mono text-3xl font-semibold tabular text-ink outline-hidden"
          />
        </div>
      </div>

      <TimeField value={time} onChange={setTime} />

      <div>
        <div className="label mb-2">{tr("Note · optional")}</div>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={tr("What is this saving for?")}
          maxLength={LIMITS.note}
          aria-label={tr("Saving note")}
          className="min-h-[44px] w-full rounded-xl border border-line bg-ink/[0.02] px-3 text-sm text-ink outline-hidden focus:border-saving/50"
        />
      </div>

      <p className="rounded-xl border border-line bg-ink/[0.02] px-3 py-2 text-xs text-ink/45">
        {tr("Tip: pick the ")}
        <span className="text-saving">{tr("Break saving")}</span>
        {tr(" category on the Money tab to pull from this pool.")}
      </p>

      {error && (
        <p className="rounded-xl border border-expense/30 bg-expense/10 px-3 py-2 text-xs text-expense">
          {error}
        </p>
      )}

      <button
        onClick={submit}
        disabled={!valid || saving}
        className="min-h-[48px] w-full cursor-pointer rounded-xl border border-saving/40 bg-saving/15 text-sm font-semibold text-saving transition-all duration-200 hover:bg-saving/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {tr("Save saving")}
      </button>
    </div>
  );
}
