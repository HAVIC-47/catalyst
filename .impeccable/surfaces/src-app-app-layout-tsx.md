---
version: 1
slug: "src-app-app-layout-tsx"
primary_target: "src/app/app/layout.tsx"
related_targets: ["src/app/globals.css","src/components/layout/sidebar.tsx","src/app/page.tsx"]
---

# Signed-in app (and the auth and landing pages that share its world)

Scope: the whole web app, Operate mode (landing is Persuade, same world). Audience, job, constraints: PRODUCT.md. User asked: modern, minimal, attractive, intuitive; Revolut/Monzo polish; keep logo; not cold, not gamey, not number-heavy, not empty.

## Direction contract

THESIS: Many hues, one system. A neutral ground and near-black ink, a deep ink-indigo for panels, one coral action colour (the logo's), and a different accent hue for each area of the app. Refuses one-colour themes (Borsha slate and gold, then Emerald green).

OWN-WORLD: Prism (user asked for synergy and contrast across components and sections). Ground #F4F5F9, ink #12141C, deep panel #15183B, coral #FF5C39 only on primary buttons (ink text), area accents by [data-sec]: Daily indigo #5B54F5, Money teal #0D9488, Plans magenta #D6409F, Settings grey; data colours fixed (green in, red out, blue saved, violet mood line, moods rose/orange/yellow/sky/green). Dark: #0D0F16 ground, #1D2252 panel, lighter area accents; mood and landing tiles stay light pastel islands with dark ink. Anek Bangla numerals and headings, Hind Siliguri UI. Soft 14-24px radii, ring-plus-depth shadows, no grain, no glow.

STORY: Open, see this month's net and today's sky, see which days stormed and what they cost, log with the gold +.

FIRST VIEWPORT: Deep-indigo balance panel (net, in, out, today's mood), then the last 7 days as mood tiles, then mood x money bars over mood columns; phone bottom bar with a coral +; light desktop rail with indigo, teal and magenta groups.
LANDING (Persuade, same world): floating pill nav; "Your money has moods." with a three-tile bento in three hues (balance, a mood control to try, last 7 days); how it works in three coloured tiles; a six-hue feature bento; tagline reveal; deep-indigo close band.

FORM: assigned candidate 4 of 7 grounded (Borsha). seed:6940c45d901218bf. Raises: mood never by hue alone; alerts hold until opened; colour at panel scale; tapped day grows while others dim; fixed data colour language.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
