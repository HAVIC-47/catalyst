---
name: Catalyst (Prism)
description: Many hues in one system. A cool ground, a deep ink-indigo panel, one coral action, and a different accent hue for each area of the app, over data colours that never change. One system for the signed-in app, the sign-in pages and the landing.
colors:
  ink-indigo-panel: "#15183B"
  prism-ground: "#F4F5F9"
  card-white: "#FFFFFF"
  prism-ink: "#12141C"
  on-slate: "#ECEEFA"
  hairline: "rgba(18, 20, 28, 0.09)"
  coral: "#FF5C39"
  coral-night: "#FF6B47"
  daily-indigo: "#5B54F5"
  daily-indigo-ink: "#4338CA"
  money-teal: "#0D9488"
  money-teal-ink: "#0F766E"
  plans-magenta: "#D6409F"
  plans-magenta-ink: "#A61E75"
  settings-grey: "#5B6178"
  settings-grey-ink: "#373B4E"
  income-green: "#15803D"
  expense-red: "#DC2626"
  saved-blue: "#2563EB"
  mood-line-violet: "#7C3AED"
  mood-line-text: "#6D28D9"
  mood-awful: "#E11D48"
  mood-bad: "#F97316"
  mood-okay: "#FACC15"
  mood-good: "#38BDF8"
  mood-great: "#22C55E"
  mood-awful-ink: "#BE123C"
  mood-bad-ink: "#C2410C"
  mood-okay-ink: "#A16207"
  mood-good-ink: "#0369A1"
  mood-great-ink: "#15803D"
  tile-indigo: "#DDDCFF"
  tile-teal: "#BDEFE7"
  tile-magenta: "#FAD3E9"
  tile-coral: "#FFD6CB"
  tile-yellow: "#FCEB9D"
  tile-sky: "#CDEBFF"
  tile-lime: "#DDF5A6"
  tile-income: "#0E642D"
  tile-expense: "#B42318"
  night-ground: "#0D0F16"
  night-rail: "#10121B"
  night-card: "#151824"
  night-panel: "#1D2252"
  night-ink: "#EDEEF5"
  night-hairline: "rgba(237, 238, 245, 0.1)"
  night-indigo: "#818CF8"
  night-indigo-ink: "#A5B4FC"
  night-teal: "#2DD4BF"
  night-teal-ink: "#5EEAD4"
  night-magenta: "#F472B6"
  night-magenta-ink: "#F9A8D4"
  night-grey: "#A7ABBD"
  night-grey-ink: "#CBCEDB"
  night-income: "#4ADE80"
  night-expense: "#F87171"
  night-saved: "#60A5FA"
  night-mood-line: "#C084FC"
  night-mood-line-text: "#D8B4FE"
  night-mood-awful: "#FB7185"
  night-mood-bad: "#FB923C"
  night-mood-great: "#4ADE80"
typography:
  display:
    fontFamily: "Anek Bangla, Hind Siliguri, system-ui, sans-serif"
    fontSize: "5.75rem"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 90"
  figure:
    fontFamily: "Anek Bangla, Hind Siliguri, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
    fontVariation: "'wdth' 92"
  headline:
    fontFamily: "Anek Bangla, Hind Siliguri, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Anek Bangla, Hind Siliguri, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  numeral:
    fontFamily: "Anek Bangla, Hind Siliguri, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.25
    fontFeature: "tnum"
  body:
    fontFamily: "Hind Siliguri, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hind Siliguri, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0em"
rounded:
  tile: "10px"
  control: "14px"
  card: "20px"
  panel: "24px"
  pill: "9999px"
spacing:
  tile-gap: "6px"
  bento-gap: "12px"
  stack: "16px"
  stack-lg: "24px"
  gutter-phone: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "32px"
  card-pad: "24px"
  panel-pad: "28px"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.prism-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  button-primary-landing:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.prism-ink}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "52px"
  button-quiet:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.prism-ink}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  card:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.prism-ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  balance-panel:
    backgroundColor: "{colors.ink-indigo-panel}"
    textColor: "{colors.on-slate}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  segment-on:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.prism-ink}"
    rounded: "{rounded.tile}"
    padding: "0 12px"
    height: "32px"
  field:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.prism-ink}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "44px"
  rail-item-active:
    backgroundColor: "{colors.daily-indigo}"
    textColor: "{colors.prism-ink}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  page-mark:
    backgroundColor: "{colors.daily-indigo}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.control}"
    size: "44px"
  today-badge:
    backgroundColor: "{colors.daily-indigo}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.pill}"
    size: "28px"
  bottom-nav-plus:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.prism-ink}"
    rounded: "{rounded.card}"
    size: "52px"
  landing-tile:
    backgroundColor: "{colors.tile-teal}"
    textColor: "{colors.prism-ink}"
    rounded: "{rounded.panel}"
    padding: "24px"
---

# Design System: Catalyst (Prism)

## Overview

**Creative North Star: "The Prism Ledger"**

A prism does not have a brand colour; it splits one light into many that sit side by side without fighting. Catalyst works the same way. The ground is a cool near-white, the ink is near-black, and a deep ink-indigo carries the money at panel scale. Over that neutral frame sit several hues that each have a job: one coral for the action you take, a different accent for each area of the app (indigo for Daily, teal for Money, magenta for Plans, grey for Settings), a fixed set of data colours, and the five mood colours from rose to green. No single hue owns the screen, and no hue is used for two jobs. The user rejected the earlier all-green Emerald direction as too much of one colour; this system answers with synergy and contrast between hues rather than a bigger dose of one.

Mood is still the weather over the money. A day that carries a mood is painted as its sky, flat and full-tile, on a five-step ramp from rose (awful) through orange, yellow and sky blue to green (great), and a day where a low mood met a big spend is marked as a storm with a red inset ring, never a red fill. The layout and the mood-as-sky concept descend from the earlier Borsha direction, whose colours were replaced twice.

The system covers the whole web: the signed-in app (rail, top bar, bottom bar, calendar, dashboard, every section page), the sign-in pages and the landing, which is a Persuade surface built from the same tokens: a floating pill nav, a hero with a bento of three hues, and pastel tiles. Both themes ship; dark is the server default and light is opt-in, set on `<html>` before first paint. It refuses the grey fintech card grid with one blue accent, and the editorial paper before it (serif display, terracotta on bone, grain, glows). The logo mark (public/brand/mark-*.png) is a brand commitment and is kept unchanged.

**Key Characteristics:**
- A neutral frame (cool ground, white cards, near-black ink, deep ink-indigo panels) that lets several hues share a screen.
- One coral action colour, used only on the primary button and the + and Add.
- An accent hue per area (indigo, teal, magenta, grey), swapped by `data-sec`, shown in the sidebar group, active pill, page-title chip, today badge, rings and focus.
- Mood as sky: whole tiles and whole chart columns tinted by the day's mood, always with the mood's face beside it.
- One fixed data language: green in, red out, blue saved, violet for the mood line.
- Anek Bangla for numbers and headings, Hind Siliguri for the interface; Bangla and Latin in one voice.
- Soft corners (10 to 24px) and ring-plus-depth shadows; no grain, no glow.

## Colors

A cool neutral frame carrying one coral action, four area accents, two fixed semantic families (the money tones and the five mood skies), and a set of light pastel tiles for marketing surfaces.

### Primary
- **Coral** (coral; coral-night in dark): the primary action fill and nothing else. The Entry button and every other primary button (landing and sign-in calls to action, the Start free pill), the phone's centre +, Add. Text on coral is always **Prism Ink** (about 6:1), never white.
### Secondary: the area accents
Each area has a fill shade (rings, badges, chips, bars) and a deeper ink shade (any text or line icon). They swap together through `data-sec`, which the app shell sets from the route (Daily is the default) and the sidebar sets per group.
- **Daily Indigo** (daily-indigo, ink daily-indigo-ink; night-indigo, night-indigo-ink): calendar, dashboard, transactions, mood log, journal. 5.2:1 on white as a fill; the ink shade is 7.7:1.
- **Money Teal** (money-teal, ink money-teal-ink; night-teal, night-teal-ink): wallets, budgets, goals, bills, recurring, Dhar. Teal is 3.7:1 as a fill, so text always takes the ink.
- **Plans Magenta** (plans-magenta, ink plans-magenta-ink; night-magenta, night-magenta-ink): challenges, Zakat, to-do, to buy.
- **Settings Grey** (settings-grey, ink settings-grey-ink; night-grey, night-grey-ink): settings only.
The accent shows as: the sidebar group label, its icons and the active pill (at 15%); the solid chip behind every page title icon (the page mark); today's badge (white numeral in light, ink numeral in dark); selected chips and segments; the field focus border with a 28% halo; the text-selection wash; every outline. Tailwind's `amber` utilities are these accents: fills, rings and borders read the fill shade, text reads the ink shade.

### Tertiary: the mood skies
- **Rose** (mood-awful), **Orange** (mood-bad), **Yellow** (mood-okay), **Sky** (mood-good), **Green** (mood-great): moods 1 to 5, awful to great. In light they are painted as a wash over the ground at the sky strength (30%). Each has a deeper **ink** shade (mood-awful-ink through mood-great-ink) that draws the mood's face and any mood-coloured text; the fill shade never sets text. In dark, the night variants are lighter and the ink shades equal the fills.
- In dark, a sky tile is a light pastel island: the mood mixed 52% into a pale cool white, carrying the light theme's ink, income, expense and mood-ink colours inside.
- **Mood Line Violet** (mood-line-violet; night-mood-line) is the mood line in charts and its legend swatch; **Mood Line Text** (mood-line-text; night-mood-line-text) sets the mood axis ticks and values in tooltips.

### Data tones
- **Income Green** (income-green; night-income): money in. Income figures (always with a leading +), the money-in chip on the balance panel (the mood-great fill with ink icon).
- **Expense Red** (expense-red; night-expense): money out. Spend bars (drawn at 0.88 opacity in chart cards), the per-day spend meter, the storm ring, late reminders, negative balances.
- **Saved Blue** (saved-blue; night-saved): savings. Saving dots and lines.

### Pastel tiles (landing and sign-in)
- **Tile Indigo, Teal, Magenta, Coral, Yellow, Sky, Lime** (tile-indigo through tile-lime): one hue per idea on the landing's how-it-works and feature bento and the sign-in sample. They are always light, with Prism Ink text, in both themes, so on the dark ground they read as bright islands. Inside a tile, income and expense take the deeper **Tile Income** and **Tile Expense** so they hold 4.5:1 on a pastel.

### Neutral
- **Prism Ground** (prism-ground; night-ground): the page ground, and the browser theme colour for each theme (#F4F5F9 light, #0D0F16 dark).
- **Card White** (card-white; night-card): cards, fields, quiet buttons, unlogged day tiles, the desktop rail (white in light; night-rail in dark), the bottom bar (95% with a blur), the landing nav pill (85%).
- **Ink-Indigo Panel** (ink-indigo-panel; night-panel, a step above the cards): the balance panel on the dashboard and the landing's balance tile, features tile and close band. Text on it is **On Slate** at 100%, 72-78% for secondary lines.
- **Prism Ink** (prism-ink; night-ink): all text, and the text on every coral fill. On the light ground every muted step is lifted, so the lightest readable step is 50% ink and secondary copy sits at 60-78%.
- **Hairline** (hairline; night-hairline): borders, dividers, the top bar's bottom edge, the rail's right edge, dashed future-day tiles.

### Named Rules
**The Coral Is a Verb Rule.** Coral fills the primary action and nothing else. It never decorates, fills a card or colours data. (The build also puts a small coral icon square on the balance panel's Money out chip; that is a carried exception, not a precedent, and it should be the expense red.)

**The Hue Per Area Rule.** An area owns one accent hue and uses it everywhere that area appears: sidebar group, page mark, active pill, today, rings, focus. Hues are not mixed within a page's chrome, and no page turns every element the same colour.

**The Weather Over the Money Rule.** Mood is shown as sky at the scale of a whole tile or a whole chart column, flat, never as a gradient. Money sits on top of the sky in ink, green or red. In dark, tiles become pastel islands with light-theme ink inside, and chart mood columns drop to 16% fill.

**The Fixed Ledger Rule.** Green is in, red is out, blue is saved, violet is mood, in every chart, tile, tooltip and legend. No chart picks its own palette for these four meanings, and no area accent stands in for them.

**The Never by Hue Alone Rule.** Every sky carries its mood's face icon, every storm carries a ring plus a legend entry, every income figure carries a +. Colour confirms; shape and sign inform.

## Typography

**Display Font:** Anek Bangla (variable weight and width), with Hind Siliguri then system-ui
**Body Font:** Hind Siliguri (400, 500, 600, 700), with system-ui
**Label/Mono Font:** Anek Bangla again for figures, at tabular widths

**Character:** Anek Bangla is a compact, slightly condensed grotesque that sets numerals and headings with authority; Hind Siliguri is a calm, open interface face. Both draw Bangla and Latin natively, so a taka figure or a Bangla month name never falls back to another face.

### Hierarchy
- **Display** (600, clamp 3.25rem to 5.75rem at 7.4vw, line-height 0.96, -0.02em, width 90%): the landing hero headline only.
- **Figure** (600, 2.5rem phone / 3.25rem desktop, line-height 1, width 92%, tabular): the balance panel's net for the month. One per screen. The landing's balance tile uses a 2.5rem figure.
- **Headline** (600, 1.875rem phone / 2.25rem desktop, -0.025em): every page h1 in the app, set beside its page mark; 2.25-3rem for landing section headings, up to 3.75rem for the tagline and close.
- **Title** (600, 1.125-1.5rem): card and section headings ("Last 7 days", "Mood × money", chart cards, landing tile titles at 1.5rem).
- **Numeral** (500-600, 0.75-1.25rem, tabular): every amount in tiles, cells, chips, wallet cards and axes. The landing hero's mood control reads its spend at 3rem.
- **Body** (400, 1rem; 0.875rem in dense UI, line-height 1.5): interface copy. Landing hero line at 1.25rem, max about 24rem wide.
- **Label** (500, 0.8125rem, line-height 1.3, no tracking, sentence case, ink at 62%): field labels, rail group names (in the group's hue, 600), the period caption.

### Named Rules
**The Figures Are Anek Rule.** Every number is set in Anek Bangla with tabular figures; Hind Siliguri never sets a figure in a data context.

**The Bangla Leading Rule.** In Bangla, headings and display text drop all letter-spacing and open to line-height 1.3; nothing is italicised, in either language.

**The Sentence Case Rule.** Labels, weekday heads, group names and tabs are sentence case with no tracking. No uppercase tracked labels anywhere.

## Layout

Phone first. The app shell is a 256px sticky white rail on desktop (1024px and up) with a 64px top bar; below that, a 52px top bar and a fixed 72px bottom bar (plus the safe-area inset) carrying Calendar, Dashboard, the coral +, Ledger and More. Content sits in a 90rem maximum column with 16 / 24 / 32px gutters at phone / tablet / desktop. The shell is wrapped in a section scope that sets the area hue from the route.

Pages stack in a single column with 16px between blocks (24px on desktop). Chart cards pair two per row on desktop; each carries a small hue marker chip naming the data colour it draws (or its own hue where it draws many). The calendar on phones fits exactly between the top and bottom bars with no scrolling, and its day cells collapse their content by height. The dashboard's trend plot on phones takes whatever height is left so the heading, the balance panel and the trend share the first screen.

The balance panel is a two-part grid on desktop (net figure, then a money-in chip, a money-out chip and today's sky chip) and stacks on phones.

The landing uses a 72rem column (64rem for the pill nav), a two-column hero (copy, then a three-tile bento), a three-column how-it-works row of coloured tiles, a six-column feature bento (a wide ink-indigo panel spanning four columns and two rows beside pastel tiles spanning two each), a full-width tagline reveal, and a deep-indigo close band. Bento gaps are 12px; section padding is 80-112px vertical. Auth is a two-column split on desktop and the form alone on phones.

## Elevation & Depth

A hybrid. In light, cards sit on the cool ground with a 1px ink ring plus a soft offset depth; the deep ink-indigo field, the pastel tiles and the sky tints carry the rest of the layering. In dark, every shadow collapses to a hairline ring and depth comes from tonal steps (night-ground, night-rail, night-card, night-panel a step above the cards), with the pastel tiles and sky islands as the light surfaces. The landing's tiles lift 2px on hover where hover exists.

### Shadow Vocabulary
- **Card** (`box-shadow: 0 0 0 1px rgb(18 20 28 / 0.05), 0 1px 2px rgb(18 20 28 / 0.05), 0 10px 24px -16px rgb(18 20 28 / 0.28)`; dark: `0 0 0 1px rgb(237 238 245 / 0.07)`): cards, quiet buttons, the landing nav pill, wallet chips, reminders, unlogged day tiles.
- **Entry** (`box-shadow: 0 1px 2px rgb(18 20 28 / 0.14), 0 6px 14px -8px rgb(18 20 28 / 0.32)`; dark: `0 0 0 1px rgb(255 255 255 / 0.1)`): defined for coral action buttons.
- **Segment** (`box-shadow: 0 0 0 1px rgb(18 20 28 / 0.06), 0 1px 3px rgb(18 20 28 / 0.12)`; dark: none, a 12% ink tint instead): the active segment of a segmented control.

### Named Rules
**The Ring Plus Depth Rule.** Shadows are a hairline ring plus a short, negative-spread offset; never a hard offset, never a coloured glow. In dark, the ring alone.

## Shapes

Soft, consistent corners in four steps: tiles and segments 10px, controls and fields 14px, cards and the coral + 20px, panels and landing tiles 24px (the landing close band 32px); avatars, today badges and nav pills fully round. App buttons are 14px; landing and sign-in call to action buttons and the floating nav are full pills. The page mark is a 40-44px solid square at 12-14px corners. Day tiles drop one step on phones and gain one on wider screens. Borders are rare: hairlines for dividers and fields, dashed hairlines for days not yet lived, and the inset 2px red ring for a storm day. Chart bars round only their top corners (4px). Nothing is clipped into shapes beyond rounded rectangles; the only organic form is the logo mark.

## Components

### Buttons
Tactile and quiet: one coral action, everything else white or ink-tinted.
- **Shape:** gently rounded (14px in the app); pill-shaped on the landing (52px tall, 40px in the nav, 56px in the close band).
- **Primary (Entry):** coral fill, ink text in 600, 40px tall with 16px sides, entry shadow. Hover brightens 5% (hover devices only); press scales to 0.97.
- **Quiet:** card white, ink text in 500, card shadow; hover tints 3% ink. Used for Scan memo, Customize and period arrows. The landing's Log in is a text link at 80% ink.
- **Inline actions:** ink at 5% fill, 14px corners, 36px tall. Text actions use the area's ink shade with a 10% area hover wash.
- **Focus:** a 2px outline in the area's focus colour (the ink shade; the light shade in dark) at 2px offset on every focusable element (3px on the landing).

### Segmented control
- **Style:** a 6% ink track, 4px inset, 14px corners. The active segment is a raised white pill (10px) with the segment shadow, in dark a 12% ink tint; inactive segments are 60% ink. Used for Day / Week / Month / Last 30 days / Year.

### Cards / Containers
- **Corner Style:** 20px (24px for landing tiles).
- **Background:** card white / night-card.
- **Shadow Strategy:** Card shadow (see Elevation).
- **Border:** transparent; the ring is in the shadow.
- **Internal Padding:** 16px on phones, 24px from 640px. Chart cards carry a small hue marker beside the title.

### Inputs / Fields
- **Style:** 44px minimum height, 14px corners, hairline border, card or 2% ink fill, 12px sides.
- **Focus:** the border turns the area's focus colour with a 3px halo of the area accent at 28%; the caret takes the focus colour.
- **Phones:** field text is 16px so iOS never zooms.

### Navigation
- **Desktop rail:** white (night-rail in dark), hairline right edge. Logo plus wordmark (Anek 1.375rem, 600), three sentence-case groups (Daily, Money, Plans), then Settings pinned at the bottom with the currency line. Each group sets its own `data-sec`: the group label is 0.8125rem 600 in the area ink shade; every icon is the area fill hue; items are 36px, 14px corners, 0.9375rem; inactive ink at 75% with a 5% ink hover wash; the active item is a 15% area wash with 600 ink text and its icon at a heavier stroke.
- **Top bar:** ground at 90% with a blur and a hairline bottom edge; today's date in Anek; desktop holds Vault, Scan memo, coral Entry, theme and account.
- **Phone bottom bar:** card at 95% with a blur, hairline top edge. Tabs are 56px with a 20px icon over a 0.75rem label; the active tab sits on a 48 by 28px pill in the area hue and 600 ink text. The centre + is a 52px coral square at 20px corners.
- **Landing nav:** a floating pill (sticky 12px from the top, card at 85% with a blur, card shadow) holding the logo, two anchor links, the theme toggle, Log in and a coral Start free.

### Page mark
A solid area-hue square (40px phone, 44px from 640px, 12px corners) with a white icon in light and an ink icon in dark, set to the left of every page h1. It is the one place a page names its area at full strength.

### Reminders
- **Style:** a card-shadowed row (20px corners, 48px minimum) with a 36px icon tile: the area hue at 20% for due, red at 12% for late (plus a red ring at 40% on the row), ink at 6% for calm. They hold until acted on or dismissed for the day; at most three show.

### Day sky tile (signature)
The unit the whole system is built from, shared by the calendar, the dashboard week strip, the landing's Last 7 days strip and the sign-in sample week. A tile is the day's sky (its mood at sky strength in light; the pastel island in dark) or plain card white when no mood was logged, dashed hairline for days not yet lived. Top: weekday in 0.75rem at 60% ink, the date numeral in Anek, the mood face in the mood's ink shade at the top right. Bottom: the spend as −amount, income as +amount in green 600, and a 4px spend meter. A storm day (mood 1-2 with spend at least 45% of the period's heaviest) takes a 2px inset red ring. Today's numeral sits in an area-hue circle. Hover adds a 2px ring at 25% ink; press scales to 0.97-0.98.

### Balance panel (signature)
The deep ink-indigo panel at 24px corners: "{Month} so far", the net as the Figure, a sentence on what stayed, then three chips on a 7-8% white wash at 20px corners: Money in (a small icon square in the mood-great green), Money out (a small icon square in coral) and today's sky chip (mood mixed toward white, dark ink, mood face). Without a mood logged, the chip becomes a prompt to log one.

### Mood × money chart (signature)
Full-height sky columns in each bucket's mood colour at 30% (16% in dark) behind red spend bars at 0.88 opacity (4px top corners), a violet mood line (2.25px) on its own 1-5 axis, green income and blue saving dots along the top with a card-coloured stroke, a faint ink band labelled "Not yet" over the unlived part of the period, and the correlation as a small ink-tinted r chip. The legend always names the sky.

### Landing tile and hero bento (signature)
A pastel tile (24px corners, 24px padding, always light with ink text) holding a title, one line, and a small white-at-70% inset showing a sample of the product. Three hues in the how-it-works row (coral, yellow, indigo), six in the feature bento (the wide panel in ink-indigo plus teal, yellow, sky, magenta, lime). The hero bento is three tiles: a try-it mood control whose tile recolours to the picked mood (that mood mixed 42% toward white) and shows a sample spend with a bar; the ink-indigo balance tile; and a Last 7 days strip whose Today tile follows the picked mood. The hero rises once on load, staggered; the tagline reveals word by word (28% ink to full) on scroll, the page's one scroll effect. Every figure is labelled sample data.

## Do's and Don'ts

### Do:
- **Do** read every colour from the theme channels so light and dark both follow, and design both themes for every surface; dark is the default.
- **Do** keep coral to the primary action fill with ink text on it, and give each area its own hue through `data-sec`, using the fill shade for fills and rings and the ink shade for any text or line icon.
- **Do** put several hues on one landing screen as pastel tiles, one hue per idea, always light with ink text in both themes.
- **Do** paint mood as a flat whole-tile or whole-column sky (30% in light, a 52% pastel island in dark, 16% chart columns in dark), and pair every sky with its mood face drawn in the mood's ink shade.
- **Do** mark a storm day with the 2px inset expense ring and explain the ring in a legend or caption.
- **Do** keep green in, red out, blue saved and violet mood fixed across every chart, tile and legend.
- **Do** set every amount in Anek Bangla with tabular figures; signed: −spend, +income.
- **Do** use the ink-indigo field at panel scale (balance panel, landing balance tile, features tile, close band) and white cards on the cool ground for everything else.
- **Do** keep labels sentence case and untracked, and give Bangla headings line-height 1.3 with no tracking.
- **Do** keep the logo mark exactly as supplied, and label every illustrative figure on the landing and auth pages as sample data.

### Don't:
- **Don't** build a grey card grid with one blue accent, or flood a screen with one hue; colour belongs at panel and tile scale and rotates by area.
- **Don't** bring back the editorial paper: no serif display, no terracotta or clay, no paper grain, no glows.
- **Don't** use coral for data, decoration or card fills, and don't put white text on coral.
- **Don't** use an area accent for data (in, out, saved or mood), or set text in an accent's fill shade.
- **Don't** set text in a mood's fill shade, or lay dim mood tints straight onto the dark ground; use the ink shade and the pastel island.
- **Don't** show mood by hue alone, or fill a storm day red; the ring is the mark.
- **Don't** use hard offset shadows, coloured glows or gradients on surfaces or skies.
- **Don't** add uppercase tracked labels, kickers or eyebrows above headings.
- **Don't** italicise or letter-space Bangla, or let a figure fall back to the interface face.
- **Don't** invent figures, testimonials or user counts for marketing surfaces.
