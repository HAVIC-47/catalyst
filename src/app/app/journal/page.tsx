"use client";

import { PageMark } from "@/components/layout/page-mark";
import { useState } from "react";
import { parseISO } from "date-fns";
import { Plus, Trash2, Check, X, NotebookPen } from "lucide-react";
import { useAppData } from "@/hooks/use-app-data";
import { MOOD_PRESETS, moodPreset, moodName } from "@/types";
import { cn, toDateKey, fmt, vivid, withAlpha } from "@/lib/utils";
import { MoodIcon } from "@/components/ui/mood-icon";
import { LIMITS } from "@/lib/limits";
import { AiInsights } from "@/components/ai/ai-insights";
import { tr } from "@/lib/i18n";

const ACT_COLORS = ["#3D80BC", "#2E8159", "#7A4E86", "#C06A33", "#CB453B", "#8E5B6E", "#B59A3C"];

export default function JournalPage() {
  const {
    journal,
    activities,
    activityLogs,
    createJournal,
    removeJournal,
    createActivity,
    removeActivity,
    toggleActivity,
    loading,
  } = useAppData();

  const today = toDateKey(new Date());
  const doneToday = new Set(
    activityLogs.filter((l) => l.loggedOn === today).map((l) => l.activityId),
  );

  // journal form
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [mood, setMood] = useState<number | null>(null);

  // activity add
  const [actName, setActName] = useState("");

  const saveEntry = async () => {
    if (!title.trim() && !body.trim()) return;
    await createJournal({ entryOn: today, mood, title: title.trim(), body: body.trim() });
    setTitle("");
    setBody("");
    setMood(null);
  };

  const addActivity = async () => {
    const n = actName.trim();
    if (!n) return;
    await createActivity({ name: n, color: ACT_COLORS[activities.length % ACT_COLORS.length], sort: activities.length });
    setActName("");
  };

  return (
    <div className="mx-auto max-w-[90rem] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pt-7">
      <div className="mb-6">
        <h1 className="flex items-center gap-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"><PageMark icon={NotebookPen} />{tr("Journal")}</h1>
        <p className="mt-1 text-sm text-ink/60">{fmt(new Date(), "EEEE, MMM d")}</p>
      </div>

      <AiInsights topics={["journal", "mood"]} />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* entry composer + history */}
        <div className="space-y-6">
          <div className="card p-5">
            <div className="label mb-3">{tr("New entry · today")}</div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={tr("Title")}
              maxLength={LIMITS.title}
              aria-label={tr("Entry title")}
              className="mb-2 w-full rounded-xl border border-line bg-ink/[0.02] px-3 py-2.5 text-sm text-ink outline-hidden focus:border-amber/50"
            />
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              placeholder={tr("How did the day go? What happened?")}
              maxLength={LIMITS.body}
              aria-label={tr("Entry body")}
              className="w-full resize-none rounded-xl border border-line bg-ink/[0.02] p-3 text-sm text-ink outline-hidden focus:border-amber/50"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {MOOD_PRESETS.map((m) => {
                  const on = mood === m.value;
                  return (
                    <button
                      key={m.value}
                      onClick={() => setMood(on ? null : m.value)}
                      aria-label={moodName(m)}
                      aria-pressed={on}
                      title={moodName(m)}
                      className={cn(
                        "flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors duration-200",
                        on ? "" : "border-line text-ink/40 hover:bg-ink/[0.03] hover:text-ink/70",
                      )}
                      style={
                        on
                          ? { borderColor: withAlpha(m.color, 0.5), backgroundColor: withAlpha(m.color, 0.1), boxShadow: `0 0 18px -8px ${m.color}` }
                          : undefined
                      }
                    >
                      <MoodIcon mood={m.value} muted={!on} className="h-5 w-5" strokeWidth={1.75} />
                    </button>
                  );
                })}
              </div>
              <button
                onClick={saveEntry}
                disabled={!title.trim() && !body.trim()}
                className="entry-btn min-h-[42px] cursor-pointer rounded-xl px-5 text-sm font-semibold text-paper disabled:opacity-40"
              >
                {tr("Save entry")}
              </button>
            </div>
          </div>

          {!loading && journal.length === 0 && (
            <div className="card px-6 py-12 text-center text-sm text-ink/40">
              {tr("No journal entries yet. Write your first above.")}
            </div>
          )}

          <div className="space-y-3">
            {journal.map((j) => {
              const p = j.mood ? moodPreset(j.mood) : null;
              return (
                <div key={j.id} className="card group p-5">
                  <div className="mb-1 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {p && (
                        <span title={moodName(p)} className="flex shrink-0">
                          <MoodIcon mood={p.value} className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                      )}
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {j.title || tr("Untitled")}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-ink/35">
                        {fmt(parseISO(j.entryOn), "MMM d, yyyy")}
                      </span>
                      <button
                        onClick={() => removeJournal(j.id)}
                        aria-label={tr("Delete entry")}
                        className="cursor-pointer text-ink/0 transition-colors group-hover:text-ink/30 hover:text-expense!"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                  </div>
                  {j.body && <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink/65">{j.body}</p>}
                </div>
              );
            })}
          </div>
        </div>

        {/* custom activities */}
        <div className="card h-fit p-5">
          <div className="label mb-3">{tr("Today's activities")}</div>
          <p className="mb-4 text-xs text-ink/40">
            {tr("Track custom daily-life habits. Tap to mark done for today.")}
          </p>

          <div className="mb-4 space-y-2">
            {activities.map((a) => {
              const on = doneToday.has(a.id);
              return (
                <div key={a.id} className="group flex items-center gap-2">
                  <button
                    onClick={() => toggleActivity(a.id, today)}
                    className={cn(
                      "flex min-h-[40px] flex-1 cursor-pointer items-center gap-2.5 rounded-xl border px-3 text-sm transition-colors",
                      on ? "border-amber bg-amber/15 text-ink" : "border-line text-ink/65 hover:bg-ink/[0.03]",
                    )}
                  >
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-md border"
                      style={{
                        borderColor: on ? a.color : "rgb(var(--c-ink) / 0.2)",
                        backgroundColor: on ? withAlpha(vivid(a.color), 0.2) : "transparent",
                        color: a.color,
                      }}
                    >
                      {on && <Check className="h-3.5 w-3.5" aria-hidden strokeWidth={3} />}
                    </span>
                    {a.name}
                  </button>
                  <button
                    onClick={() => removeActivity(a.id)}
                    aria-label={tr("Remove {name}", { name: a.name })}
                    className="cursor-pointer text-ink/0 transition-colors group-hover:text-ink/30 hover:text-expense!"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              );
            })}
            {activities.length === 0 && (
              <p className="text-xs text-ink/30">{tr("No activities yet. Add one below.")}</p>
            )}
          </div>

          <div className="flex items-center gap-2 border-t border-line pt-4">
            <input
              value={actName}
              onChange={(e) => setActName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addActivity()}
              placeholder={tr("e.g. Workout, Read, Sleep 8h")}
              maxLength={LIMITS.name}
              aria-label={tr("New activity")}
              className="min-h-[40px] flex-1 rounded-lg border border-line bg-ink/[0.02] px-3 text-sm text-ink outline-hidden focus:border-amber/50"
            />
            <button
              onClick={addActivity}
              disabled={!actName.trim()}
              aria-label={tr("Add activity")}
              className="entry-btn flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-paper disabled:opacity-40"
            >
              <Plus className="h-4 w-4" aria-hidden strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
