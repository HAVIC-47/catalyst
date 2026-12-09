"use client";

import Link from "next/link";
import { Banknote, Camera, Check, ChevronDown, Flame, Info, Landmark, Minus, ShieldCheck, Smartphone, Smile } from "lucide-react";
import { HeroPhone } from "@/components/landing/hero-phone";
import { SampleTrend } from "@/components/landing/sample-month";
import { TaglineReveal } from "@/components/landing/tagline-reveal";
import { TryDay } from "@/components/landing/try-day";
import { ScanDemo } from "@/components/landing/scan-demo";
import { faq } from "@/components/landing/faq-data";
import { useLandingLang } from "@/components/landing/landing-lang";
import { MoodIcon } from "@/components/ui/mood-icon";
import { Logo } from "@/components/ui/logo";
import { digits, isBangla, tr } from "@/lib/i18n";

// The landing's page body: hero to footer. It is a client component only so every string
// can go through tr() and follow the nav's language button; it still renders on the server,
// in English, so the HTML search engines read is complete. Section order: promise, how,
// what, try it, scan it, insights, one scroll reveal, why Catalyst, questions, close.
// Every figure below the hero is labelled sample data.
const rise = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const taka = (n: string) => `৳${digits(n)}`;

// Without and with, five pairs. Each is a real thing the app does.
const why = (): { without: string; withIt: string }[] => [
  { without: tr("Notes app and memory"), withIt: tr("Every taka logged in three taps") },
  { without: tr("Totals with no story"), withIt: tr("Every day keeps the mood it was spent in") },
  { without: tr("Memos lost in a drawer"), withIt: tr("Photograph a memo, check it, save it") },
  { without: tr("Who owes whom, forgotten"), withIt: tr("Dhar and baki, with a nudge when late") },
  { without: tr("English only finance apps"), withIt: tr("Taka, bKash, Nagad and বাংলা from day one") },
];

const wallets = () => [
  { name: tr("Cash"), icon: Banknote },
  { name: tr("bKash"), icon: Smartphone },
  { name: tr("Nagad"), icon: Smartphone },
  { name: tr("Bank"), icon: Landmark },
];

export function LandingBody() {
  useLandingLang(); // re-render when the language changes
  const year = digits("2026");

  return (
    <>
      <main>
        {/* Hero: the promise and one action on the left, the app's one daily moment on a
            phone on the right. No sample figures, no charts, no calendar. */}
        <section className="mx-auto grid min-h-[calc(100dvh-5rem)] max-w-6xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 lg:pb-20 lg:pt-4">
          <div>
            <h1 className="lp-head font-display text-[clamp(3.25rem,7.4vw,5.75rem)] font-semibold leading-[0.96] tracking-[-0.02em] text-ink [font-stretch:90%]">
              {/* The brand and what it is, read by search engines and screen readers, so the
                  page is "Catalyst, money and mood tracker" and not only the slogan. */}
              <span className="sr-only">{tr("Catalyst, money and mood tracker:")} </span>
              <span className="lp-line">
                <span style={rise(0)}>{tr("Your money")}</span>
              </span>{" "}
              <span className="lp-line">
                <span style={rise(110)}>{tr("has moods.")}</span>
              </span>
            </h1>
            <p className="lp-rise mt-7 max-w-md text-xl text-ink/70 sm:text-2xl" style={rise(260)}>
              {tr("Log every taka with the mood behind it.")}
            </p>
            <div className="lp-rise mt-9 flex flex-wrap items-center gap-3" style={rise(340)}>
              <Link href="/signup?from=landing" className="entry-btn inline-flex min-h-13 items-center rounded-full px-7 text-base font-semibold">
                {tr("Start free")}
              </Link>
              <a href="#how" className="lp-lift inline-flex min-h-13 items-center rounded-full bg-card px-6 text-base font-semibold text-ink shadow-card">
                {tr("See how it works")}
              </a>
            </div>
            <ul className="lp-rise mt-9 flex flex-wrap gap-x-6 gap-y-2 text-base text-ink/70" style={rise(420)}>
              {[tr("Free, no credit card"), tr("bKash, Nagad and cash wallets"), tr("English and বাংলা")].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-income" aria-hidden strokeWidth={2.5} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroPhone />
        </section>

        {/* How it works: a real sequence, three hues. */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
          <h2 className="lp-head max-w-xl font-display text-4xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-5xl">
            {tr("Three taps, once a day.")}
          </h2>
          <ol className="mt-10 grid gap-3 md:grid-cols-3">
            <li className="tile tile-coral lp-lift flex min-h-64 flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="font-display text-sm font-semibold opacity-70">{tr("Step {n}", { n: 1 })}</div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.015em]">{tr("Log the amount")}</h3>
                <p className="mt-1 text-base opacity-80">{tr("Pick a category and a wallet.")}</p>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/70 px-4 py-3">
                <span className="text-sm font-medium">{tr("Food")}</span>
                <span className="font-display text-2xl font-semibold">{taka("460")}</span>
              </div>
            </li>
            <li className="tile tile-magenta lp-lift flex min-h-64 flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="font-display text-sm font-semibold opacity-70">{tr("Step {n}", { n: 2 })}</div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.015em]">{tr("Tap how it felt")}</h3>
                <p className="mt-1 text-base opacity-80">{tr("Five faces, one tap.")}</p>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((m) => (
                  <span
                    key={m}
                    className="flex h-11 flex-1 items-center justify-center rounded-full"
                    style={{ backgroundColor: `rgb(var(--mood-${m}))`, boxShadow: m === 4 ? "0 0 0 2px rgb(var(--c-ink))" : undefined }}
                  >
                    <MoodIcon mood={m} muted className="h-5 w-5 text-ink" strokeWidth={2.25} />
                  </span>
                ))}
              </div>
            </li>
            <li className="tile tile-teal lp-lift flex min-h-64 flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="font-display text-sm font-semibold opacity-70">{tr("Step {n}", { n: 3 })}</div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.015em]">{tr("See the pattern")}</h3>
                <p className="mt-1 text-base opacity-80">{tr("Mood over money, day by day.")}</p>
              </div>
              <div>
                <div className="flex h-16 items-end gap-1.5" aria-hidden>
                  {[
                    [3, 28], [2, 64], [1, 90], [4, 40], [5, 22], [3, 52], [2, 76],
                  ].map(([mood, h], i) => (
                    <span key={i} className="flex h-full flex-1 items-end rounded-md p-0.5" style={{ backgroundColor: `color-mix(in oklab, rgb(var(--mood-${mood})) 45%, white)` }}>
                      <span className="w-full rounded-sm bg-expense/70" style={{ height: `${h}%` }} />
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-sm opacity-80">{tr("Colour is the mood, the bar is the spend. Sample week.")}</p>
              </div>
            </li>
          </ol>
        </section>

        {/* Features: a bento, nine tools in the theme's hues and white cards. */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
          <h2 className="lp-head max-w-2xl font-display text-4xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-5xl">
            {tr("Built for how money moves here.")}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink/70">{tr("Nine tools in one place, and the same account on the web and on Android.")}</p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <div className="slate lp-lift flex flex-col rounded-3xl p-6 sm:col-span-2 lg:col-span-4 lg:row-span-2 lg:p-8">
              <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-4xl">{tr("Low days cost more, and now you can see it.")}</h3>
              <p className="mt-3 max-w-md text-base text-[rgb(var(--c-on-slate)/0.78)]">{tr("Mood laid over money for any week, month or year.")}</p>
              <div className="tile mt-8 flex-1 rounded-2xl bg-white p-4 sm:p-5">
                <SampleTrend />
              </div>
            </div>

            <div className="tile tile-teal lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">{tr("Dhar and baki")}</h3>
                <p className="mt-1 text-base opacity-80">{tr("Who owes whom, and a nudge when a payback is late.")}</p>
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2">
                  <span className="font-medium">{tr("You owe Nusrat")}</span>
                  <span className="font-display font-semibold text-expense">{tr("{amount} late", { amount: taka("1,500") })}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2">
                  <span className="font-medium">{tr("Rafi owes you")}</span>
                  <span className="font-display font-semibold">{taka("2,000")}</span>
                </div>
              </div>
            </div>

            <div className="tile tile-coral lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">{tr("Scan a memo")}</h3>
                <p className="mt-1 text-base opacity-80">{tr("Photograph a receipt or your notes. Check, then save.")}</p>
              </div>
              <a href="#scan" className="mt-6 flex items-center gap-3 rounded-xl bg-white/70 px-3 py-2.5 text-sm">
                <Camera className="h-5 w-5 shrink-0" aria-hidden />
                <span className="font-medium">{tr("{n} entries found", { n: 3 })}</span>
                <Check className="ml-auto h-4 w-4" strokeWidth={2.5} aria-hidden />
              </a>
            </div>

            <div className="tile tile-sky lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">{tr("Every wallet")}</h3>
                <p className="mt-1 text-base opacity-80">{tr("bKash, Nagad, cash and bank, each with its balance.")}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-sm font-medium">
                {wallets().map(({ name, icon: Icon }, i) => (
                  <span key={i} className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5">
                    <Icon className="h-4 w-4" aria-hidden />
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <div className="lp-lift flex flex-col justify-between rounded-3xl bg-card p-6 shadow-card lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink">{tr("Budgets that speak up")}</h3>
                <p className="mt-1 text-base text-ink/70">{tr("A monthly limit per category, with a nudge at 80% and again at 100%.")}</p>
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-ink">{tr("Food")}</span>
                  <span className="text-ink/70">{tr("{n}% used", { n: 80 })}</span>
                </div>
                <span className="mt-2 block h-2.5 overflow-hidden rounded-full bg-ink/10">
                  <span className="block h-full origin-left rounded-full bg-ink" style={{ transform: "scaleX(0.8)" }} />
                </span>
                <p className="mt-2 text-sm text-ink/70">{tr("Sample budget")}</p>
              </div>
            </div>

            <div className="tile tile-magenta lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">{tr("Bills that log themselves")}</h3>
                <p className="mt-1 text-base opacity-80">{tr("Tick a bill when you pay it. The expense is logged and the bill moves to its next date.")}</p>
              </div>
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-white/70 px-3 py-2.5 text-sm">
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{tr("Internet bill")}</span>
                  <span className="block opacity-80">{tr("Due in {n} days", { n: 2 })}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold">
                  <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                  {tr("Mark paid")}
                </span>
              </div>
            </div>

            <div className="lp-lift flex flex-col justify-between rounded-3xl bg-card p-6 shadow-card lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em] text-ink">{tr("Journal and streaks")}</h3>
                <p className="mt-1 text-base text-ink/70">{tr("A daily note with a mood, and a streak for every day you log.")}</p>
              </div>
              <div className="mt-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Flame className="h-4 w-4" aria-hidden />
                  {tr("{n} day streak", { n: 5 })}
                </div>
                <div className="mt-2 flex gap-1.5" aria-hidden>
                  {[3, 4, 2, 4, 5].map((m, i) => (
                    <span key={i} className="sky-tile flex h-9 flex-1 items-center justify-center rounded-lg" style={{ "--tile-mood": `var(--mood-${m})` } as React.CSSProperties}>
                      <MoodIcon mood={m} className="h-4 w-4" strokeWidth={2.25} />
                    </span>
                  ))}
                  {[0, 1].map((i) => (
                    <span key={i} className="h-9 flex-1 rounded-lg border border-dashed border-ink/25" />
                  ))}
                </div>
              </div>
            </div>

            <div className="tile tile-green lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">{tr("English and বাংলা")}</h3>
                <p className="mt-1 text-base opacity-80">{tr("The whole app in either language, with taka by default.")}</p>
              </div>
              <div className="mt-6 font-display text-5xl font-semibold leading-none">৳ বাংলা</div>
            </div>

            <div className="tile tile-sky lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">{tr("Web and Android")}</h3>
                <p className="mt-1 text-base opacity-80">{tr("One account on both, so an entry on your phone is here too.")}</p>
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2">
                  <span className="rounded-md bg-ink px-1.5 py-0.5 text-xs font-semibold text-white">{tr("Phone")}</span>
                  <span className="font-medium">{tr("Lunch")} {taka("260")}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2">
                  <span className="rounded-md bg-ink px-1.5 py-0.5 text-xs font-semibold text-white">{tr("Web")}</span>
                  <span className="font-medium">{tr("Lunch")} {taka("260")}</span>
                  <Check className="ml-auto h-4 w-4" strokeWidth={2.5} aria-hidden />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Try it: the entry's three controls, and the calendar day they paint. */}
        <section id="try" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
          <h2 className="lp-head max-w-3xl font-display text-4xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-5xl">
            {tr("Tap how it felt,")}
            <br className="hidden sm:block" /> {tr("and the day takes its colour.")}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink/70">{tr("Try a sample entry. Nothing here is saved.")}</p>
          <TryDay />
        </section>

        {/* Scan a memo. */}
        <section id="scan" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
          <ScanDemo />
        </section>

        {/* Insights: a near-black band, with one sample alert on a light card. */}
        <section id="insights" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
          <div className="slate grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12 lg:p-12">
            <div>
              <h2 className="lp-head font-display text-4xl font-semibold leading-tight tracking-[-0.015em] sm:text-5xl">{tr("What your days are telling you.")}</h2>
              <p className="mt-4 max-w-md text-lg text-[rgb(var(--c-on-slate)/0.78)]">{tr("Catalyst reads your own entries and says what it sees, in plain words.")}</p>
              <ul className="mt-8 space-y-5">
                {[
                  { icon: Smile, t: tr("Mood beside money"), d: tr("Every figure sits next to the mood it was spent in, so a pattern is easy to spot.") },
                  { icon: ShieldCheck, t: tr("Only your data"), d: tr("Insights come from your own entries, kept private to your account.") },
                  { icon: Info, t: tr("Says it can be wrong"), d: tr("AI summaries are marked as written by Gemini, and can be wrong.") },
                ].map(({ icon: Icon, t, d }) => (
                  <li key={t} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--c-on-slate)/0.1)]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-semibold">{t}</span>
                      <span className="mt-0.5 block text-base text-[rgb(var(--c-on-slate)/0.78)]">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="tile rounded-3xl bg-white p-5 shadow-card sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-ink/70">{tr("Mood and spend alert")}</span>
                <span className="text-sm text-ink/60">{tr("Sample")}</span>
              </div>
              <p className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em]">{tr("A low day, and more spent than usual.")}</p>
              <p className="mt-2 text-base text-ink/75">{tr("Today is about 1.5 times your usual spending. Worth a look, not a worry.")}</p>
              <div className="mt-5 text-sm font-medium text-ink/70">{tr("What it is based on")}</div>
              <ul className="mt-2 divide-y divide-ink/10">
                {[
                  { n: tr("Lunch"), v: `−${taka("260")}`, m: 2 },
                  { n: tr("Ride"), v: `−${taka("180")}`, m: 2 },
                  { n: tr("Snacks"), v: `−${taka("120")}`, m: 2 },
                ].map((r, i) => (
                  <li key={i} className="flex items-center gap-3 py-2.5">
                    <span className="sky-tile flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ "--tile-mood": `var(--mood-${r.m})` } as React.CSSProperties}>
                      <MoodIcon mood={r.m} className="h-4 w-4" strokeWidth={2.25} />
                    </span>
                    <span className="flex-1 font-medium">{r.n}</span>
                    <span className="font-display font-semibold tabular text-expense">{r.v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* The one scroll reveal. */}
        <section className="border-y border-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <TaglineReveal
              className="font-display text-4xl font-semibold leading-tight tracking-[-0.015em] sm:text-6xl"
              text={tr("Amount, mood, done. Three taps a day, and the pattern shows up on its own.")}
            />
          </div>
        </section>

        {/* Why Catalyst: five pairs, without and with. */}
        <section id="why" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
          <h2 className="lp-head flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-4xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-5xl">
            {tr("Why")}
            <Logo size={44} />
            Catalyst?
          </h2>
          <div className="mt-10 hidden grid-cols-2 gap-3 text-sm font-medium text-ink/70 md:grid">
            <div className="px-5">{tr("Without Catalyst")}</div>
            <div className="px-5 text-ink">{tr("With Catalyst")}</div>
          </div>
          <ul className="mt-3 space-y-3 md:mt-2">
            {why().map(({ without, withIt }, i) => (
              <li key={i} className="grid gap-2 md:grid-cols-2 md:gap-3">
                <div className="flex items-center gap-3 rounded-2xl border border-dashed border-ink/20 px-5 py-4 text-ink/70">
                  <Minus className="h-4 w-4 shrink-0" aria-hidden strokeWidth={2.5} />
                  <span>
                    <span className="block text-sm md:sr-only">{tr("Without Catalyst")}</span>
                    <span className="text-lg">{without}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-card px-5 py-4 text-ink shadow-card">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-income text-white dark:text-[rgb(var(--c-on-sky))]">
                    <Check className="h-3.5 w-3.5" aria-hidden strokeWidth={3} />
                  </span>
                  <span>
                    <span className="block text-sm text-ink/70 md:sr-only">{tr("With Catalyst")}</span>
                    <span className="font-display text-xl font-semibold">{withIt}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Questions people ask before they start, in plain words. Native <details>, so
            it works without script; the answers are in the page for search engines too. */}
        <section id="faq" className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-14 lg:pb-28">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="lp-head font-display text-4xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-5xl">{tr("Questions about Catalyst")}</h2>
            <p className="mt-4 max-w-sm text-lg text-ink/70">{tr("What people ask before they sign up.")}</p>
            <Link href="/signup?from=landing" className="entry-btn mt-7 inline-flex min-h-13 items-center rounded-full px-7 text-base font-semibold">
              {tr("Start free")}
            </Link>
          </div>
          <div className="divide-y divide-line rounded-3xl bg-card shadow-card">
            {faq().map(({ q, a, link, lang }) => (
              <details key={q} lang={lang} className="lp-faq px-5 sm:px-7">
                <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 py-4 font-display text-lg font-semibold text-ink sm:text-xl">
                  {q}
                  <ChevronDown className="lp-chev h-5 w-5 shrink-0 text-ink/60" aria-hidden />
                </summary>
                <p className="pb-5 text-base leading-relaxed text-ink/75 sm:text-lg">
                  {a}
                  {link && (
                    <>
                      {" "}
                      <Link href={link.href} className="font-medium text-ink underline">
                        {link.label}
                      </Link>
                      {isBangla() ? "।" : "."}
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Close. */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:pb-28">
          <div className="slate flex flex-col items-start gap-8 rounded-[2rem] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="lp-head font-display text-4xl font-semibold sm:text-6xl">{tr("Start with today.")}</h2>
              <p className="mt-3 max-w-md text-lg text-[rgb(var(--c-on-slate)/0.78)]">
                {tr("Catalyst Hishab is free to use, with no credit card. Your entries stay in your own account, and you can delete it any time.")}
              </p>
            </div>
            <Link href="/signup?from=landing" className="entry-btn inline-flex min-h-14 shrink-0 items-center rounded-full px-8 text-lg font-semibold">
              {tr("Create a free account")}
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Logo size={26} />
              <span className="font-display text-lg font-semibold tracking-[-0.015em] text-ink">Catalyst</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink/70">{tr("Catalyst Hishab: a free money and mood tracker for the web and Android, in English and বাংলা.")}</p>
          </div>
          <nav aria-label={tr("Product")} className="text-sm">
            <div className="font-medium text-ink">{tr("Product")}</div>
            <ul className="mt-3 space-y-2 text-ink/70">
              <li><a href="#features" className="hover:text-ink">{tr("Features")}</a></li>
              <li><a href="#how" className="hover:text-ink">{tr("How it works")}</a></li>
              <li><a href="#insights" className="hover:text-ink">{tr("Insights")}</a></li>
              <li><a href="#faq" className="hover:text-ink">{tr("FAQ")}</a></li>
            </ul>
          </nav>
          <nav aria-label={tr("Account")} className="text-sm">
            <div className="font-medium text-ink">{tr("Account")}</div>
            <ul className="mt-3 space-y-2 text-ink/70">
              <li><Link href="/login?from=landing" className="hover:text-ink">{tr("Log in")}</Link></li>
              <li><Link href="/signup?from=landing" className="hover:text-ink">{tr("Sign up")}</Link></li>
            </ul>
          </nav>
          <nav aria-label={tr("Legal")} className="text-sm">
            <div className="font-medium text-ink">{tr("Legal")}</div>
            <ul className="mt-3 space-y-2 text-ink/70">
              <li><Link href="/privacy" className="hover:text-ink">{tr("Privacy")}</Link></li>
              <li><Link href="/terms" className="hover:text-ink">{tr("Terms")}</Link></li>
              <li><Link href="/delete-account" className="hover:text-ink">{tr("Delete your account")}</Link></li>
            </ul>
          </nav>
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-8 text-sm text-ink/60 sm:px-6">© {year} Catalyst</div>
      </footer>
    </>
  );
}
