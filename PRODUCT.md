# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One person in Bangladesh tracking their own money and moods, mostly on a phone and sometimes on a desktop. They log spending, income, savings and a mood several times a week or daily, in taka (৳) by default, in English or বাংলা. They already live in bKash, Nagad, cash, lending to friends (dhar/baki) and monthly bills. Their job: understand the why behind their spending, especially the days a low mood quietly drains the wallet, and change it. A second Flutter Android app (separate repo) shares the same Supabase account and data.

## Product Purpose

Catalyst is a personal mood × money tracker. It logs spend, income, savings, wallets, dhar, bills, budgets, goals, a journal, and two boards (to-do, to buy), then shows where feelings and money collide: a month calendar tinted by mood with spend and income overlays, a dashboard with a mood-vs-cash-flow trend and Pearson correlation, a category × mood matrix, and AI summaries. Success is a user who logs in under three taps, sees their problem days without reading numbers, and spends differently next month.

## Positioning

Most money apps count taka; Catalyst also counts how the day felt while spending it. The mechanism a neighbouring finance app could not truthfully copy: every transaction can carry a mood, and every view (calendar, trend, matrix, AI recap) is computed from that pairing. Built for Bangladesh from day one: ৳, bKash/Nagad/cash wallets, dhar, Bangla throughout, free to run.

## Operating Context

- Daily quick-log: Ctrl/⌘+K palette on desktop, a centre "+" on the phone bottom bar (amount → mood → impulse toggle → tags).
- Photo workflows: memo/receipt scanner and list scanner (Gemini on the server) turn a photo or screenshot into reviewed entries or board tickets.
- Calendar is the home screen; the dashboard has one shared Day/Week/Month/Year selector driving every chart.
- Phone bottom bar: Calendar · Dashboard · + · Ledger · More (Journal, boards, wallets and the rest live in More).
- Sessions are short and frequent; the phone is the main device. The data is personal and private (RLS-scoped per user).

## Capabilities and Constraints

- Stack is fixed: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Recharts, Framer Motion, GSAP, @dnd-kit, lucide-react, Supabase auth + Postgres, deployed on Vercel at catalyst-hishab.vercel.app.
- Routes: `/` landing; `(auth)` = `/login`, `/signup`, `/forgot`, `/reset`; guarded app under `/app/*`: calendar (home), dashboard, transactions (ledger), budgets, goals, bills, wallets, dhar, journal, todo, shopping, settings, settings/about.
- Both light and dark themes ship, switched by a class on `<html>` set before first paint (no flash). All colour is CSS-variable tokens so charts follow.
- The app is bilingual: every string goes through `tr()`; Bangla needs Noto Sans/Serif Bengali, no synthesized italics, no letter-spacing, taller leading. Bengali digits and month names in Bangla mode.
- Moods are five levels, each with its own icon. Data tones are semantic: income, expense, saving, mood scale.
- Multi-currency display (৳ default); nothing is converted.
- Functions must not change in a redesign: routes, Supabase data layer, AI insights, scanners, drag-and-drop boards, quick-entry, reminders, account deletion.
- The logo mark (public/brand/mark-*.png) was not pinned and was kept unchanged in the 2026-11 web redesign; the name Catalyst stays.

## Brand Commitments

- Name: Catalyst (the Vercel URL says "hishab", Bangla for accounts/ledger).
- Both light and dark themes are kept.
- The user did not pin any visual direction; the current "Editorial Almanac" look (newsreader serif, terracotta/clay on bone paper or true black, paper grain, glows) is the incumbent and is the thing being replaced, not preserved.

## Evidence on Hand

- Screenshots of the current web app (landing, calendar, dashboard, entry, transactions, mobile, both themes) in `showcase/` plus `showcase/index.html`.
- Real feature set documented in README.md and `showcase/ABOUT.md`; the in-app About page lists everything the web does.
- No testimonials, user counts, press, or pricing exist; none may be invented. The product is free to run.

## Product Principles

- Pair every number with the feeling behind it: the mood × money link is the product, not a chart among charts.
- Reading without reading: problem days, overspent budgets and mood swings are legible by colour and shape before any figure is parsed.
- Logging must stay under three taps; nothing in the chrome may slow the daily entry.
- Honest, not preachy: describe patterns plainly, never shame the user for a spend.
- Bangla and English are equal citizens; layout must hold in both scripts and both currencies.

## Accessibility & Inclusion

- Text contrast WCAG AA in both themes; mood and spend/income tones may not rely on colour alone.
- Bangla script correctness (line height, no italics, no tracking) across the whole interface.
- Phone-first touch targets and keyboard reachability for the quick-entry palette and boards.
