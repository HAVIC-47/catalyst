---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/components/landing/landing.css"]
---

# Catalyst web: public landing page only

Scope: the home page before login (`/`), a Persuade surface. The login, signup and reset pages and every signed-in `/app/*` screen keep the existing look and must not change. Colours are pinned by the user: the ORIGINAL Catalyst colours (black and near-white with clay `#E28670` at night, airy lavender-white paper `#F8F7FC` with vivid coral `#D4381C` by day (the app's current light theme), the app's mood scale and data tones) come straight from the existing theme tokens. Only fonts and layout are new, and they are scoped to the landing.

Audience and job: a young Bangladeshi who logs spend daily and has not signed up yet. In seconds they must understand that every taka is paired with a feeling, see the pairing, and take Start tracking free.

Proof and content: real features from the README (mood-tinted calendar, dashboard trend with r, category x mood, wallets, dhar, scanners, AI recap). Demo data is labelled as a sample. No invented customers, counts or prices.

Constraints: Next.js 16, Tailwind 4, light and dark themes kept (toggle unchanged), real signup and login links, the existing logo, no loud or playful devices (the user rejected a colourful, playful look).

## Direction contract

THESIS: The month is a magazine spread: the mood curve poses on the left page and the money answers on the right. Refuses the card-grid SaaS landing and the dark glass dashboard.

OWN-WORLD: Warm paper (black by night) as a luxury ground; ink-black Didone hairline display (Bodoni Moda, Latin) over Noto Serif Bengali for Bangla; Hanken Grotesk for text and small tracked captions; one clay accent reserved for the live element (the money line, the selected word, the primary action, one thin rule); charcoal hairlines; the app's own mood colours as data. No cards, glass, glow, gradients, bevels or italics beyond the one display accent.

STORY: The visitor sees mood and money drawn as two lines across the same month, understands that every taka carries a feeling, flips the view between Mood, Money and Together, reads two more spreads (the pairing as a calendar and a list, then the three-tap entry), and takes the Start tracking free button.

FIRST VIEWPORT: 1440x900. A ruled nav (logo, theme, Log in, Sign up). Left page (about 600px): a month chart, mood in ink and money in clay, a Mood / Money / Together toggle with a hairline rule under the active word, a small Bangla caption. A soft seam. Right page: headline "Money meets mood." in hairline Didone (second line carries the italic accent), a short clay rule, one promise line, the Start tracking free button and an I have an account link. On phones the headline and button come first and the top of the chart shows below them.

FORM: Bazaar Spread (catalog world brand-identity-canon-brodovitch-bazaar-spread, a competitive challenger the user chose), position 5 dealt from the roll, seed:ce5f6c142ad1e992. Sketch the user picked: .impeccable/mocks/decision/bazaar.html (left chart page, right headline page). Raises kept: none (it was a challenger, not the assigned direction).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
