"use client";

// Mood log: every mood logged, day by day, newest first — change one (mood, what it
// was about, date, time, note) or delete it. The calendar, dashboard and AI follow.
import { PageMark } from "@/components/layout/page-mark";
import { useMemo, useState } from "react";
import { parseISO } from "date-fns";
import { Pencil, Plus, Smile, Trash2 } from "lucide-react";
import { useAppData } from "@/hooks/use-app-data";
import { MOOD_PRESETS, MOOD_TAGS, moodName, moodPreset, type MoodLog } from "@/types";
import { cn, combineDateTime, fmt, tintText, toDateKey, withAlpha } from "@/lib/utils";
import { MoodIcon } from "@/components/ui/mood-icon";
import { LIMITS } from "@/lib/limits";
import { tr, trn } from "@/lib/i18n";

const PAGE = 30; // days shown before "Show more"

const field =
  "min-h-[44px] w-full rounded-xl border border-line bg-ink/[0.02] px-3 text-sm text-ink outline-hidden focus:border-amber/50";

const message = (err: unknown) =>
  typeof err === "object" && err && "message" in err ? String((err as { message: unknown }).message) : tr("Something went wrong — try again.");

/** HH:mm of a timestamp, in local time. */
function localTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "12:00";
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function MoodLogPage() {
  const { moods, openEntry, loading } = useAppData();
  const [shown, setShown] = useState(PAGE);

  // One group per day, newest day first; inside a day, earliest first.
  const days = useMemo(() => {
    const m = new Map<string, MoodLog[]>();
    for (const x of moods) (m.get(x.loggedOn) ?? m.set(x.loggedOn, []).get(x.loggedOn)!).push(x);
    return [...m.entries()]
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([day, list]) => ({
        day,
        list: list.sort((a, b) => a.loggedAt.localeCompare(b.loggedAt)),
        avg: list.reduce((s, x) => s + x.mood, 0) / list.length,
      }));
  }, [moods]);

  return (
    <div className="mx-auto max-w-[90rem] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pt-7">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"><PageMark icon={Smile} />{tr("Mood log")}</h1>
          <p className="mt-1 text-sm text-ink/60">{trn(moods.length, "{n} entry", "{n} entries")}</p>
          <p className="mt-2 max-w-lg text-sm text-ink/60">{tr("Every mood you've logged. Tap the pencil to change one, or the bin to delete it.")}</p>
        </div>
        <button
          onClick={() => openEntry({ tab: "mood", date: toDateKey(new Date()) })}
          className="entry-btn inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-4 text-sm font-semibold text-paper shadow-entry"
        >
          <Plus className="h-4 w-4" aria-hidden strokeWidth={2.5} />
          {tr("Log mood")}
        </button>
      </div>

      {!loading && moods.length === 0 && (
        <div className="card px-6 py-16 text-center text-sm text-ink/40">
          <Smile className="mx-auto mb-3 h-6 w-6 text-ink/25" aria-hidden />
          {tr("No moods logged yet. Tap Log mood, or a calendar day's Mood tab.")}
        </div>
      )}

      <div className="space-y-4">
        {days.slice(0, shown).map(({ day, list, avg }) => {
          const p = moodPreset(Math.round(avg));
          return (
            <section key={day} className="card overflow-hidden" aria-label={fmt(parseISO(day), "EEEE, MMM d, yyyy")}>
              <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
                <span className="font-mono text-xs text-ink/45">{fmt(parseISO(day), "EEE · MMM d, yyyy")}</span>
                {list.length > 1 && (
                  <span className="inline-flex items-center gap-1.5 text-xs" style={{ color: tintText(p.color) }}>
                    <MoodIcon mood={p.value} className="h-3.5 w-3.5" />
                    {tr("Day average · {name}", { name: moodName(p) })}
                  </span>
                )}
              </div>
              <ul className="divide-y divide-line">
                {list.map((m) => (
                  <MoodRow key={m.id} mood={m} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {days.length > shown && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setShown((n) => n + PAGE)}
            className="hairline inline-flex min-h-[44px] cursor-pointer items-center rounded-xl px-5 text-sm text-ink/75 transition-colors hover:bg-ink/[0.04] hover:text-ink"
          >
            {tr("Show more")}
          </button>
        </div>
      )}
    </div>
  );
}

function MoodRow({ mood: m }: { mood: MoodLog }) {
  const { removeMood } = useAppData();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const p = moodPreset(m.mood);

  const remove = async () => {
    if (busy || !window.confirm(tr("Delete this mood?"))) return;
    setBusy(true);
    setError("");
    try {
      await removeMood(m.id);
    } catch (err) {
      setError(message(err));
      setBusy(false);
    }
  };

  return (
    <li className="px-5 py-3.5">
      <div className="flex items-start gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: withAlpha(p.color, 0.12) }}
        >
          <MoodIcon mood={m.mood} className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-sm font-medium" style={{ color: tintText(p.color) }}>{moodName(p)}</span>
            <span className="font-mono text-xs text-ink/40">{fmt(new Date(m.loggedAt), "h:mm a")}</span>
          </div>
          {m.tags.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {m.tags.map((t) => (
                <span key={t} className="rounded-full border border-line px-2 py-0.5 text-xs text-ink/60">
                  {tr(`${t}|tag`)}
                </span>
              ))}
            </div>
          )}
          {m.note && <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-ink/65">{m.note}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => setEditing((e) => !e)}
            aria-label={tr("Edit")}
            aria-expanded={editing}
            title={tr("Edit")}
            className="cursor-pointer rounded-lg p-1.5 text-ink/35 transition-colors hover:bg-ink/5 hover:text-amber"
          >
            <Pencil className="h-4 w-4" aria-hidden />
          </button>
          <button
            onClick={() => void remove()}
            disabled={busy}
            aria-label={tr("Delete")}
            title={tr("Delete")}
            className="cursor-pointer rounded-lg p-1.5 text-ink/35 transition-colors hover:bg-ink/5 hover:text-expense disabled:opacity-40"
          >
            <Trash2 className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
      {editing && <MoodEditor mood={m} onDone={() => setEditing(false)} />}
      {error && (
        <p className="mt-2 text-xs text-expense" role="alert">
          {error}
        </p>
      )}
    </li>
  );
}

function MoodEditor({ mood: m, onDone }: { mood: MoodLog; onDone: () => void }) {
  const { editMood } = useAppData();
  const [mood, setMood] = useState(m.mood);
  const [tags, setTags] = useState<string[]>(m.tags);
  const [date, setDate] = useState(m.loggedOn);
  const [time, setTime] = useState(() => localTime(m.loggedAt));
  const [note, setNote] = useState(m.note);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(date);
  // Tags it already had that aren't in today's list stay pickable.
  const tagList = [...MOOD_TAGS, ...m.tags.filter((t) => !(MOOD_TAGS as readonly string[]).includes(t))];

  const toggleTag = (t: string) => setTags((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const save = async () => {
    if (!valid || saving) return;
    setSaving(true);
    setError("");
    try {
      await editMood(m.id, { mood, tags, note: note.trim(), loggedOn: date, loggedAt: combineDateTime(date, time) });
      onDone();
    } catch (err) {
      setError(message(err));
      setSaving(false);
    }
  };

  return (
    <div className="mt-3 space-y-4 rounded-xl border border-line bg-ink/[0.02] p-3 sm:p-4">
      <div className="flex items-center justify-between gap-1.5">
        {MOOD_PRESETS.map((x) => {
          const on = mood === x.value;
          return (
            <button
              key={x.value}
              type="button"
              onClick={() => setMood(x.value)}
              aria-label={moodName(x)}
              aria-pressed={on}
              className={cn(
                "flex h-16 min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border transition-colors duration-200",
                on ? "font-semibold" : "border-line text-ink/40 hover:bg-ink/[0.03] hover:text-ink/70",
              )}
              style={
                on
                  ? { borderColor: withAlpha(x.color, 0.5), backgroundColor: withAlpha(x.color, 0.1), color: tintText(x.color) }
                  : undefined
              }
            >
              <MoodIcon mood={x.value} muted={!on} className="h-6 w-6" strokeWidth={1.75} />
              <span className="text-xs font-medium">{moodName(x)}</span>
            </button>
          );
        })}
      </div>

      <div>
        <div className="label mb-2">{tr("What was it about? · optional")}</div>
        <div className="flex flex-wrap gap-1.5">
          {tagList.map((t) => {
            const on = tags.includes(t);
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggleTag(t)}
                aria-pressed={on}
                className={cn(
                  "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-150",
                  on ? "border-amber/50 bg-amber/15 text-amber" : "border-line text-ink/55 hover:bg-ink/[0.04] hover:text-ink/80",
                )}
              >
                {tr(`${t}|tag`)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="label mb-1.5 block">{tr("Date")}</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label={tr("Date")} className={field} />
        </label>
        <label className="block">
          <span className="label mb-1.5 block">{tr("Time")}</span>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} aria-label={tr("Time")} className={field} />
        </label>
      </div>

      <label className="block">
        <span className="label mb-1.5 block">{tr("Note · optional")}</span>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          maxLength={LIMITS.note}
          placeholder={tr("What shaped the mood right now?")}
          aria-label={tr("Mood note")}
          className="w-full resize-none rounded-xl border border-line bg-ink/[0.02] p-3 text-sm text-ink outline-hidden focus:border-amber/50"
        />
      </label>

      {error && (
        <p className="text-xs text-expense" role="alert">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-2">
        <button onClick={onDone} className="min-h-[44px] cursor-pointer rounded-xl px-4 text-sm text-ink/60 hover:bg-ink/[0.04]">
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
