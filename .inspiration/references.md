# References: reru /products/warmup + /products/checker (redesign)

Brief: Rebuild the warmup and checker product pages with different components,
different structure and different explanations per page — not a 1:1 copy of the
validator page. Existing reru brand rules (`rule.md`) still govern: white /
`#05070D` ground, brand blue `#0052FF` as the only accent, square corners,
Manrope display, Archivo Narrow uppercase labels, dotted hairlines, segmented
CTAs, framed `max-w-[1660px]` column.
Library: PANO (https://pano.vasa.works)
Viewed: 11 images, kept 6. Tool calls so far: 9 (list_facets, 5 searches,
2 get_image batches, 1 get_inspiration).

## 1. Pravah vision mission headline
- id: `website-sections/pravah-mission-statement-headline-text-design`
- role: mood / checker thesis
- link: https://pano.vasa.works/item/website-sections/pravah-mission-statement-headline-text-design
- image: https://images.vasa.works/website-sections/pravah-mission-statement-headline-text-design.webp
- seen: Warm off-white field; a small outlined "VISION" tag at top-left; one
  hairline rule spanning most of the width; a two-line black sans statement
  under it; large soft blurred grey shapes behind the text.
- takes: One bordered label + one hairline + one sentence is a complete
  section. The statement carries the section alone; decoration stays behind
  the type and never competes with it.
- leaves: The blurred logo-like shapes, the warm off-white tint, the ML/grid
  copy, and the centered-right placement of the abstract motif.
- becomes: Checker hero thesis and warmup thesis section: outlined
  `[SPAM CHECKER]` / `[DOMAIN WARMUP]` label chip, dotted hairline, one large
  Manrope statement, faint dotted field (reru's motif) behind instead of blur.

## 2. Groundcover split hero with network map
- id: `website-sections/groundcover-hero-section`
- role: warmup hero
- link: https://pano.vasa.works/item/website-sections/groundcover-hero-section
- image: https://images.vasa.works/website-sections/groundcover-hero-section.jpeg
- seen: Cream field; narrow left text column (two-line headline, short grey
  paragraph, two pill buttons); large bordered product screenshot panel
  occupying the right half at real UI size; small plants bleeding around the
  panel's bottom corners; a customer logo row directly under the hero.
- takes: Split hero where the right panel is the product at readable size,
  the text column stays narrow, and proof sits immediately below the fold
  line instead of in a separate stats band.
- leaves: The laptop perspective mockup, yellow pills, foliage illustration,
  logo wall, and centered navbar layout.
- becomes: Warmup hero here: left label chip + "Warmup, perfected." +
  subcopy + segmented CTA; right panel is reru's blue gradient ramp panel
  (live 30-bar volume preview) sitting inside the frame, straight edges,
  square corners.

## 3. Hark Capital solutions numbered list
- id: `website-sections/hark-capital-our-solutions-feature-design`
- role: warmup phases ledger
- link: https://pano.vasa.works/item/website-sections/hark-capital-our-solutions-feature-design
- image: https://images.vasa.works/website-sections/hark-capital-our-solutions-feature-design.webp
- seen: Near-black field; tiny label with a blue dot at top-left; two-line
  headline; three hairline-separated rows, each with a service title at left,
  two short paragraphs in a center column, and a giant white serif numeral
  (01 / 02 / 03) filling the right side of the row.
- takes: Oversized index numerals as the only decoration on a flat ledger
  row; title / copy / numeral in three aligned columns scales without cards.
- leaves: Serif numerals, the charcoal field, finance copy, and the ghost
  outline button.
- becomes: Warmup "how the ramp runs" ledger: hairline rows with phase title
  left, one-paragraph explanation center, giant Manrope numerals right
  (01 Exchange, 02 Reputation, 03 Full volume), plus three small ascending
  bars per row showing relative daily volume.

## 4. Studio DADO Partners in Creation process
- id: `website-sections/studio-dado-process-vertical-list-design`
- role: checker how-it-runs
- link: https://pano.vasa.works/item/website-sections/studio-dado-process-vertical-list-design
- image: https://images.vasa.works/website-sections/studio-dado-process-vertical-list-design.webp
- seen: White field; huge serif caps headline in two lines; a thin row with
  "3 step process" left and a text link right; three hairline rows each with
  a small index (01), a phase name, a short paragraph, and a small square
  photo thumb pinned to the right edge of the row.
- takes: Process explained as quiet ledger rows — index, name, one short
  paragraph, one small visual at the row's right edge. The visual anchors the
  row without becoming a card.
- leaves: Serif display type, interior photography, agency copy, and the
  oversized two-line headline block.
- becomes: Checker "how a check runs": numbered rows (Copy the test address /
  Send one test / Read the verdict) with a small square icon tile bleeding at
  the right edge of each row instead of a photograph.

## 5. Abstract minimal data viz
- id: `data-visualization/82266ff32202098bf228e6fc8dde613e`
- role: warmup ramp calendar (texture)
- link: https://pano.vasa.works/item/data-visualization/82266ff32202098bf228e6fc8dde613e
- image: https://images.vasa.works/data-visualization/82266ff32202098bf228e6fc8dde613e.jpg
- seen: A strict square-cell grid filling the frame; cells are black squares
  that morph through rounded squares to circles toward the center, leaving a
  diamond of white negative space; uniform cell size, no labels.
- takes: A uniform square-cell grid where each cell's fill is the data. The
  grid itself is the chart — no axes, no clutter.
- leaves: The black/white palette, shape morphing, and label-free abstraction
  (our cells need day numbers and values).
- becomes: Warmup ramp calendar: one square cell per day in week rows, fill
  intensity on reru's blue scale (pale `#EAF1FF` → `#0052FF`) encoding that
  day's send volume, day number inside each cell, Less→More legend.

## 6. Status indicator states with icons and labels
- id: `ui-product/350549ee4e20123c9b588eddcf18eb7e`
- role: checker placement board (component)
- link: https://pano.vasa.works/item/ui-product/350549ee4e20123c9b588eddcf18eb7e
- image: https://images.vasa.works/ui-product/350549ee4e20123c9b588eddcf18eb7e.png
- seen: A bordered white panel listing four workflow states in evenly spaced
  rows; each row pairs a small rounded icon chip (dashed circle, half-filled
  circle, check circles) with a tinted pill label (Draft, In-progress,
  In-review, Completed) in a matching hue.
- takes: Status = icon chip + tinted label, repeated identically per row.
  The state system reads at a glance because only the chip changes.
- leaves: Orange/blue/green state hues and rounded pills (reru allows one
  accent, `#0052FF`, and square corners), plus the workflow copy.
- becomes: Checker verdict rows: provider logo + name + a square status chip
  (solid blue check = Inbox, grey alert = Spam, dashed outline = Missing).
  Initial demo state is "Ready to test" for every row; the three verdict
  chips appear in a legend marked as what a real result looks like, so no
  fake placement is presented as a result.

## Across the set
- common thread: Flat fields, hairline rules, and type doing the structural
  work — no card grids, no gradients as decoration, no imagery except the
  product itself shown at real size.
- tension: The ledgers (Hark, DADO) are dark/serif/editorial while reru is
  light, sans, and dotted. Resolution: keep reru's tokens and type exactly;
  borrow only the row mechanics (index placement, giant numeral, edge thumb)
  and translate them into Manrope, hairlines/dotted rules, and square chips.
