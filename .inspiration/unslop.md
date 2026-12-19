# Unslop: /products/warmup + /products/checker recreate

Skill: unslop by Damir Sokolovsky (@heydamir), CC BY 4.0, installed from
https://github.com/heydamir/unslop into `.agents/skills/unslop`.
User directed: clear the pages and recreate. Direction applied without the
usual approval pause on that instruction; brand system (`rule.md`) kept
throughout per unslop's own rule (a real brand system stays; fix usage).

## Audit (signs found in the previous build)

Surfaces/color:
- Warmup hero panel is a hue gradient (deep navy to bright blue) plus film
  grain: a hue gradient on a surface, the loudest thing on the screen.
- Rod canvas scribble fills the warmup hero behind body text (decorative
  glowing lines behind a hero).
- Blue used as decoration (chips bullets, gradient panel, alpha bar shades)
  instead of only for action/selection/one key figure.

Type/labels:
- Outlined label chip on nearly every section, uppercase + wide tracking
  (badge pattern above every heading).
- Headings end with periods ("perfected.", "Ready when the ramp is.").
- Mixed number formats: 2.5K / 24K / 4.8M on one line; ledger uses middle dots.

Copy:
- Em dashes in hero subcopy, thesis statement, ledger values, captions.
- Hype-adjacent claims ("perfected") that cannot be checked.

Icons/details:
- Decorative mini ascending bars inside every phase row (tallies that add
  nothing).
- Checker how-it-runs rows carry large icon tiles that add nothing.
- Tracker hero bars step through five shades of the accent so nothing leads.

Layout/motion:
- Checker hero leaves the right half of the first screen empty.
- Warmup hero panel had a dead empty band above the chart.
- Reveal animation on almost every block (data-reveal everywhere plus
  TextAnimate), not one entrance.

## Direction

Warmup:
- Product: reru warms a new sending domain with gradual engaged mail before
  real campaigns, for senders launching or scaling email.
- Character: exact, patient, plain-spoken.
- World: a station day-book. Ruled lines, dated entries, figures in mono.
  Neutrals stay ink; brand blue stays the accent.
- Moments: one rich moment only, the day-by-day ramp calendar (real product
  data as a dithered chart). The hero preview is a quiet ledger card.
- Signature: each day stated as a plain fact in mono, "Day 12: 47 sends",
  right aligned where figures belong.

Checker:
- Product: one test email, one verdict per provider inbox, before a real send.
- Character: exact, blunt, calm.
- World: a delivery receipt. Ruled rows, stamped verdict words, mono figures.
- Moments: one rich moment, the verdict sheet itself as real UI in code.
- Signature: verdicts as quiet mono words at the right edge (inbox / spam /
  missing), never pills.

Brand locks kept from `rule.md`: white/#05070D grounds, #0052FF single
accent, square corners, Manrope/Mona Sans/Archivo Narrow/Overused Grotesk,
segmented CTA, framed column, dotted frame rules. Archivo uppercase labels
remain the brand voice for meta but are cut to one or two per page (no chip
per section); all other meta is sentence-case mono or secondary text.

Change level: full recreate as directed, inside the brand system. Pre-built
components kept and reused where they fit the passes: Amicro ActivityHeatmap
(calendar), Blank Tracker + Tooltip (hero day strip), Blank TextAnimate
(H1 and statement headings only), Magic UI NumberTicker (figures).
Removed: custom hero bars, custom calendar cells, checker icon tiles,
phase mini-bars, rod background on these pages, blue gradient panel.
