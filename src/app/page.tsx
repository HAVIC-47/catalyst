import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, Check, ChevronDown } from "lucide-react";
import "@/components/landing/landing.css";
import { LandingNav } from "@/components/landing/landing-nav";
import { HeroPhone } from "@/components/landing/hero-phone";
import { SampleTrend } from "@/components/landing/sample-month";
import { TaglineReveal } from "@/components/landing/tagline-reveal";
import { FAQ } from "@/components/landing/faq-data";
import { MoodIcon } from "@/components/ui/mood-icon";
import { Logo } from "@/components/ui/logo";
import { SITE_ALT_NAMES, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

// Public landing: the proxy allows it for anyone, signed in or not. One hue per idea:
// deep indigo for the money, coral for the action, pastel tiles for each feature.
const rise = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

// Structured data: tells search engines the site is called Catalyst (and what else
// people call it), that it is a free finance app for the web and Android, and which
// logo is its own. The site name Google shows comes from the WebSite entry.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: SITE_ALT_NAMES,
      description: SITE_DESCRIPTION,
      inLanguage: ["en", "bn"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/brand/mark-light.png`,
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      alternateName: SITE_ALT_NAMES[0],
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web, Android",
      inLanguage: ["en", "bn"],
      featureList: [
        "Money and mood tracker: log each day's spending with how the day felt",
        "Daily expense and income tracker with categories",
        "Wallets for cash, bKash, Nagad and bank",
        "Dhar and baki (money lent and borrowed) with payback reminders",
        "Budgets, savings goals, bills and recurring payments",
        "Zakat calculator",
        "Scan a memo or receipt to add entries",
        "Mood journal",
        "English and Bangla",
      ],
      keywords: SITE_KEYWORDS.join(", "),
      offers: { "@type": "Offer", price: "0", priceCurrency: "BDT" },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

export default function LandingPage() {
  return (
    <div className="min-h-dvh">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <LandingNav />
      <main>
        {/* Hero: the promise and one action on the left, the app's one daily moment on a
            phone on the right. No sample figures, no charts, no calendar. */}
        <section className="mx-auto grid min-h-[calc(100dvh-5rem)] max-w-7xl items-center gap-12 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:pb-24 lg:pt-6 xl:px-10">
          <div>
            <h1 className="lp-head font-display text-[clamp(3.75rem,8.6vw,8.5rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-ink [font-stretch:88%]">
              {/* The brand and what it is, inside the h1 so search engines read the page as
                  "Catalyst, money and mood tracker" and not only the slogan. */}
              <span
                className="lp-rise mb-6 block font-sans text-base font-semibold leading-normal tracking-normal text-ink/70 [font-stretch:100%] sm:text-lg"
                style={rise(0)}
              >
                Catalyst · money and mood tracker
              </span>
              <span className="lp-line">
                <span style={rise(0)}>Your money</span>
              </span>{" "}
              <span className="lp-line">
                <span style={rise(110)}>has moods.</span>
              </span>
            </h1>
            <p className="lp-rise mt-8 max-w-md text-xl text-ink/70 sm:text-2xl" style={rise(260)}>
              Log every taka with the mood behind it.
            </p>
            <div className="lp-rise mt-9 flex flex-wrap items-center gap-3" style={rise(340)}>
              <Link href="/signup?from=landing" className="entry-btn inline-flex min-h-13 items-center gap-2 rounded-full px-7 text-base font-semibold">
                Start free
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/login?from=landing"
                className="inline-flex min-h-13 items-center rounded-full px-5 text-base font-medium text-ink/80 transition-colors hover:text-ink"
              >
                Log in
              </Link>
            </div>
            <ul className="lp-rise mt-10 flex flex-wrap gap-x-6 gap-y-2 text-base text-ink/70" style={rise(420)}>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-income" aria-hidden strokeWidth={2.5} />
                English and বাংলা
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-income" aria-hidden strokeWidth={2.5} />
                Web and Android
              </li>
            </ul>
          </div>
          <HeroPhone />
        </section>

        {/* How it works: a real sequence, three hues. */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
          <h2 className="lp-head max-w-xl font-display text-4xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-5xl">
            Three taps, once a day.
          </h2>
          <ol className="mt-10 grid gap-3 md:grid-cols-3">
            <li className="tile tile-coral lp-lift flex min-h-64 flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="font-display text-sm font-semibold opacity-70">1</div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.015em]">Log the amount</h3>
                <p className="mt-1 text-base opacity-80">Pick a category and a wallet.</p>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/70 px-4 py-3">
                <span className="text-sm font-medium">Food</span>
                <span className="font-display text-2xl font-semibold">৳460</span>
              </div>
            </li>
            <li className="tile tile-magenta lp-lift flex min-h-64 flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="font-display text-sm font-semibold opacity-70">2</div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.015em]">Tap how it felt</h3>
                <p className="mt-1 text-base opacity-80">Five faces, one tap.</p>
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
                <div className="font-display text-sm font-semibold opacity-70">3</div>
                <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.015em]">See the pattern</h3>
                <p className="mt-1 text-base opacity-80">Mood over money, day by day.</p>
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
                <p className="mt-2 text-sm opacity-80">Colour is the mood, the bar is the spend.</p>
              </div>
            </li>
          </ol>
        </section>

        {/* Features: a bento in six hues. */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
          <h2 className="lp-head max-w-2xl font-display text-4xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-5xl">
            Built for how money moves here.
          </h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <div className="slate lp-lift flex flex-col rounded-3xl p-6 sm:col-span-2 lg:col-span-4 lg:row-span-2 lg:p-8">
              <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-4xl">Low days cost more. Now you can see it.</h3>
              <p className="mt-3 max-w-md text-base text-[rgb(var(--c-on-slate)/0.78)]">Mood laid over money for any week, month or year.</p>
              <div className="tile mt-8 flex-1 rounded-2xl bg-white p-4 sm:p-5">
                <SampleTrend />
              </div>
            </div>

            <div className="tile tile-teal lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">Dhar and baki</h3>
                <p className="mt-1 text-base opacity-80">Who owes whom, and a nudge when a payback is late.</p>
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2">
                  <span className="font-medium">You owe Nusrat</span>
                  <span className="font-display font-semibold text-expense">৳1,500 late</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2">
                  <span className="font-medium">Rafi owes you</span>
                  <span className="font-display font-semibold">৳2,000</span>
                </div>
              </div>
            </div>

            <div className="tile tile-coral lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">Scan a memo</h3>
                <p className="mt-1 text-base opacity-80">Photograph a receipt or your notes. Check, then save.</p>
              </div>
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-white/70 px-3 py-2.5 text-sm">
                <Camera className="h-5 w-5 shrink-0" aria-hidden />
                <span className="font-medium">3 entries found</span>
                <Check className="ml-auto h-4 w-4" strokeWidth={2.5} aria-hidden />
              </div>
            </div>

            <div className="tile tile-sky lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">Every wallet</h3>
                <p className="mt-1 text-base opacity-80">bKash, Nagad, cash and bank, each with its balance.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-sm font-medium">
                {[
                  ["bKash", "#E2136E"],
                  ["Nagad", "#F26522"],
                  ["Cash", "#16A34A"],
                  ["Bank", "#2563EB"],
                ].map(([n, c]) => (
                  <span key={n} className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} aria-hidden />
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <div className="tile tile-magenta lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">English and বাংলা</h3>
                <p className="mt-1 text-base opacity-80">The whole app in either language, with taka by default.</p>
              </div>
              <div className="mt-6 font-display text-5xl font-semibold leading-none">৳ বাংলা</div>
            </div>

            <div className="tile tile-green lp-lift flex flex-col justify-between rounded-3xl p-6 lg:col-span-2">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">Web and Android</h3>
                <p className="mt-1 text-base opacity-80">One account on both, so an entry on your phone is here too.</p>
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2">
                  <span className="rounded-md bg-ink px-1.5 py-0.5 text-xs font-semibold text-white">Phone</span>
                  <span className="font-medium">Lunch ৳260</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2">
                  <span className="rounded-md bg-ink px-1.5 py-0.5 text-xs font-semibold text-white">Web</span>
                  <span className="font-medium">Lunch ৳260</span>
                  <Check className="ml-auto h-4 w-4" strokeWidth={2.5} aria-hidden />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The one scroll reveal. */}
        <section className="border-y border-line">
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:py-28">
            <TaglineReveal
              className="font-display text-4xl font-semibold leading-tight tracking-[-0.015em] sm:text-6xl"
              text="Amount, mood, done. Three taps a day, and the pattern shows up on its own."
            />
          </div>
        </section>

        {/* Close. */}
        {/* Questions people ask before they start, in plain words. Native <details>, so
            it works without script; the answers are in the page for search engines too. */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-4 pt-20 sm:px-6 lg:pt-28">
          <h2 className="lp-head font-display text-4xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-5xl">
            Questions about Catalyst
          </h2>
          <div className="mt-10 divide-y divide-line rounded-3xl bg-card shadow-card">
            {FAQ.map(({ q, a, link, lang }) => (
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
                      .
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="slate flex flex-col items-start gap-8 rounded-[2rem] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="lp-head font-display text-4xl font-semibold tracking-[-0.015em] sm:text-6xl">Start with today.</h2>
              <p className="mt-3 text-lg text-[rgb(var(--c-on-slate)/0.78)]">Catalyst Hishab is free to use. Your entries stay in your own account.</p>
            </div>
            <Link href="/signup?from=landing" className="entry-btn inline-flex min-h-14 shrink-0 items-center gap-2 rounded-full px-8 text-lg font-semibold">
              Start free
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-6">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Logo size={26} />
              <span className="font-display text-lg font-semibold tracking-[-0.015em] text-ink">Catalyst</span>
            </Link>
            <p className="mt-2 max-w-sm text-sm text-ink/65">Catalyst Hishab: a free money and mood tracker for the web and Android, in English and বাংলা.</p>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink/65">
            <Link href="/privacy" className="hover:text-ink">Privacy</Link>
            <Link href="/terms" className="hover:text-ink">Terms</Link>
            <Link href="/delete-account" className="hover:text-ink">Delete your account</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
