# reru — Site Design Rules

> **Source of truth for all visual design decisions on the reru marketing site.**
> If a change conflicts with this file, update this file first (or with the same commit).
> Always re-read the touched component file before editing — the working tree changes
> frequently and may differ from older notes, summaries, or screenshots.
>
> Scope: the Next.js site at the repo root (`app/`, `components/landing/`, `components/ui/`).
> The `carbon-side-project/` folder is a separate IBM Carbon experiment and does **not** follow these rules.

---

## 1. Design principles

1. **Dark, technical, precise.** Deep blue-black ground, hairline rules, dotted motifs, tabular numbers. Nothing rounded-and-bouncy unless explicitly listed as an exception.
2. **One framed column below the hero.** Everything under the hero lives inside a centered `max-w-6xl` column with continuous light side borders; the hero is the only full-bleed section.
3. **Brand blue is the only accent.** `#0052FF` for interactive/active/emphasis. No second accent hue (no orange/green gradients, even if a reference screenshot uses them).
4. **Dotted, not solid, for decorative structure.** Grid lines, chart grids, and illustration strokes are dotted. Solid hairlines are reserved for the page frame and a few specified bands.
5. **Scroll is the animation engine.** Reveals, the pinned warmup scene, and gradient masks do the storytelling. Every animation must have a `prefers-reduced-motion` path to the final state.
6. **Sharp corners by default.** `border-radius: 0` everywhere unless an exception is listed in §8.

## 2. Page architecture & section order

Current flow (`app/page.tsx`):

| # | Section | File | Notes |
|---|---------|------|-------|
| — | Header | `components/landing/site-header.tsx` | Sticky, full-width blue (see §10) |
| 1 | Hero (`#solutions`) | `hero.tsx` + `rod-background.tsx` | Full-bleed, **outside** the frame |
| 2 | Warmup feature | `warmup-feature-section.tsx` | Pinned scene on `lg` (see §12) |
| 3 | Verify in action (`#verify-action`) | `verify-action-section.tsx` | Centered email-check demo (heading, white input bar, privacy note) |
| 4 | Spam checker | `spam-check-section.tsx` | Card with test-address copy row |
| 5 | Verify (`#verify`) | `email-verifier-section.tsx` | Stats band + solutions bento + pricing + platform features |
| 6 | FAQ (`#faq`) | `faq-section.tsx` | Left header/Ask-AI, right accordion |
| 7 | Pricing band (`#pricing`) | `validate-offer-heading.tsx` | Empty spacer band (footer art bleeds through it) |
| 8 | Footer | `components/ui/footer-01.tsx` | Stub: brand, blurb, subscribe, socials |

Global overlays: `LoadingScreen` (in `app/layout.tsx`), `ScrollReveal` (mounted last in `app/page.tsx`).

Orphaned/experimental files exist in `components/landing/` (API block, other bento sections, etc.).
They are **not** in the flow; do not wire them in without an explicit request.

## 3. The frame (below-hero column)

- Wrapper stack in `app/page.tsx`:
  - Outer: `relative bg-[#05070D]` — full-width deep blue-black layer. **No transparency behind the frame**: outside the side borders must be solid `#05070D`, never the hero rod artwork showing through.
  - Inner: `relative mx-auto w-full max-w-6xl border-x border-white/10`.
- The same pattern wraps the footer separately (so the footer background is contained to the column and cannot overflow sideways).
- Inner sections use their own `mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-10` containers — visually flush with the frame; their padding keeps content inset from the frame lines.
- The warmup section’s inner container is `max-w-[1860px]` (larger than the frame) — the frame still caps its rendered width. Keep this in mind before changing it.

## 4. Layout & spacing

- **Container:** `max-w-6xl` (1152px), padding `px-5 sm:px-8 md:px-10`.
- **Section vertical rhythm:** currently `py-16 sm:py-20 md:py-24` base, increased for major sections:
  - Verify section: `pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24`
  - FAQ section: `py-24 sm:py-28 md:py-36`
  - Internal blocks (solutions, pricing, platform features): `pt-20 sm:pt-24 md:pt-32` / `mt-20 sm:mt-24 md:mt-32`
- **Grid gaps:** cards `gap-3` (12px) base; platform grid `lg:gap-5` (20px) with `lg:p-5` (20px) inset.
- **Anchor offset:** anchored sections use `scroll-mt-10` (FAQ, pricing) so the sticky header never covers section tops.
- Breakpoints: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Pinned/scroll-driven scenes are `lg`-only; below `lg` everything renders in its final state in normal flow.

## 5. Color palette

| Token / hex | Usage |
|---|---|
| `#05070D` | Page ground everywhere below the hero; also `--background` in `.dark` |
| `#0052FF` | **Brand blue** — header background, primary buttons, active states, links, icon accents, hover fills |
| Deep navy scale `#01040d → #020617 → #04102b → #00349e → #0052FF → #7aa5ff` | Chart-panel and CTA gradients (deep at top, brand blue mid, light tint at bottom) |
| `#171717` | Standard card grey (bento cards, warmup cards, FAQ inactive rows, spam-check card) |
| `#0D0F14` | Platform feature card grey |
| `#141414` | Bento loading fallback surface |
| `#101a2e` | Open FAQ row tint (deep blue) |
| Pure black `#000` | Header-adjacent segments, CTA text segment, number chips’ text on white, featured intro card was black before becoming blue |
| White text ladder | `white` (primary), `white/85` (answers on hover), `white/60` (body secondary), `white/55` (muted), `white/45` (captions/labels), `white/35–40` (tertiary) |
| Hairlines | `white/10` frame + section rules, `white/15` stats band + buttons borders, `white/20` dotted grid lines, `white/25` dashed chart grid |

Rules:
- Blue is **the** accent. `WhatsApp-green`/orange from reference screenshots must be translated to `#0052FF`.
- Text on blue is always white; text on white segments is always black.
- Do not introduce new hues. Additional tints must be derived from `#0052FF` or the white-opacity ladder.

## 6. Borders

- **Page frame:** `border-x border-white/10` — solid, continuous, full height of the below-hero column (including through the footer wrap).
- **Stats band:** `border-y border-white/15` inside the verify container padding. Vertical dividers between stats are 1px `white/20` spans (`top-3 bottom-3`, hidden below `sm`).
- **Dotted borders (decorative structure):**
  - Platform-features grid: paired parallel dotted lines (`border-dotted border-white/20` segments rendered as fine dot spans) — double horizontals at top/middle/bottom and double verticals between columns, overshooting intersections at uneven lengths, extending to the frame borders.
  - Warmup chart panel: dashed grid (`border-dashed white/15–25`).
  - Spam-check backdrop: dashed circles `border-dashed border-white/10`.
- **No-border zones:**
  - FAQ rows: **no borders at all** — rows are separated by background blocks (`#171717` closed, white/[0.03] open) and a 4px gap (`space-y-1`).
  - Cards generally: bento/platform/warmup cards have **no border strokes**; separation comes from gaps and background steps.
- **Sharp corners:** `rounded-none` is the default (the shared `Button` is `rounded-none`). No rounded cards/panels/buttons unless listed in §8 exceptions.

## 7. Typography

| Font | Role | Where |
|---|---|---|
| **Manrope** (`--font-manrope`, 400–700) | All display/headings | Hero h1, section h2s (`text-3xl sm:text-4xl md:text-5xl`), bento titles, FAQ “FAQ” at `text-5xl sm:text-6xl` |
| **Mona Sans** (`--font-mona-sans`) | Default body (`font-sans` on `<body>`/html) | Everything without an explicit font |
| **Geist** (next/font, local to section) | Verify-section body copy | `email-verifier-section.tsx` container only |
| **Overused Grotesk** (`--font-overused-grotesk`, variable 200–900) | Buttons/CTAs, footer | Hero buttons, header Get Started, footer, CTA segments |
| **Heming** (`--font-heming`) | Wordmark only | Header logo, footer logo — never for body/headings |
| **JetBrains Mono** (`--font-jetbrains-mono`) | Loaded globally; the `--font-mono` token stack still resolves to system mono — treat mono text as generic `font-mono` unless a component loads its own |
| **Chivo Mono** (next/font, local) | Platform feature titles (uppercase, regular) + Ask-AI button label | `platform-features.tsx`, `faq-section.tsx` |
| **Archivo Narrow** (next/font, local) | Warmup chart labels only | `warmup-feature-section.tsx` chart panel labels (`text-[11px]` uppercase) |

Type rules:
- Headings: Manrope medium, `tracking-tight`, sentence case (except where uppercase is specified).
- Stats numbers: Manrope medium `text-[1.75rem] sm:text-3xl` with `NumberTicker`; labels `text-sm sm:text-base text-white/45`.
- Eyebrow/labels: `text-[11px]` uppercase `tracking-[0.16em–0.22em]`.
- Body copy: `text-sm`–`text-base`, `leading-relaxed`, white/55–60.
- **Archivo Narrow is banned in the pricing section** (explicit user rule) and used only for warmup chart labels. Chivo Mono is used only where listed above. Do not add new font families without updating this file.

## 8. Border radius exceptions (exhaustive)

Everything is square (`rounded-none`) except:

- Platform featured intro card: `rounded-[18px]` (user-added).
- Spam-check dashed backdrop circles: `rounded-full` (decorative rings).
- Ask-AI pill **icons**: white `rounded-full` discs (logo chips) — the pill bar itself is now sharp/segmented (no outer rounding).
- Shared `Button` primitive: `rounded-none` in all sizes.

Any new rounded element must be added here first.

## 9. Buttons & segmented controls

Canonical pattern (from the “Explore the dashboard” reference, adapted): **two detached segments with a 3px gap** — white text segment (black text) + blue square arrow segment (white arrow).

- Header Get Started: `h-7`, white, Overused Grotesk 13px normal, blue up-right arrow.
- Reach us (FAQ): `h-7` segments, 3px gap, white text segment + blue arrow square; letter-spacing `0.06em` at 28px height.
- Warmup dashboard bar: black text segment (`p-2`, equal x/y padding) + blue arrow square, flush to panel bottom-right corner.
- Spam-check actions: white field with black Copy segment flush inside; “Check for Spam” white segment + detached blue arrow square.
- Hero buttons (pre-existing pattern): white (`bg-white text-black`) and blue (`bg-[#0052ff] text-white`) `h-9 sm:h-10`, Overused Grotesk `text-sm sm:text-base font-normal`, blue bookend tick (`-right-3 w-1.5`) on trailing edge, up-right arrow that slides on hover. **Contact Sales has no arrow.** Hero buttons reveal via GSAP (see §12) — do not add `opacity-0` to any other buttons.
- Icon-only controls must carry `aria-label`; text buttons must not have `aria-label` that differs from visible text.
- Hover states: background fills to `#0052FF` with text to white (cards, FAQ rows); arrows nudge diagonally (`translate-x-0.5 -translate-y-0.5`) unless explicitly static.

## 10. Header & footer

**Header** (`site-header.tsx`):
- Sticky top, `z-50`, full-width brand blue `#0052FF`, height `2.2rem` (35px) — the hero’s negative top margin (`-mt-[2.2rem]`) is coupled to this height; change both together.
- Inner: centered `max-w-6xl` grid `1fr auto 1fr` — logo left (Heming “reru”), nav **centered**, actions right.
- Nav links: `text-[0.8rem] font-medium text-white/70`, hover white, each followed by a **pure white `+`** (`aria-hidden`).
- Right: white Get Started button (see §9) + mobile menu toggle (`md:hidden`).
- Mobile menu: blue panel, top hairline `white/15`, links with `+` suffixes.
- Header is hidden until the loader finishes (`opacity-0` via hero’s injected style) — do not break the `[data-site-header]` / `[data-site-logo]` selectors used by the loader/hero.

**Footer** (`components/ui/footer-01.tsx`, stub by design):
- Brand (Heming) + one-line blurb + subscribe form + socials. No link columns/legal bar unless requested.
- Rod artwork bleeds upward (`-top-48`, masked) through the empty pricing band above — that coupling is why the empty band exists.
- Email input overrides the shared input to white bg / black text / `black/45` placeholder.
- Content top padding is intentionally small (`pt-10 sm:pt-12`).

## 11. Cards & surfaces

- **Solutions bento** (`solutions-bento.tsx`): `aspect-square`, `#171717`, `p-5 sm:p-6`, dotted isometric SVG artwork oversized and cropped by the card (`overflow-hidden`, art positioned by per-card % offsets), pointer-tracking radial glow (`--mx/--my`, blue 0.28 alpha) + outer blue shadow when active. ALL four cards currently link to `#placement`.
- **Platform feature cards**: `#0D0F14`, `min-h-[210px]`, `p-6`, icon top-left, title/body anchored bottom (`mt-auto`). Hover: blue fill, white text, icons invert (see §13).
- **Warmup cards** (`warmup-feature-section.tsx` `<li>`): `#171717`, `min-h-[176px]`, `p-6`, white number chip (black text, black dot), title `max-w-[55%]`, dotted illustration bleeding off bottom-right (half-cropped).
- **FAQ rows**: sharp blocks, closed `#171717`, open `white/[0.03]`, hover pointer-glow (below), 4px gaps, no borders. Number is plain mono `white/60` text (no box).
- **Spam-check card**: `#171717`, `p-8 sm:p-10`, sharp.
- Elevation is conveyed by background steps and glows only — **no drop shadows** except the specified hover/active glows.

## 12. Motion & scroll

- **Loader** (`loading-screen.tsx`): black overlay, minimum 1.7s visible (200ms reduced-motion), wordmark morphs into the header logo; locks body scroll meanwhile. Do not shorten without checking hero sequencing (hero waits for `[aria-label="Loading reru.io"]` to disappear).
- **Hero intro** (`hero.tsx`): scene veil lifts, dust particles burst behind buttons, buttons reveal — triggered by the first wheel/touch gesture **or automatically 500ms after the loader** (never gate CTAs behind scroll alone). Keyboard-focusable elements must never stay invisible. Reduced motion: settled final state immediately.
- **Scroll reveal** (`scroll-reveal.tsx` + globals): `[data-reveal]` blocks start at `translateY(88px)`, opacity 0, and transition (1.1s) when they enter the **center band** of the viewport (`rootMargin -25%`). One-shot (unobserve after reveal). Reduced motion: everything visible, no transform.
- **Warmup pin** (`lg` only): section track is `lg:h-[180vh]`; inner viewport is `lg:sticky lg:h-screen`. Scroll phases inside the pin:
  1. Heading fills grey→white **line by line** (first line completes, then the second) over 0–30% of pin travel.
  2. Cards rise from 420px below (clipped by the sticky frame) over 30–70%.
  3. Chart panel rises over 45–85%.
  4. Pin releases; normal scrolling resumes. No dead scroll after completion.
  - Top/bottom gradient masks (`h-28`, `#05070D` → transparent) fade blocks in/out at the pinned viewport edges. Below `lg`, all final states render statically.
- **FAQ accordion**: panel animates via `grid-template-rows` (0fr ↔ 1fr, 300ms). Toggle is a morphing plus→minus (vertical bar scaleY collapse), **not** a rotating ×.
- **Hover micro-motion:** arrows nudge (translate), pointer glows track the cursor, background transitions 300–500ms. No scaling bounces except where specified (Ask-AI arrow has none).
- All scroll listeners must be passive + rAF-throttled and removed on unmount.

## 13. Iconography & dotted motifs

- Library icons: **Lucide**, thin strokes (`strokeWidth={1.25}` preferred; 1.5 for trending/chart strokes). Icon-only buttons need `aria-label`.
- Custom dotted illustrations (warmup cards, platform glyphs, bento isometric art) share one language:
  - Stroke: round caps/joins, dash pattern `0.1 4.5` (dots), width 1.2–1.6.
  - Color: brand blue lead shapes, deeper blue (`#00349e`-family) or 45%-opacity layer behind; on hover fills they invert via `currentColor`.
  - Abstract dot motifs where used: **uniform dot radius** (`r=1.4` in platform-features DotField) — dot size never varies within a motif; shading comes from placement/opacity only.
- Card background illustrations are **cropped by the card edge** (oversized, bleeding off bottom/right) — never fully contained floating boxes.
- Logos: wordmark is Heming “reru” text. Third-party AI logos (OpenAI/Claude/Gemini) live in `public/logos/ai/*.svg`, black versions, used only inside the Ask-AI pill circles.

## 14. Backgrounds & textures

- **Rod artwork:** seeded canvas (`rod-background.tsx`) — fixed full-viewport behind the hero, and reused in the footer bleeding upward. Pause when off-screen (hero does this via IntersectionObserver).
- **Chart panel gradient:** vertical stack black `#000` → deep navy → `#00349e` → brand `#0052FF` → light tint `#7aa5ff`, plus a soft blue radial glow; white line, dashed grid. **Film grain overlay** (SVG turbulence, 14% opacity, `mix-blend-overlay`) sits on top.
- **ASCII-art CTA:** exists as `cta-section.tsx` but is currently **not in the page flow** — if reinstated, keep its masked-center ASCII field and Archivo Narrow text.
- **Dotted fields:** `radial-gradient` dot grids (8px) behind glyphs/badges, following the bento dot-field texture.

## 15. Accessibility

- Semantic order: one `h1` (hero), section `h2`s, card titles `h3`. Never skip levels.
- Every input/select has a programmatically associated label (visible or `sr-only`).
- Accordion: `aria-expanded` + `aria-controls`/`aria-labelledby` wiring; closed panels are `visibility:hidden` via the grid-rows technique.
- Focus always visible: `focus-visible:ring-2 ring-[#0052FF]` on inputs/buttons, outline offset on links.
- Decorative SVGs/backgrounds: `aria-hidden`, `pointer-events-none`.
- Motion: every scroll/hover animation degrades to the final visible state under `prefers-reduced-motion`.
- Contrast: white text on `#0052FF` only for large/bold or short labels; muted text (`white/45–60`) is for secondary copy on `#05070D` only.

## 16. Responsive behavior

- Nav links show from `md` up; below that, the menu button + panel. Header grid keeps logo/actions in place at all widths.
- Framed sections: grids collapse `lg` (3–4 cols) → `sm/md` (2 cols) → 1 col. Stats band stacks to 1 col on mobile (dividers hidden below `sm`).
- Pinning, gradient masks, and dotted grid overlays are `lg`-only enhancements.

## 17. Content & copy rules

- Headings: sentence case, concrete, benefit-led (“Warmup, perfected.”, “Pay for the emails you validate…”). Eyebrows only where specified (FAQ has none; platform-features heading has none currently).
- Stats are illustrative launch numbers (24K / 4.8M / 2.5K) — keep the `NumberTicker` animation; do not invent sourced claims (certifications, accuracy guarantees) beyond what’s already in copy.
- CTAs are verb-first and specific (“Start validating”, “Check for Spam”, “Reach us”). Dead demo actions must say so in small print (spam-check demo note).
- Prices are placeholders: Free $0, Starter $1/check run, Growth $49/mo, Scale custom — update copy here when real pricing lands.

## 18. Component map (where each rule lives)

| File | Owns |
|---|---|
| `app/page.tsx` | Frame wrappers, section order, `<ScrollReveal/>` mount |
| `app/layout.tsx` | Fonts (Manrope, Mona Sans, JetBrains Mono, Overused Grotesk, Heming), metadata, loader mount |
| `app/globals.css` | Design tokens (`.dark`), reveal CSS, bento keyframes, grain/chip helpers |
| `components/landing/site-header.tsx` | Blue sticky header, centered nav, Get Started, mobile menu |
| `components/landing/hero.tsx` | Rod scene portal, veil/dust intro, heading, segmented CTAs |
| `components/landing/rod-background.tsx` | Seeded rod canvas artwork |
| `components/landing/warmup-feature-section.tsx` | Pinned scroll scene, chart panel + grain, 3 numbered cards |
| `components/landing/verify-action-section.tsx` | Centered verify-in-action demo: Manrope heading with blue word + sparkle, white sharp-corner email bar with blue segment button, privacy note, faint dotted backdrop |
| `components/landing/spam-check-section.tsx` | Spam-check card, copy-address interaction |
| `components/landing/email-verifier-section.tsx` | Stats band, solutions heading + bento slot, pricing/platform slots |
| `components/landing/solutions-bento.tsx` | 4 isometric dotted cards, pointer glow, active shadow |
| `components/landing/pricing-section.tsx` | Pay-as-you-go slider configurator + summary gradient box |
| `components/landing/platform-features.tsx` | Featured black/blue intro card + 5 dotted-glyph feature cards + dotted grid lines |
| `components/landing/faq-section.tsx` | FAQ header row, Ask-AI segmented button, animated accordion rows |
| `components/landing/scroll-reveal.tsx` | Center-band reveal observer |
| `components/landing/validate-offer-heading.tsx` | Empty `#pricing` band (footer bleed spacer) |
| `components/ui/footer-01.tsx` | Footer stub, subscribe form, socials, rod bleed |
| `components/ui/button.tsx` | Shared button primitive (`rounded-none`, focus ring) — prefer site-level segmented patterns over inventing new button styles |

## 19. Do / Don’t checklist

**Do**
- Keep everything inside the `max-w-6xl` frame below the hero; check the frame looks unbroken at your viewport width.
- Use `#0052FF` for every accent, active, and hover-fill decision.
- Keep corners square unless the element is listed in §8.
- Keep borders hairline (`white/10–20`) or dotted; separate blocks with background steps and gaps.
- Re-read the target file before every edit — this tree is edited frequently and older chat context may be stale.
- Verify with lint + production build after structural changes.

**Don’t**
- Don’t add new hues, new font families, or rounded cards without updating this file.
- Don’t use Archivo Narrow in pricing, or in new places without updating §7.
- Don’t put solid borders around the FAQ accordion or feature cards.
- Don’t gate content behind scroll/hover only (always a no-scroll final state).
- Don’t copy reference-site copy/logos verbatim — adapt artwork and text to reru (the spam-check card is the model: same layout, reru copy).
- Don’t wire orphaned components into the flow without an explicit request.

## 20. Verification

```bash
npx eslint <touched files>   # expect clean (one pre-existing error in hero.tsx: setState in effect, line ~22)
npm run build                # must pass; / and /_not-found static
```

Known pre-existing lint error: `hero.tsx` `setSceneReady` in effect (`react-hooks/set-state-in-effect`). Don’t “fix” it casually — the hero intro sequencing depends on it.
