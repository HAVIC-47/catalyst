---
name: Catalyst Landing (Bazaar Spread)
description: A month told as a magazine spread, mood and money drawn as two lines, in Catalyst's own paper, ink and clay.
colors:
  night-ground: "#000000"
  night-ink: "#FAF9F6"
  night-clay: "#E28670"
  night-line: "rgba(255, 255, 255, 0.16)"
  day-paper: "#F8F7FC"
  day-ink: "#11101F"
  day-coral: "#D4381C"
  day-line: "rgba(17, 16, 31, 0.1)"
  mood-awful: "#A8322A"
  mood-low: "#C06A33"
  mood-okay: "#B59A3C"
  mood-good: "#6E8C46"
  mood-great: "#2E8159"
  mood-awful-day: "#E11D48"
  mood-low-day: "#EA580C"
  mood-okay-day: "#D97706"
  mood-good-day: "#65A30D"
  mood-great-day: "#059669"
typography:
  display:
    fontFamily: "Bodoni Moda, Noto Serif Bengali, Georgia, Times New Roman, serif"
    fontSize: "clamp(3rem, 7.4vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.03em"
    fontFeature: "font-optical-sizing: auto"
  display-close:
    fontFamily: "Bodoni Moda, Noto Serif Bengali, Georgia, serif"
    fontSize: "clamp(2.8rem, 8vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bodoni Moda, Noto Serif Bengali, Georgia, serif"
    fontSize: "clamp(2.4rem, 5vw, 4rem)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bodoni Moda, Noto Serif Bengali, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.03em"
  title-large:
    fontFamily: "Bodoni Moda, Noto Serif Bengali, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.03em"
  wordmark:
    fontFamily: "Bodoni Moda, Noto Serif Bengali, Georgia, serif"
    fontSize: "1.7rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
  wordmark-footer:
    fontFamily: "Bodoni Moda, Noto Serif Bengali, Georgia, serif"
    fontSize: "1.4rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Hanken Grotesk, Noto Sans Bengali, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body-small:
    fontFamily: "Hanken Grotesk, Noto Sans Bengali, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  caption:
    fontFamily: "Hanken Grotesk, Noto Sans Bengali, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Hanken Grotesk, Noto Sans Bengali, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.16em"
  button:
    fontFamily: "Hanken Grotesk, Noto Sans Bengali, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.16em"
  bangla-caption:
    fontFamily: "Noto Serif Bengali, Georgia, serif"
    fontSize: "15px"
    fontWeight: 400
    letterSpacing: "0em"
rounded:
  button: "2px"
  keycap: "2px"
  ring: "9999px"
spacing:
  page-x-phone: "20px"
  page-x-sm: "40px"
  page-x-lg: "64px"
  page-y-phone: "48px"
  page-y-lg: "80px"
  row-y: "16px"
  max-width: "120rem"
components:
  button-primary:
    backgroundColor: "{colors.day-coral}"
    textColor: "{colors.day-paper}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    height: "52px"
    padding: "0 28px"
  button-primary-nav:
    backgroundColor: "{colors.day-coral}"
    textColor: "{colors.day-paper}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    height: "44px"
    padding: "0 20px"
  toggle-word:
    textColor: "{colors.day-ink}"
    typography: "{typography.label}"
    height: "44px"
  keycap:
    textColor: "{colors.day-ink}"
    rounded: "{rounded.keycap}"
    padding: "2px 6px"
---

# Design System: Catalyst Landing (Bazaar Spread)

**Scope.** This documents the public landing page only (`/`: `src/app/page.tsx` and `src/components/landing/*`). The signed-in app and the login, signup and reset pages deliberately keep their existing look and are not part of this system. The app's own incumbent system lives in `src/app/globals.css` and is not covered here. Everything below hangs off a `.lp` wrapper so none of it reaches those screens.

## Overview

**Creative North Star: "The Month as a Magazine Spread"**

The month is laid out like a two-page magazine spread: the mood curve poses on the left page and the money answers on the right. It refuses the card-grid SaaS landing and the dark glass dashboard. The ground is airy lavender-white paper by day and true black by night; display type is a hairline Didone; one accent (vivid coral by day, clay by night) is held back for the live element.

The colours are not new. The landing reads the app's own theme tokens (paper, ink, accent, line) in both themes, plus the app's five mood colours as data, read through the app's `--mood-1..5` variables (vivid in the light theme, earthy printed-ink in the dark one). What is new is type and layout: Bodoni Moda over Hanken Grotesk, and a grid of two facing pages on a seam, each spread mirroring the last.

**Key Characteristics:**
- Two-page spreads on a 1920px maximum measure (120rem), gutters 64px from lg and 96px from 2xl, split 50/50 from the large breakpoint, stacked on phones.
- Hairline rules (1px, ink at 10% by day, white at 16% by night) and the accent used sparingly instead of cards, glass, glow, gradients or bevels.
- Didone display with optical sizing, one italic accent phrase per headline.
- Square-cornered (2px) enamel button; no rounded pills.
- One authored motion moment on load; nothing moves on scroll.
- Demo data is always labelled "Sample".

## Colors

The palette is the app's own, read live from `src/app/globals.css` (`:root` for day, `.dark` for night), in two themes that differ in character: day is a cool, airy lavender-white with deep indigo ink and a vivid coral accent; night is true black with near-white ink and a soft clay. The landing switches with the app's theme toggle through the same CSS variables (`--c-paper`, `--c-ink`, `--c-accent`, `--c-line`, `--mood-1..5`), so the frontmatter lists both sets.

### Primary
- **Clay (night)** (#E28670): the accent on black. Reserved for the live element.
- **Vivid Coral (day)** (#D4381C): the same role on paper.

### Neutral
- **True Black** (#000000, night) and **Airy Lavender Paper** (#F8F7FC, day): the page ground and the button label colour.
- **Near-white Ink** (#FAF9F6, night) and **Deep Indigo Ink** (#11101F, day): headlines and all text. Body copy steps down by opacity (ink at 80%, 75%, 70%, 65%) rather than by new greys.
- **Charcoal Hairline** (rgba(255,255,255,0.16) night, rgba(17,16,31,0.1) day): every divider, the seam centre line and the table and list rules.

### Data tones
- **Mood scale, night** (#A8322A brick Awful, #C06A33 burnt orange Low, #B59A3C ochre Okay, #6E8C46 olive Good, #2E8159 forest Great) and **Mood scale, day** (#E11D48 rose, #EA580C orange, #D97706 amber, #65A30D lime, #059669 emerald): the app's `--mood-1..5` variables, read in code through `moodPreset(n).rgb`. Used only for the mood icons and the calendar day tint (each at 30% alpha over the ground). Never hard-code them.
- The theme also defines income, expense, saving and violet colours; the landing does not use them, so they are not part of this system.

### Named Rules
**The One Live Thing Rule.** The accent (coral by day, clay by night) appears only on: the money line and its rings on the chart, the short 2px by 56px rule under a headline, the primary action, the selected toggle word's underline, the table's spend figures, and the selected-choice marks in the entry mock. If it is not the money, the way in, or the current selection, it is ink. The day accent is vivid, so restraint matters more there.

**The Original Palette Rule.** Do not introduce a landing-only colour. New colour needs come from the app's existing tokens or the `--mood-1..5` variables, read from the theme and not copied as hex.

## Typography

**Display Font:** Bodoni Moda (opsz axis, normal and italic), with a light (300) Noto Serif Bengali behind it so the taka sign, which Bodoni lacks, matches the hairline digits, then Georgia.
**Body Font:** Hanken Grotesk, with Noto Sans Bengali.
**Bangla caption:** Noto Serif Bengali, Latin tracking and uppercase switched off.

**Character:** A Didone with hairline contrast reads like a fashion masthead; the grotesk keeps the working copy plain and legible.

### Hierarchy
- **Display** (400, clamp(3rem, 7.4vw, 6rem), 0.96, -0.03em): the hero headline "Money meets mood." only; the second line is italic.
- **Display-close** (400, clamp(2.8rem, 8vw, 6rem), 0.96): the full-width quote that crosses the seam; the largest type on the page.
- **Headline** (400, clamp(2.4rem, 5vw, 4rem), 0.96): each later spread's heading, with one italic phrase.
- **Title** (400, 1.5rem, 0.96): step names and the marked-days spend figures (also calendar day numerals at 1.15rem).
- **Title-large** (400, 1.75rem, 0.96): contents-page names.
- **Wordmark** (400, 1.7rem in the masthead, 1.4rem in the footer, line-height 1): "Catalyst" beside the logo.
- **Body** (400, 18px to 20px, 1.625): the promise and lede lines, set to a 28rem measure, ink at 80%.
- **Body-small** (400, 15px, 1.625): list and step copy, ink at 75%.
- **Caption** (400, 13px): figure captions, chart labels (drawn at a minimum of 13px on screen), ink at 65% to 70%.
- **Label** (600, 12px, 0.16em, uppercase): nav link, calendar weekday heads, table caption, the toggle words. Latin only.
- **Button** (700, 13px, 0.16em, uppercase): the primary action.

### Named Rules
**The Hairline Rule.** Display type stays at weight 400 with tight tracking (-0.03em) and no text shadow. Optical sizing stays on so the hairlines thin as the size grows.

**The One Italic Rule.** Italics exist only as one accent phrase inside a Didone headline. No italic body copy.

**The Label Is Furniture Rule.** Tracked caps label navigation, table heads and the toggle. They never sit above a headline as an eyebrow or kicker.

## Layout

A spread is a section with a top hairline and a centred two-column grid (max 120rem), 50/50 from the large breakpoint. A seam sits on the centre line on large screens: a 72px-wide transparent-to-ink wash at 6% with a 1px line down the middle. Pages pad 20px on phones, 40px from the small breakpoint, 64px at large; vertical padding is 48px on phones, 80px at large. Lists use 16px row padding between hairlines.

Spreads mirror: chart left and headline right, calendar left and headline right, then the words left and the entry mock right, then two contents lists, then a full-width quote band that crosses the seam (no grid, 80px to 112px of vertical air) before the last spread. On phones the pages stack with a hairline between; the opening spread flips so the headline and button come before the chart.

The chart is an SVG on a 600 by 500 viewBox. Its label size is recomputed from the rendered width (ResizeObserver) so labels stay at least 13px on screen at any width, and the left gutter grows with the label size.

## Elevation & Depth

Flat. Depth is carried by hairlines and the seam's 6% ink wash, never by drop shadows, glow, glass or gradient fills. The one box-shadow is a two-ring selection mark on the chosen mood in the entry mock (a paper gap, then an accent ring); it is a selection indicator, not elevation.

### Named Rules
**The Flat Page Rule.** A surface never lifts. Separate regions with a hairline or with the seam.

## Shapes

Square and ruled. The primary button and keycaps take a 2px radius. The only circles are the clay rings that mark a low mood with a big spend (chart: 11px radius, 1.5px stroke; calendar: inset ring over the day cell) and the mood icons' selection ring. Calendar cells meet at 1px gaps inside a 1px outer border, aspect ratio about 1:0.9. The short accent rule under headlines is 56px by 2px, square-ended.

## Components

### Buttons
- **Shape:** 2px corners, uppercase tracked label.
- **Primary:** accent fill (coral by day, clay by night), paper-coloured label, 52px tall, 28px side padding, with an arrow icon on the hero and close actions. The nav "Sign up" is the same button at 44px tall and 20px side padding.
- **Hover / Active:** hover darkens by brightness(0.92); active nudges down 1px. No glow. Transition 0.2s.
- **Secondary link ("I have an account", "Log in") and footer links (`.lp-link`):** 15px semibold ink (footer links inherit the 14px footer size) with a 1.5px accent underline that thickens to 3px on hover.

### Navigation
A footer rule sits under the last spread: logo and 1.4rem wordmark at left, a data-safety line and a "Legal" nav (Privacy, Terms, as `.lp-link`) at right, on the same 120rem measure.

A sticky ruled masthead on the paper ground: logo and "Catalyst" wordmark in Bodoni at left, theme toggle, tracked-caps "Log in" (hidden on phones) and the compact primary button at right. Minimum 44px touch height.

### Month chart toggle (signature)
Three tracked-caps words, Mood, Money, Together, as a radiogroup with arrow-key movement. The selected word is ink with a 2px clay underline; the others are ink at 65%. Mood and Money carry a 16px by 2px line swatch (ink, clay). Choosing a view fades the other line to 14% over 0.4s.

### Month chart
Two 2px smoothed lines on one month of 30 days: mood in ink, money in clay. Five mood levels are drawn as ink hairlines at 16% with names at left; day ticks at 1, 10, 20, 30. Clay rings mark the sample's low-mood, big-spend days. A 13px caption states that it is a sample and gives r, with a Bangla caption (15px) beside it.

### Calendar
A 7-column month grid, each day tinted with its mood colour at 30% alpha, a Bodoni numeral top-left, and a clay ring on marked days. Weekday heads are tracked caps.

### Table and lists
Hairline-ruled rows. Contents lists and step lists set a 1.5rem to 1.75rem Bodoni name above a 15px grotesk line. The marked-days table sets day, mood icon with label, and the spend as a 1.5rem Bodoni figure in clay with a taka sign.

### Motion
One authored moment on load. The two chart lines draw across (2s, cubic-bezier(0.65,0,0.35,1), mood first, money after a 0.7s delay) and the hero headline, lede and actions rise 16px while fading in (0.9s, cubic-bezier(0.16,1,0.3,1), staggered 0.15s). Nothing moves on scroll. With reduced motion, lines are shown fully drawn and the rise is off.

## Do's and Don'ts

### Do:
- **Do** build each new section as a spread: two pages on the seam, mirrored against the one before it.
- **Do** draw the money in clay and the mood in ink, and label any demo data "Sample".
- **Do** keep chart and caption text at 13px or more on screen.
- **Do** set the taka sign in the display stack so it falls back to light Noto Serif Bengali.
- **Do** keep touch targets at 44px or taller.

### Don't:
- **Don't** use cards, glass, glow, gradients, bevels or hard shadows. The page is flat and ruled.
- **Don't** spend clay on decoration; it marks the money, the way in, or the current selection.
- **Don't** add a colour outside the app's tokens and mood scale.
- **Don't** put a tracked-caps label above a headline as an eyebrow.
- **Don't** let this system reach the signed-in app or the auth pages.
