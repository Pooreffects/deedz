# DEEDZ V1 — Design Contract

- **Status:** Approved by owner (2026-12-22). This document supersedes the "final visual design language deferred" position in `DESIGN-BRIEF.md` §2.
- **Scope:** `docs/design/DESIGN.md` is the implementation-ready design specification for V1. It is an engineering contract, not a brand manifesto. Application code, dependencies and configuration are **not** changed by this document.
- **Implementation order (approved):** Design foundations → Home → Services → About → Contact → Agent Trace Explorer → QA → Deployment.

---

## 1. Decision summary (settled — do not reopen)

| # | Decision | Requirement |
|---|---|---|
| 1 | Identity | Editorial Product Engineering × Technical Craft × Intelligent Software. |
| 2 | Palette | WEFLASH Studio's palette is the colour source of truth (see §3 for verified values). Shortscut is a secondary reference for composition only; its palette is excluded. |
| 3 | Typography | **Inter + Geist Mono.** No Instrument Serif, no third typeface. (Amended by owner decision, M4.1–M4.2: IBM Plex Mono replaced by Geist Mono after rendered comparisons; Red Hat Mono tested in M4.2 and not adopted — wider/heavier at DEEDZ's 10–13px label sizes.) |
| 4 | Craftsmanship | WEFLASH-level visual quality with original DEEDZ graphics and purposeful motion. Borrow sophistication, not layout, wordmark, illustrations or proprietary assets. |
| 5 | Design system | Compact semantic tokens via CSS variables; application-local reusable components; no separate UI package or Storybook until reuse justifies extraction. |
| 6 | Storytelling | Expressive proposition, founder accountability, engineering narrative, tangible proof. |
| 7 | Playground | A distinct, denser technical instrument sharing the same palette, typography and identity. |

**Brand foundation (fixed):** DEEDZ — *Product engineering, built with intent.* An independent, founder-led product-engineering practice: product thinking, software/systems engineering, interface and full-stack development, practical AI integration, and spec-driven development (SDD) as delivery discipline. Position DEEDZ as more expressive than a developer portfolio, more technically grounded than a creative agency, more human than a generic tech company. Never as a generic creative agency, AI-automation agency, venture studio, SaaS platform or conventional portfolio.

**V1 pages:** Home, Playground, Services, About, Contact.

---

## 2. Evidence standard used in this contract

Every colour value carries one of three labels:

- **`CSS-verified`** — read from the live WEFLASH stylesheet (`weflash-2026…opt.min.css`, site last published 2026-12-17, fetched 2026-12-22). These are original source values.
- **`Sampled`** — exact-mode pixel colour measured from the D11 screenshots in `D:\dev\design-research\DEEDZ\website\D11-weflash\` (flat interface surfaces only; photographs, project imagery and anti-aliased text excluded).
- **`Derived (DEEDZ)`** — a semantic mapping or state built from verified tokens for DEEDZ use. Derived values are always labelled and must never be presented as WEFLASH colours.

Where a screenshot sample and the CSS disagree, both are recorded and the CSS value governs unless noted.

---

## 3. Colour

### 3.1 WEFLASH source palette (CSS-verified)

Extracted from `:root` and `.page-wrapper.is-dark` in the live page stylesheet.

| Source token | Value | Role in WEFLASH |
|---|---|---|
| `--wf-nacht` / dark `--_theme---page-bg` | `#0b0f10` | Dark page background |
| `--wf-kreide` / light `--_theme---page-bg` | `#f1f0eb` | Light page background |
| `--wf-anthrazit` / light `--_theme---page-fg` | `#232e30` | Primary text on light |
| `--ui-fg` / dark `--_theme---page-fg` | `#f3f4f1` | Primary text on dark |
| `--wf-anthrazit-70` / light `--_theme---text-muted` | `#5b6262` | Secondary text on light |
| dark `--_theme---text-muted` | `#ffffffb3` (white 70%) | Secondary text on dark |
| dark `--_theme---text-label` | `#ffffff8c` (white 55%) | Tertiary/label text on dark |
| light `--_theme---text-label` | `#232e309e` (anthrazit 62%) | Tertiary/label text on light |
| `--ui-fg-2` | `#ffffffe0` (white 88%) | Emphasised secondary text on dark |
| `--wf-tief` | `#191919` | Deep neutral surface |
| `--wf-schiefer` | `#3d4540` | Slate neutral |
| `--wf-stein` | `#e5e3de` | Light raised surface |
| `--wf-papier` | `#fcfcfc` | Near-white surface |
| `--wf-nebel` | `#b4b6b6` | Mist grey |
| `--wf-green` / light `--_theme---accent` | `#1a8750` | Accent on light surfaces |
| dark `--_theme---accent` / `--wf-green-bright` | `#4caf78` | Accent on dark |
| `--wf-green-deep` | `#1a7244` | Accent strong (small text on light) |
| `--wf-error` | `#c22e2e` | Error on light |
| `--wf-error-dark` | `#ef7b7b` | Error on dark |
| `--wf-linie` / light `--_theme---line` | `#232e3029` (anthrazit 16%) | Hairline border on light |
| `--wf-rahmen` / light `--_theme---line-strong` | `#232e3094` (anthrazit 58%) | Strong border on light |
| `--wf-linie-dunkel` | `#f1f0eb29` (kreide 16%) | Hairline border on dark |
| `--ui-line` | `#ffffff1f` (white 12%) | Hairline border on dark |
| `--ui-line-strong` / dark `--_theme---hud-line` | `#ffffff59` (white 35%) | Strong border on dark |
| `.button` (primary) | bg `#ffffff`, text `#0b0f10` | Primary button |
| `.button.is-secondary` | transparent, border `#ffffff59`; hover border `#ffffff` | Secondary button |

### 3.2 Screenshot corroboration and discrepancies

Sampled exact-mode colours (share of all pixels) from the eight D11 captures:

| Sampled value | Where | Share | CSS corroboration |
|---|---|---|---|
| `#0B0F10` | hero desktop, founder-about desktop | 66.3% / 78.4% | Exact match: `--wf-nacht` |
| `#F3F4F1` | hero desktop (headline interiors) | 9.4% | Exact match: `--ui-fg` |
| `#F1F0EC` | founder-team, selected-work (light sections) | 34.0% + | CSS `#f1f0eb` (Δ1 per channel — WebP compression) |
| `#111516` family (`#0E1313`–`#131F1B`) | footer, contact-footer desktop | 48.9% modal | **Discrepancy:** lighter than `#0b0f10`. The live footer uses a haze/gradient overlay (`data-haze-floor`), which lifts the rendered background. Preserve base token `#0b0f10`; do not adopt the lifted cluster as a background colour. |
| `#121817` family | hero mobile | 73.8% modal bucket | Same overlay effect over imagery at mobile; base token governs. |
| `#2C2C2C` | all dark captures | 0.6–1.1% | Sampled candidate consistent with composited strong hairlines over `#0b0f10`; not adopted as a token — use the alpha tokens above. |

Saturated pixels in the captures occur only inside photography and project imagery (e.g. the dark-green project card and rotated "FLASHED." sticker in selected-work). Per extraction rules these are excluded from the interface palette; the interface accent is the CSS-verified green family.

### 3.3 DEEDZ semantic tokens (implementation mapping)

Existing convention in `apps/web/src/app/globals.css` is retained: raw variables in `:root` / `.light`, mapped to Tailwind v4 `--color-*` theme entries. The current values (`#0a0a0b`, `#f5f5f3`, accent `#ff5733` burnt orange) are **superseded** by the mapping below at the foundations milestone. The orange accent is not part of the WEFLASH palette and must not be carried forward.

**Dark theme (default)**

| DEEDZ token | Value | Source |
|---|---|---|
| `--bg` | `#0b0f10` | CSS-verified |
| `--surface` | `#191919` | CSS-verified (`--wf-tief`), repurposed as raised surface |
| `--fg` | `#f3f4f1` | CSS-verified |
| `--fg-secondary` | `#ffffffb3` | CSS-verified (composite over `--bg` wherever used) |
| `--fg-tertiary` | `#ffffff8c` | CSS-verified |
| `--accent` | `#f18b6e` | Derived (DEEDZ, 2026-12 Signal/Vermilion direction): dark-theme signal coral. 7.94:1 on `--bg` (AA normal) |
| `--accent-strong` | `#f18b6e` | Derived (DEEDZ): same value on dark |
| `--accent-fg` | `#0b0f10` | Derived (`#0b0f10` on `#f18b6e` = 7.94:1) |
| `--border` | `#ffffff1f` | CSS-verified |
| `--border-strong` | `#ffffff59` | CSS-verified |
| `--success` | `#4caf78` | CSS-verified (`--wf-green-bright`); **semantic only** — successful operations/completion, distinct from brand accent. Icon/text required, never colour alone |
| `--success-fg` | `#4caf78` | Derived (DEEDZ): success *text* foreground. Same value on dark (5.58:1 on a `bg-success/10` chip over `--surface`) |
| `--error` | `#ef7b7b` | CSS-verified (`--wf-error-dark`) |
| `--warning`, `--info` | **PENDING** | Not present in WEFLASH CSS. Do not invent; resolve before Playground build (see §10). |

**Light theme (`.light`)**

| DEEDZ token | Value | Source |
|---|---|---|
| `--bg` | `#f1f0eb` | CSS-verified |
| `--surface` | `#e5e3de` | CSS-verified (`--wf-stein`) |
| `--elevated` | `#fcfcfc` | CSS-verified (`--wf-papier`) |
| `--fg` | `#232e30` | CSS-verified |
| `--fg-secondary` / `--muted` | `#5b6262` | CSS-verified |
| `--fg-tertiary` | `#232e309e` | CSS-verified |
| `--accent` | `#ad3f29` | Derived (DEEDZ, 2026-12 Signal/Vermilion direction): light-theme deep signal. 5.23:1 on `--bg` (AA normal text) |
| `--accent-strong` | `#ad3f29` | Derived (DEEDZ): same value; small accent text permitted on light |
| `--accent-fg` | `#ffffff` | Derived (`#ffffff` on `#ad3f29` = 5.97:1) |
| `--border` | `#232e3029` | CSS-verified |
| `--border-strong` | `#232e3094` | CSS-verified |
| `--success` | `#1a8750` | CSS-verified (`--wf-green`); **semantic only** (see dark row). 3.98:1 on light bg — fills/graphics + large/UI only, never normal-sized text |
| `--success-fg` | `#105c3a` | Derived (DEEDZ, a11y correction): light-theme success *text* foreground. 5.60:1 on a `bg-success/10` chip over `--surface`, 6.27:1 over `--bg` composite, 7.04:1 on plain `--bg` (all AA normal text). Use `--success-fg` for any success-coloured text on light; keep `--success` for fills/markers |
| `--error` | `#c22e2e` | CSS-verified |
| `--warning`, `--info` | **PENDING** | As above. |

**Interactive states (Derived rules using verified colours):** primary button = `#ffffff` bg / `#0b0f10` text on dark, `#0b0f10` bg / `#f3f4f1` text on light; hover raises border to `--border-strong` or swaps to accent as in WEFLASH `.button.is-secondary:hover`; focus = 2px solid `--accent-strong` (light) / `--accent` (dark), 2px offset, always visible. Exact WEFLASH hover/focus values beyond the secondary-button rule were not verified — treat any additional state styling as Derived and record it when implemented.

**Brand accent — Signal / Vermilion (owner direction, 2026-12-26; final direction, supersedes the burnt-terracotta migration of the same month, which remains in Git history at `a925774`).** DEEDZ’s brand/interactive accent is vermilion; the WEFLASH green family serves *only* as the semantic success colour. Theme-independent brand palette (raw `--brand*` variables in `:root`, mapped to `--color-brand*` in `globals.css`):

| Token | Value | Intended use |
|---|---|---|
| `--brand-deep` | `#ad3f29` | Deep signal — dark supporting tone; also the light-theme interactive accent (5.23:1 on light `--bg`, 5.97:1 under white text) |
| `--brand` | `#d85c3f` | Vermilion — primary brand colour. Brand marks and large fills only (logo diamond, wordmark full stop): 5.07:1 on dark bg, 3.33:1 on light bg — **never small text on light**; white on `--brand` is 3.80:1, also avoid for small text (dark text on `--brand` is 5.07:1) |
| `--brand-coral` | `#f18b6e` | Signal coral — dark-theme interactive accent (7.94:1 on dark `--bg`) |
| `--brand-soft` | `#f4b69f` | Soft coral supporting tone (11.04:1 on dark bg) |
| `--brand-pale` | `#f6e7e0` | Pale blush — subtle light supporting surface |

**Semantic colour rules (binding):** vermilion/signal (`--accent`/`--accent-strong`/`--brand*`) = brand identity, navigation, interactive emphasis, selected states, active indicators. Green (`--success` fills; `--success-fg` for success *text*, see token rows) = successful operations, completion, positive execution states — e.g. successful spans and the verified check in diagrams; a successful span must never be coloured with the brand accent. Red (`--error` only) = errors/failures. Everything else stays neutral (bg/fg/border/surface tokens unchanged by this migration). Status is never conveyed by colour alone (icon/glyph + text label required). Filled accent buttons use the theme `--accent` + `--accent-fg` pairing above — never white text on `--brand` at small sizes. The `--success-fg` accessibility correction (light `#105c3a`, dark `#4caf78`) is preserved unchanged by this migration.

**Dark-background creature scene:** the R3F accent (`ACCENT` in `CreatureScene.tsx`) is `#f18b6e`, matching dark `--accent`; the GLB and its embedded colours are untouched. Technology logos keep their own brand colours.

### 3.4 Contrast requirements (computed)

| Pair | Ratio | Verdict |
|---|---|---|
| `#f3f4f1` on `#0b0f10` | 17.45:1 | AAA |
| `#ffffff` 70% on `#0b0f10` | 9.58:1 | AA+ |
| `#ffffff` 55% on `#0b0f10` | 6.24:1 | AA normal text |
| `#232e30` on `#f1f0eb` | 12.23:1 | AAA |
| `#5b6262` on `#f1f0eb` | 5.46:1 | AA normal text |
| `#1a8750` on `#f1f0eb` | 3.98:1 | **Large text / UI only — not body text** (now `--success` light; superseded as accent by terracotta rows below) |
| `#ad3f29` on `#f1f0eb` | 5.23:1 | AA normal text (light `--accent`/`--accent-strong`, Signal/Vermilion) |
| `#ffffff` on `#ad3f29` | 5.97:1 | AA normal text (light `--accent-fg` on filled accent) |
| `#f18b6e` on `#0b0f10` | 7.94:1 | AA normal text (dark `--accent`, Signal/Vermilion) |
| `#0b0f10` on `#f18b6e` | 7.94:1 | AA normal text (dark `--accent-fg` on filled accent) |
| `#d85c3f` on `#f1f0eb` | 3.33:1 | **Large/graphics only** (`--brand` vermilion marks on light; never small text) |
| `#d85c3f` on `#0b0f10` | 5.07:1 | AA normal text (vermilion on dark) |
| `#4caf78` on `#0b0f10` | 7.07:1 | AAA (now `--success` dark, semantic only) |
| `#0b0f10` on `#4caf78` | 7.07:1 | AAA |
| `#c22e2e` on `#f1f0eb` | 4.94:1 | AA normal text |
| `#ef7b7b` on `#0b0f10` | 7.15:1 | AAA |

Rule: all body/UI text pairs must meet WCAG 2.2 AA (≥4.5:1 normal, ≥3:1 large/UI). Since the Signal/Vermilion migration, light `--accent` (`#ad3f29`, 5.23:1) meets AA for normal text on light backgrounds, so the previous “large only” restriction no longer applies to it; `--brand` (`#d85c3f`) remains large/graphics only on light (3.33:1) though it reaches AA (5.07:1) on dark. `--success` fills on light (`#1a8750`, 3.98:1) stay large/UI + icon/text only; normal-sized success *text* on light uses `--success-fg` (`#105c3a`, ≥5.60:1 measured on tinted chip composites).

---

## 4. Typography

**Implemented state (verified in `apps/web/src/app/layout.tsx`, M4.2):** Inter via `next/font/google` (`--font-inter`, preloaded) for all display/UI text; Geist Mono via `next/font/google` (`--font-geist-mono`, weights 400/500/700, latin, `display: swap`, not preloaded) for technical/metadata text, exposed to Tailwind as `--font-mono` in `globals.css`. Weight hierarchy: 500 is the default mono label weight (`.font-mono` rule), 700 only for meaningful emphasis (bold numerals, primary mono CTA), 400 retained where a lighter technical note is appropriate. The local `GeistVF.woff2` asset is the Geist *sans* variable font, not Geist Mono, and is unused by the mono stack. JetBrains Mono and IBM Plex Mono are no longer loaded.

| Role | Family | Weight | Antecedent in WEFLASH CSS (for scale reference) | DEEDZ specification |
|---|---|---|---|---|
| Display (hero) | Inter | 700–800 | `--lh-display: .92` | `clamp(3rem, 9vw, 8rem)`, lh 0.95–1.05, tracking −0.03em; expression via size/weight/tracking/composition, incl. inline imagery or mono annotation (Shortscut lesson, §7) |
| Headings H2/H3 | Inter | 600–700 | `--fs-h2: 4rem`, `--fs-h3: 2.5rem`, lh 1.12 | H2 `clamp(2.25rem, 5vw, 4rem)`; H3 `clamp(1.5rem, 3vw, 2.5rem)`; lh 1.05–1.15, tracking −0.02em |
| Lead | Inter | 400–500 | `--ui-t-lead: max(1.25rem, 17.5px)` | 1.125–1.25rem, lh 1.5 |
| Body | Inter | 400 | `max(1rem, 14px)`, lh 1.55 | 1rem (16px min), lh 1.55–1.65, measure ≤ 68ch |
| UI / nav / buttons | Inter | 500–600 | button 15px/600 | 0.875–0.9375rem; buttons min-height 48px |
| Labels / eyebrow | Inter or Geist Mono | 500 (mono default), 700 selective | — | 0.6875–0.75rem uppercase, tracking 0.12–0.18em |
| Technical / trace | Geist Mono | 400–500, 700 selective | — | 0.75–0.875rem; timestamps, IDs, durations, inspector values, code-related text only — never body copy |

WEFLASH sets its type in Poppins; DEEDZ does **not** adopt Poppins (decision 3). Scale/leading values above are adapted from the verified WEFLASH rhythm, not copied wholesale.

---

## 5. Layout, spacing, surfaces

- **Content width:** `--layout-max: 1728px` with fluid page padding `clamp(1.25rem, 4vw, 4rem)` (matches verified `--max` / `--h-pad` and the mobile 1.25rem gutter in source CSS). Reading measure capped at 68ch inside.
- **Grid:** 12 columns desktop; collapse to 4 (tablet) and 2/1 (mobile) by layout need, not by fixed breakpoint prescription.
- **Spacing scale:** adopt the verified WEFLASH rhythm as DEEDZ `--space-*`: `0.125 / 0.25 / 0.5 / 1 / 1.5 / 2 / 2.5 / 3 / 3.5 / 4 / 5 / 6 / 8 / 12rem` (named tiny→xxhuge in source). Section rhythm: generous vertical space with purposeful negative space; do not compress to SaaS density outside the Playground.
- **Radii:** buttons pill (`999px`, source-verified); cards/media near-square editorial corners 2–4px (observed in selected-work captures); panels ≤16px. The current footer panel radius of 40px is superseded.
- **Borders:** 1px `--border` / `--border-strong` tokens only; hairlines over imagery use the dark alpha tokens.
- **Shadows:** WEFLASH interface is essentially flat. DEEDZ default is no shadow; elevation is expressed by surface colour steps. Any overlay shadow introduced later is Derived (e.g. `rgba(0,0,0,.35)`) and must be recorded in this document when added.
- **Layering:** fixed header above content; overlays/menus above header; noise/texture overlays (existing `.noise-overlay`) must remain `pointer-events: none` and below interactive z-indexes. Follow existing z-index conventions in `globals.css` unless a component documents otherwise.

---

## 6. Motion and interaction

WEFLASH-level craftsmanship is required, expressed through an original DEEDZ motion language:

- **Kinetic typography:** display lines/characters reveal on load and scroll (existing framer-motion variants in `HeroSection.tsx` are the starting pattern; re-skin to Inter). Character/word masks must not cause layout shift post-LCP.
- **Marker/annotation transitions:** underline/stroke/annotation strokes draw in to emphasise key words or system relationships — the DEEDZ motif is spec→build→trace (annotations, lanes, connectors), not lightning/orbit graphics.
- **Section reveals:** fade + small translate (≤24px), staggered children; transform/opacity only.
- **Hover/micro-interactions:** border-to-strong, arrow nudge, image scale ≤1.03, button label tracking shift. Every hover effect requires a touch/keyboard equivalent.
- **Durations/easing:** micro 150–250ms; standard 300–500ms; hero/section entrances 600–900ms. Easing `cubic-bezier(0.16, 1, 0.3, 1)` (already used in repo and WEFLASH header transitions). WEFLASH hero intro timing (blur/scale/character masks) may inspire pace, not be reproduced.
- **Scroll:** no scroll-jacking by default. The existing About scroll-chapter pattern (§8.3) is the only scroll-driven storytelling candidate and must pass its evaluation gate.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, disable kinetic type, marker draws, parallax and smooth scrolling; content appears statically or with ≤150ms opacity fades. This is a hard requirement, verified in QA.
- **Performance:** 3D, video and heavy animation must be lazy/interaction-gated, DPR/perf-monitor capped (existing `AboutCanvas` pattern), and must never block LCP or text legibility.

---

## 7. Composition guardrails

- **Borrow from WEFLASH:** monochrome dark/light section alternation, oversized type, proof-in-first-viewport thinking, crafted service/process presentation, pill primary actions, hairline discipline, footer scale.
- **Borrow from Shortscut (secondary, composition only):** bold typographic statements, inline imagery interrupting type, strong negative space. **Do not import** its cream/black/orange palette, typeface, copy or motion package.
- **Do not borrow:** WEFLASH wordmark, lightning/mega-type/orbiting-logo treatments, illustrations, awards/metrics/client claims, partner-network framing, fixed-price or response-time guarantees (unless independently true for DEEDZ), or any other company's credibility signals.
- **Imagery:** real product/interface artefacts (Trace Explorer UI) outrank stock or AI-generated decoration. No generic AI clichés (purple gradients, glowing brains, chatbot illustrations, meaningless futuristic decoration). Imagery illustrating specs, systems, workflows or verification is approved; decorative AI imagery is not.
- **3D:** selective only, where it carries narrative meaning (see §8.3 gate). Never retained merely because it exists.

---

## 8. Page requirements

### 8.1 Home

Hero sells value, not identity. Approved first-copy direction (refined):

> **Headline:** "Turn complex product ideas into software people can rely on."
> **Supporting copy:** "DEEDZ helps founders and teams design, build and improve digital products — combining product thinking, full-stack engineering and practical AI integration, delivered against clear specifications."
> **Primary CTA:** Discuss a project → Contact. **Secondary CTA:** Explore the Playground.

(SDD and agentic engineering are explained further down the page, not loaded into the hero.)

Section order: (1) typography-led hero with founder accountability visible in/near first viewport and one real proof artefact (Trace Explorer preview or product visual); (2) problems DEEDZ addresses; (3) capabilities intersection — product thinking × engineering × practical AI; (4) how DEEDZ works — specifications, architecture, build, verification (SDD explained here via evidence such as spec→implementation artefacts); (5) tangible proof — Playground entry; (6) services summary → Services; (7) short founder statement; (8) repeated CTA. The existing venture-lab hero copy and "Nothing here is final copy" placeholders are superseded.

### 8.2 Services

Structure per service: **client problem → capability → deliverables → engagement expectation** (including what DEEDZ needs from the client and the next step before Contact — the clarity pattern adapted from WEFLASH's process presentation). Organise phase/problem-first (D03 lesson); state engagement mode honestly (done-for-you vs done-with-you) only if true. No invented timelines, prices, packages or guarantees. Technical detail (stack, artefacts) in IBM Plex Mono supporting lines, not as the primary voice. CTA repeats into Contact; no booking-flow copying.

### 8.3 About — React Three Fiber evaluation gate

Existing implementation (verified): `AboutSection` (scroll-height chapters ×150vh, sticky narrative + canvas stages), `AboutCanvas` (R3F Canvas, `PerformanceMonitor` DPR cap, HDRI environment, Suspense fallbacks), `AboutModel` (`/models/model.glb`, chapter-driven rotation), `AboutNarrativeBlock`, content in `src/content/about.ts`. Current copy reflects superseded venture-lab positioning and must be rewritten regardless of the 3D outcome.

**No presumption either way.** Keep R3F only if a prototype passes all of: (a) narrative value demonstrably greater than a CSS/motion + imagery treatment; (b) mobile/low-power performance within budget with static fallback; (c) reduced-motion and no-JS/WebGL-off fallbacks preserve full storytelling; (d) bundle/lazy-load impact acceptable to LCP; (e) founder accountability remains the human focal point (3D must not substitute for the person). Default if any criterion fails: simplify to the scroll-chapter narrative with 2D/motion visuals and remove the R3F dependency from this page. Decision recorded in this document before About implementation proceeds.

### 8.4 Contact

Direct, credible, frictionless: email-first (visible address, copy affordance), minimal form (name, email, project summary, timeline optional), one primary action, honest response expectation only if true. No qualifier quizzes, calendars or dark patterns unless DEEDZ will act on them.

### 8.5 Playground — Agent Trace Explorer

A sophisticated technical instrument in the DEEDZ palette (dark-scheme tokens primary), higher density allowed, own information hierarchy; same Inter/IBM Plex Mono system (mono for all trace data). Per `DESIGN-BRIEF.md` §1 and the canonical SPEC:

- React + SVG chronological waterfall; D3 (`d3-scale`, `d3-shape`, `d3-array`) as computation only — no D3 DOM renderer, no force graph, V1.
- Horizontal elapsed-time axis, agent/model/tool lanes, duration bars, timestamped event markers, parent–child connectors, distinct success/failure/retry states (icon/text + colour, never colour alone).
- Event selection + hover, inspector, deterministic visual-only playback/stepping from local fixtures. No backend, live execution, auth, ingestion, streaming or observability infrastructure.
- Accessibility: keyboard-operable controls, visible focus (`--accent` on dark), textual event-list alternative, reduced-motion playback (step without animation), status not by colour alone.
- Responsive: desktop instrument layout; tablet compresses lanes; mobile stacks inspector below timeline (or bottom sheet) with horizontally scrollable timeline region and sticky lane labels; tap targets ≥44px; no hover-only interactions.

---

## 9. Responsive behaviour

Test viewports (targets, not mandated breakpoints): **1440×1000, 768×1024, 390×844, 360×800**. Actual breakpoints follow layout need (starting candidates 640 / 768 / 1024 / 1280px, validated per component).

| Surface | Desktop 1440 | Tablet 768 | Mobile 390 / narrow 360 |
|---|---|---|---|
| Hero type | Full display scale, inline interruptions | Scale down via `clamp`, keep line breaks intentional | Fluid wrap, no overflow/clipped words; CTAs stack full-width |
| Navigation | Inline links + primary CTA | Collapse to menu below desktop nav width | Mark + CTA + menu; touch targets ≥44px |
| Services | Multi-column problem/capability rows | 2-col → stacked rows | Single column, deliverables readable without hover |
| Imagery | Full-bleed/editorial crops | Re-crop to subject, never letterbox-clipped heads/text | Centre-crop preserved; decorative media may drop on narrow |
| Motion | Full kinetic system | Reduce distances/marquee motion | Minimal transform animation; honour reduced-motion & low-power cues |
| Playground | Lanes + side inspector | Narrower lanes, inspector retained | Stacked inspector, scrollable timeline, list alternative prominent |

Hover-only affordances are prohibited: every hover state needs a focus/tap equivalent. Browser QA (Chromium/Firefox/WebKit + real-device mobile checks) is an implementation-phase task; viewport emulation alone proves nothing about browser compatibility.

---

## 10. Architecture and foundations milestone

**Retain:** Next.js (App Router) + Tailwind CSS v4 CSS-first config in `globals.css` (`@theme` mapping raw vars → `--color-*`). No `tailwind.config.*` reintroduction.

**Foundations milestone changes (planned, not made by this document):**

1. Replace `:root`/`.light` raw values with §3.3 tokens; extend `@theme` with `--color-surface`, `--color-elevated`, `--color-accent-strong`, `--color-border*`, `--color-success`, `--color-error`; delete orange accent references.
2. `layout.tsx`: Inter via `next/font/google`; mono = Geist Mono via `next/font/google` (`--font-geist-mono`, 400/500/700 — owner decision M4.1, confirmed M4.2; the unused local `GeistVF.woff2` sans asset may be deleted by a later cleanup); headings use Inter/`--font-inter`; `themeColor` `#0b0f10`.
3. Repair/replace undefined utility classes currently used in `Navbar.tsx`/`Footer.tsx` (`bg-brand-primary`, `text-brand-muted`, `glass`, etc.) with semantic tokens.
4. Keep components application-local (`apps/web/src/components/...`). Extract a shared UI package or Storybook only when a second consumer or repeated cross-page duplication concretely justifies it.
5. Update this document's §3/§10 whenever a Derived value is introduced during implementation.

---

## 11. Pending resolutions and assumptions

| Item | Status | Needed before |
|---|---|---|
| `--warning`, `--info` semantic colours | **Unresolved** — absent from WEFLASH CSS; no values invented here | Playground build |
| Exact WEFLASH hover/focus/active state colours beyond secondary-button rule | Unresolved | Foundations polish; use Derived rules meanwhile |
| Footer haze/gradient treatment (source of lifted `#111516` cluster) | Unresolved mechanism; token decision made (use `#0b0f10`) | Footer implementation |
| Mono family (Geist Mono vs Red Hat Mono) | **Resolved (M4.2): Geist Mono retained** — Red Hat Mono tested at DEEDZ's actual sizes and not adopted (wider/heavier at 10–13px; no clear refinement gain). IBM Plex Mono superseded (M4.1 owner decision) | — |
| Heading font usages repointed to Inter without layout regression | Verified at foundations milestone (`--font-heading` aliases Inter); local `GeistVF.woff2` sans asset unused | Foundations |
| About R3F keep/remove | Open — gated by §8.3 criteria | About implementation |
| Hero supporting copy wording | Proposed refinement (§8.1); final copy owner-editable | Home implementation |
| Success semantics | Derived reuse of accent green/error tokens; icon+text mandatory | Playground build |

## 12. Implementation-readiness checklist

- [ ] §3.3 tokens present in `globals.css` for both themes; `--warning`/`--info` still explicitly pending.
- [ ] Orange accent and undefined `brand-*` utilities removed from components.
- [ ] Fonts: Inter + Geist Mono only (Geist Mono 400/500/700 via `next/font/google`); IBM Plex Mono and JetBrains Mono gone; no layout shift on heading swap.
- [ ] Contrast rules (§3.4) applied; accent-on-light small-text restriction respected.
- [ ] Home hero uses §8.1 copy direction with founder accountability + real proof artefact.
- [ ] Services follow problem → capability → deliverables → engagement structure.
- [ ] About decision (§8.3 gate) recorded before build; stale venture-lab copy retired either way.
- [ ] Contact is email-first and minimal.
- [ ] Playground meets §8.5 (SVG waterfall, local fixtures, deterministic playback, text alternative, keyboard + reduced-motion support).
- [ ] All four test viewports checked per §9; touch targets ≥44px; no hover-only interactions.
- [ ] `VISUAL-REFERENCES.md` and all other working-tree files untouched by documentation/design work.
