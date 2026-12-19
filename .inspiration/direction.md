# Direction: reru /products/warmup + /products/checker redesign

## Brief (from repo + conversation)

- **What it is:** Two reru product pages. Warmup ramps a cold sending domain
  to a trusted sender through gradual, engaged traffic. The checker sends one
  test email and reports whether it lands in inbox, spam, or nowhere across
  eight providers. The one thing a visitor must understand: warmup is a
  measured ramp over days; the checker is a verdict per provider.
- **Audience:** Senders about to launch or scale email (founders, marketers,
  devs). They know SPF/DKIM vocabulary loosely, distrust marketing claims, and
  trust a page that shows its working.
- **Content it must carry:** Real headline + one CTA each; the numbers reru
  already publishes (24K placement tests, 4.8M emails validated, 2.5K domains
  under warmup — illustrative launch figures per `rule.md` §17); the eight
  test providers (Yahoo, Gmail, Outlook, Proton, AOL, Zoho Mail, Web.de, GMX);
  warmup mechanics already in site copy (gradual ramp, engaged traffic,
  day-by-day tracking); checker mechanics already in the FAQ (test inboxes
  report landing spot, check blocklists, test before production sends,
  landing in test inboxes does not guarantee every recipient).
- **Constraints (`rule.md` wins):** Next.js App Router; framed
  `max-w-[1660px]` column with hairline side borders; white `#FFFFFF` (light)
/ `#05070D` (dark) following OS live; `#0052FF` the only accent, no second
  hue; square corners (`rounded-none`) everywhere; Manrope display, Mona Sans
  body, Archivo Narrow uppercase labels only, Overused Grotesk buttons,
  Chivo Mono only where already used; segmented black+blue CTA pattern;
  dotted rules; Lucide icons at 1.25 stroke; `prefers-reduced-motion` final
  states; lint + production build must pass.
- **User correction driving this redesign:** NOT a 1:1 copy of the validator
  page. Different components, different structure, differently explained —
  and the two pages must differ from each other, not just from the validator.
- **Existing brand:** Yes — `rule.md` is the brand. This direction extends it;
  no new palette, typefaces, or radius.

## Concept lines

- **Warmup:** "A logarithm book, not a dashboard." The ramp is a ledger of
  days: one square per day, filling darker as volume grows, phases ruled off
  with giant numerals. [specimens 3, 5]
- **Checker:** "A verdict sheet, not a wizard." One sheet, eight providers,
  one chip each. The tool is the page's second section, not a footer demo.
  [specimens 1, 4, 6]

## Anti-goals

1. No validator clone: no bottom-left rod hero, no 3-stat band, no 4-card
   feature row, no 230vh pinned steps, no grey API-section clone. (The
   generic `ProductLanding`/`ProductSteps` from the previous build are
   deleted.)
2. No centered hero with two buttons; no purple/blue-pink gradient blobs;
   no three-identical-icon-cards row.
3. No fabricated checker results presented as real — verdict chips appear as
   a labelled legend; live rows say "Ready to test" and the demo note stays.
4. No new hues from references (yellow, orange/green status tints, pink) and
   no rounded pills/cards from references — translated into `#0052FF` scale
   and square chips.
5. No invented claims: no accuracy guarantees, no uptime/certification copy,
   no customer logos or testimonials.

## Type system (existing reru faces, new roles)

- Display: Manrope medium, tracking-tight. Hero H1 at `text-5xl sm:text-6xl
  md:text-7xl` (larger than the validator hero — the split/statement layouts
  carry it), section statements `text-3xl→5xl`, ledger titles `text-xl→2xl`.
- Labels: Archivo Narrow, uppercase, `text-[11px] tracking-[0.16em]` —
  including the new outlined label chip (`[ WARMUP ]` bracket chip).
- Giant numerals: Manrope medium `text-7xl→9xl`, solid foreground at the
  row's right edge (Hark specimen 3, translated from serif to Manrope).
- Body: Mona Sans (default), `text-sm/base leading-relaxed`, black/55–60.
- Numbers/ledger values: Manrope tabular via `tabular-nums` where aligned.

## Palette (existing reru tokens only)

- Ground: `#FFFFFF` / `#05070D`; surface `#F4F4F5` / `#171717`; text
  black/white ladders as in `rule.md` §5.
- Accent: `#0052FF` only. Ramp-calendar scale derived from it:
  `#EAF1FF → #C9DCFF → #7AA5FF → #2E72FF → #0052FF` (the existing spam-panel
  steps). Gradient panel (warmup hero) reuses the existing chart gradient
  `#010b26 → #00349e → #0052FF → #7aa5ff` + film grain.
- Status chips (checker): Inbox = `#0052FF` fill + white check; Spam =
  `#F4F4F5` fill + black triangle-alert; Missing = transparent + dashed
  `black/25` outline + black/50 text. No green/orange. [specimen 6]

## Layout and grid

- Same outer frame as the whole site (`max-w-[1660px]` border-x, inner
  `max-w-[1860px]` with `px-5 sm:px-8 md:px-10`) so the pages sit in the
  product family, but internal structure differs per page as below.
- Section rhythm `py-16 → 24/28/36`; dotted rules (2px dots / 8px pitch)
  between sections, spanning frame edge to frame edge.
- `SectionVerticals` paired dotted verticals continue inside the below-hero
  column on both pages (site consistency), behind the new layouts.

## Sections

### /products/warmup — differs from validator on every section

1. **Split hero** [2]: outlined `[ DOMAIN WARMUP ]` chip + H1 "Warmup,
   perfected." + one-line sub + segmented CTA ("Start warming up" →
   `/pricing`) left; right = blue gradient panel with a live 30-bar ramp
   preview (hover a bar to read that day's volume). Top-aligned, not
   bottom-left; rod artwork faint behind, not the composition.
2. **Thesis statement** [1]: chip + dotted hairline + large statement:
   "A new domain has no history. Warmup manufactures one — gradually,
   measurably, day by day."
3. **Phases ledger** [3]: three hairline rows (01 Exchange / 02 Reputation /
   03 Full volume): title left, short copy center, giant numeral right,
   three ascending volume bars under the copy.
4. **Ramp calendar** [5]: the interactive centerpiece replacing the old
   line-chart planner. Ramp-length segments (14/21/30 days) + target-volume
   slider; one square cell per day in week rows, blue intensity = that day's
   sends, day number in each cell; side ledger: Day 1 sends / Total sends
   over the ramp / Full-volume day. Small print: illustrative preview.
5. **Proof line** (not a stats band): one ruled line — `2.5K` domains under
   warmup · `24K` placement tests · `4.8M` emails validated — after the
   calendar, as a caption to the product, not a band above it.
6. **CTA band**: "Ready when the ramp is." + segmented CTA to `/pricing`,
   then the shared home `FaqSection`, footer.

### /products/checker — tool-first verdict sheet

1. **Thesis hero** [1]: compact (not full-viewport), outlined `[ SPAM
   CHECKER ]` chip, H1 "Inbox, spam, or nowhere.", one-line sub, segmented
   CTA ("Run a spam check" → `#checker-tool`). Plain ground with faint
   dotted field; no rod hero.
2. **Placement board (the tool)** [6, 2]: full-width bordered panel.
   Header: blue strip with the generated test address + Copy segment.
   Left column: optional sending-address input, Check status button,
   mini 1-2-3 of the flow. Right: eight provider rows (logo, name, square
   status chip). A legend row shows the Inbox/Spam/Missing chips labelled
   "What a real verdict looks like"; live rows read "Ready to test" until a
   test is actually sent. Demo note preserved verbatim in spirit.
3. **How a check runs** [4]: three ledger rows (01 Copy the test address /
   02 Send one test / 03 Read the verdict): index, name, one short
   paragraph, small square icon tile at the row's right edge.
4. **What changes the verdict**: three text columns split by vertical
   dotted lines (Check your blocklists / Test before you send / Re-test
   after changes) — drawn from the existing FAQ copy.
5. **Proof numeral**: giant `24K` + "placement tests run through the
   checker" line (existing figure, new presentation).
6. **CTA + FAQ**: "Know before you send." + CTA to `#checker-tool`, then
   shared `FaqSection`, footer.

## Imagery and graphics

- No photography, no reference imagery. Graphics are reru's own: dotted
  rules, square-cell data grid, ascending bars, provider logos already in
  `public/logos/mail/`, Lucide icons (stroke 1.25), the existing blue
  gradient + grain panel treatment.

## Motion

- Hero bars grow once on reveal (CSS, transform-origin bottom, staggered
  delays ≤900ms total); calendar cells recolor instantly on control change
  (no animated counting); `[data-reveal]` rise as site-wide. All animations
  off under `prefers-reduced-motion`, final states rendered statically.

## Signature details

- Warmup: the ramp calendar — the product *is* a calendar of squares.
  Repeats in miniature in the hero panel's 30 bars.
- Checker: the verdict legend — the three square status chips shown before
  any result exists, so the sheet teaches its own reading.

## Tool calls used for research

9 PANO calls (1 facets, 5 searches, 2 get_image batches, 1 get_inspiration).
11 images viewed, 6 kept in `.inspiration/references.md`.

## Round 1

Inspector: `.inspiration-out/round-1-*` (1440 + 390), plus a scroll-through
capture (`.inspiration-out/round-1-fix/`) because the site's `[data-reveal]`
blocks only appear inside the viewport center band — a plain full-page
capture leaves them hidden. No horizontal overflow at either width on either
page. Fonts render (Manrope/Mona Sans/Archivo Narrow/Overused Grotesk);
heading scale descends correctly.

Scores (0–2): Hierarchy 2 · Type 2 · Rhythm 2 · Color 1 · Imagery 2 ·
Signature detail 1 (warmup bars invisible) · Reference fidelity 2 ·
Distinctiveness 2 · Responsive 2 · Accessibility 1.

Biggest problems, fixed after round 1:

1. Warmup hero panel rendered empty — bars sized by % of a flex-1 container
   collapsed. Bars container now has an explicit height.
2. Rod artwork behind the warmup split hero is too dense: it fights the
   panel and runs under body text (worst at 390px). Added a white/dark veil
   over the canvas in this hero only.
3. Low-contrast samples (25 warmup / 22 checker) were all new 11px labels at
   black/40–45 (2.85–3.36:1). Raised to black/60 (≈5.7:1) in the new
   components; calendar pale-cell day numbers darkened.

## Round 2

Re-rendered (`.inspiration-out/round-2-*` + scroll-through captures). Hero
bars render and rise correctly; rod veil keeps body text readable at 390px.
Contrast: warmup 25 → 8 samples, checker 22 → 8. The remaining 8 on both
pages are the shared site footer component's pre-existing black/40 labels
(also present on the home page) — left untouched as out of scope. One
calendar cell (day 9, exactly on a scale threshold) initially took dark text
on deep blue; text color now derives from the same scale step as the fill,
and the mid step deepened from `#2E72FF` to the site's existing `#0047DB`
hover blue. Final: no low-contrast samples in any new code, no horizontal
overflow at 1440 or 390.

Scores: Hierarchy 2 · Type 2 · Rhythm 2 · Color 2 · Imagery 2 ·
Signature detail 2 · Reference fidelity 2 · Distinctiveness 2 ·
Responsive 2 · Accessibility 1 (the 1 is solely the pre-existing shared
footer labels noted above).

## Craftwork round (pre-built components rebuild)

User feedback: the pages above looked self-made; rebuild from pre-created
components via the Craftwork wizard (`craftwork-assets` skill + Craftwork
MCP, OAuth connected). Resource plan against the skill's order:

1. Inspiration: PANO set above already studied (lead: Hark ledger +
   Groundcover split hero); no new references needed for a component swap.
2. Templates: searched coded+live SaaS templates — none matched; nothing
   adopted (reru pages already exist inside its own system).
3. Components (the point of this round), all free, viewed posters first:
   - Amicro **Activity Dither Heatmap** → warmup calendar canvas
     (MIT; `charged: false`). Adapted: props-driven data (ramp volumes
     quantised 0–4, weeks transposed to rows so 2–5 weeks fill the width),
     blue-scale dither colors per theme, day numbers in large cells,
     container-fit sizing. Rejected: its built-in demo periods/fake data.
   - Blank **Tracker** → warmup hero day bars (Craftwork License;
     `charged: false`). Adapted: per-block white-alpha classes on the blue
     panel, square corners, brand focus ring, square Tooltip. Hover pass
     verified in browser (block lifts, tooltip "Day 15: 62 sends").
     Rejected paid Bar chart / Uptime Dither Bar Chart / Sparkline after
     viewing posters: axes-heavy chart system, flat uptime bars, quota
     spend with no better fit. No paid quota spent anywhere in this round.
   - Blank **Text Animate** → hero H1s and statement headings (blurInUp,
     word/line stagger, reduced-motion built in). Its Button/CSS bundle
     was not taken: project buttons and tokens win, component needs no CSS.
   - Magic UI **NumberTicker** (already in `components/ui/`) now used for
     hero total and proof numerals instead of plain text.
4. Fonts: project faces kept (Manrope/Mona Sans/Archivo Narrow fit and are
   the brand system). 5. Icons: project Lucide pack kept (one pack).
6–8. Shaders/mockups/3D: not needed (Motion dial 3; product UI is the visual).

Round 3 renders (`round-3-*` + scroll-through captures): no overflow at
1440/390; low-contrast samples stay at the 8 pre-existing shared-footer
labels on both pages. Lint + production build pass.
