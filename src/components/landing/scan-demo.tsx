"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, ScanLine } from "lucide-react";
import { useLandingLang } from "@/components/landing/landing-lang";
import { digits, tr } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// The landing's "scan a memo": a sample grocery memo (Bengali, as the app reads it) and the
// entries Catalyst finds in it. It rests on the finished result, so it reads with scripting
// off; the button replays the scan once per press. Sample data, nothing is uploaded.

const MEMO = [
  { text: "চাল ৫ কেজি", price: "৪৫০" },
  { text: "ডিম ১ ডজন", price: "১৪০" },
  { text: "সয়াবিন তেল ১ লিটার", price: "১৯০" },
];
const PRICES = [450, 140, 190];
const TOTAL = PRICES.reduce((s, p) => s + p, 0);

export function ScanDemo() {
  useLandingLang(); // re-render when the language changes
  const [scanning, setScanning] = useState(false);
  const [found, setFound] = useState(PRICES.length);
  const [played, setPlayed] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  const replay = () => {
    if (scanning) return;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFound(PRICES.length);
      return;
    }
    setPlayed(true);
    setScanning(true);
    setFound(0);
    PRICES.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setFound(i + 1), 650 + i * 420));
    });
    timers.current.push(window.setTimeout(() => setScanning(false), 650 + PRICES.length * 420 + 250));
  };

  // What Catalyst found, built at render so each name follows the language.
  const foundItems = [tr("Rice, 5 kg"), tr("Eggs, 1 dozen"), tr("Soybean oil, 1 litre")].map((name, i) => ({ name, price: PRICES[i] }));
  const taka = (n: number) => `৳${digits(String(n))}`;

  return (
    <div className="tile tile-coral grid gap-8 rounded-[2rem] p-5 sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10 lg:p-10">
      <div className="flex flex-col justify-center">
        <h2 className="lp-head font-display text-4xl font-semibold leading-tight tracking-[-0.015em] sm:text-5xl">{tr("Snap the memo, skip the typing.")}</h2>
        <p className="mt-4 max-w-md text-lg opacity-85">
          {tr("A grocery memo, a bKash screenshot or a page of notes. Catalyst reads the lines, and you check them before anything is saved.")}
        </p>
        <ul className="mt-6 space-y-2.5 text-base">
          {[tr("Reads Bengali and English, printed or handwritten"), tr("Picks the wallet from the image"), tr("Nothing is saved until you check it")].map((t) => (
            <li key={t} className="flex items-start gap-2.5">
              <Check className="mt-1 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={replay}
          aria-disabled={scanning}
          className="lp-chip mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-white/80 px-6 text-base font-semibold shadow-card"
        >
          <ScanLine className="h-5 w-5" aria-hidden />
          {scanning ? tr("Reading the memo…") : played ? tr("Scan the sample again") : tr("Scan the sample")}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {/* The memo on the counter. */}
        <div className="relative flex flex-col overflow-hidden rounded-2xl bg-white p-4 text-ink shadow-card" aria-label={tr("Sample memo")}>
          <div lang="bn" className="text-center">
            <div className="font-display text-lg font-semibold">মুদি দোকান</div>
            <div className="text-sm text-ink/70">ক্যাশ মেমো</div>
          </div>
          <ul lang="bn" className="mt-4">
            {MEMO.map((m, i) => (
              <li
                key={m.text}
                className={cn(
                  "lp-read flex items-center justify-between gap-3 border-b border-dashed border-ink/20 px-1 py-2.5",
                  scanning && found > i && "bg-ink/[0.07]",
                )}
              >
                <span>{m.text}</span>
                <span className="font-display font-semibold tabular">{m.price}</span>
              </li>
            ))}
            <li className="flex items-center justify-between gap-3 px-1 pt-3 font-semibold">
              <span>মোট</span>
              <span className="font-display tabular">৭৮০</span>
            </li>
          </ul>
          {scanning && (
            <div aria-hidden className="lp-sweep pointer-events-none absolute inset-0 border-b-2 border-ink/70">
              <span className="absolute inset-x-0 bottom-0 h-14 bg-ink/[0.07]" />
            </div>
          )}
          <p className="mt-auto pt-4 text-center text-xs text-ink/60">{tr("Sample memo")}</p>
        </div>

        {/* What Catalyst found. */}
        <div className="flex flex-col rounded-2xl bg-white/80 p-4 text-ink shadow-card">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold">{tr("Found in the memo")}</h3>
          </div>
          <p aria-live="polite" className="mt-1 text-sm text-ink/70">
            {scanning ? tr("Reading…") : tr("{n} entries found. Check them, then save.", { n: found })}
          </p>
          <ul className="mt-3 flex-1 space-y-2">
            {foundItems.map((f, i) =>
              found > i ? (
                <li
                  key={i}
                  className={cn("flex items-center gap-3 border-b border-ink/10 py-2.5", played && "lp-pop")}
                  style={{ "--d": "0ms" } as CSSProperties}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-income text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{f.name}</span>
                    <span className="block text-xs text-ink/70">
                      {tr("Food")}, {tr("Cash")}
                    </span>
                  </span>
                  <span className="font-display font-semibold tabular text-expense">−{taka(f.price)}</span>
                </li>
              ) : (
                <li key={i} aria-hidden className="h-[3.4rem] border-b border-dashed border-ink/20" />
              ),
            )}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-sm">
            <span className="text-ink/70">{tr("Total")}</span>
            <span className="font-display text-lg font-semibold tabular">{found === PRICES.length ? taka(TOTAL) : "…"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
