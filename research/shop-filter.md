# Concept 2 Shop — Filter — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, chip geometry, typography, tokens, responsive overflow behavior, and prototype state for the **Shop product-category Filter** in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI page `153:4`, Mobile Final UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals and font names quoted below are Figma source captures; runtime implementation must consume centralized CSS custom properties/tokens and existing local font setup.

### Source frames, instances, and placement

| Locale / viewport | Prototype Shop screen | Filter node on Final UI page | Size / placement |
| --- | --- | --- | --- |
| EN Desktop | `184:5209` (`1440×3530`) | Night `175:682`; Day `183:4985` | `1344×70` at `(96, 276)` — immediately below Hero |
| AR Desktop | `184:8007` (`1440×3548`) | Night `176:2677`; Day `183:6474` | `1344×71` at `(0, 280)` — immediately below Hero |
| EN Mobile | `184:12830` (`390×3825`) | Nested in Hero: Night `182:683`; Day `183:8243` | `342×42` at `(24, 279)` relative to page |
| AR Mobile | `184:15042` (`390×3754`) | Nested in Hero: Night `182:4161`; Day `183:9876` | `342×42` at `(24, 280)` relative to page |

- **Final UI section order (VERIFIED):** Hero → Filter (Desktop) or Hero containing Filter (Mobile) → Locker rail. On Desktop the Filter root starts immediately at the Hero bottom (`y=276` EN / `y=280` AR) and ends at the Locker rail top (`y=346` EN / `y=351` AR). **DERIVED.**
- **Desktop RTL placement (DERIVED):** AR Desktop occupies `x=0…1344` inside the `1440` frame, mirroring EN's `x=96…1440`.

## 1. Structure and layout — VERIFIED

The Filter is a single horizontal row of pill-shaped category chips with no heading, icon, divider, or wrapper background. The first chip (`All products` / `كل المنتجات`) is selected in every reference frame. All other chips are visually unselected.

### 1.1 Desktop (`1344×70` EN / `1344×71` AR)

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `175:682` / `176:2677` | row, `gap: 8`, `align-items: flex-start`, `padding: 0 64px 24px`, width `1344`, transparent | row, `gap: 8`, `align-items: flex-start`, `justify-content: flex-end`, `padding: 0 64px 24px`, width `1344`, transparent |
| Chip row alignment | — | Chips flow inline-start (physical left) starting at `x=64` | Chips right-pack (physical right), ending at `x=1280`; logical DOM order runs from Home-equipment chip back to All, which sits physically rightmost |
| Chip shell | — | pill `border-radius: 999px`; selected = `accent/default` fill, `accent/on` text; unselected = transparent fill + `1px solid border/strong`, `text/primary` | same; right-to-left chip content alignment |
| Chip padding | — | `padding: 18px inline / 11px block` | same |

**EN Desktop visual/logical order and captured boxes (VERIFIED):**

| Order | Chip copy | Captured size |
| --- | --- | --- |
| 1 (selected) | `All products` | `118×44` |
| 2 | `Apparel & Official Uniforms` | `216×46` |
| 3 | `Bags & Carrying Storage` | `202×46` |
| 4 | `Protective & Goalkeeper Gear` | `234×46` |
| 5 | `Home & Individual Training Equipment` | `290×46` |

- Chip heights vary by `1–2px` because unselected chips include the `1px` border and selected `All products` does not show a border; widths are content-driven with `18px` inline padding and `gap: 8`. **VERIFIED / DERIVED.**

**AR Desktop visual/DOM order and captured geometry (VERIFIED):**

| DOM order | Chip copy | Physical placement | Captured width / height |
| --- | --- | --- | --- |
| 1 | `معدات التدريب الفردي والمنزلي` | physical left (mirror of EN rightmost) | `~216 / 47` |
| 2 | `معدات الحماية وحراسة المرمى` | physical left-center | `~215 / 47` |
| 3 | `الحقائب ومستلزمات التخزين` | physical center | `~201 / 47` |
| 4 | `الملابس والأطقم الرسمية` | physical right-center | `~181 / 47` |
| 5 (selected) | `كل المنتجات` | physical **rightmost** | `~107 / 45` |

- AR Desktop is the physical horizontal mirror of EN Desktop: `كل المنتجات` is selected and sits at the inline-start/physical right edge; subsequent categories extend toward physical left. **VERIFIED / DERIVED.**
- AR chip text is right-aligned (`text-right`, `dir="auto"`), and the accented selected chip uses `accent/on` text (`كل المنتجات`). **VERIFIED.**

### 1.2 Mobile (`342×42`, nested in Hero)

| Element | Node (EN / AR) | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Root | `182:683` (Day `183:8243`) / `182:4161` (Day `183:9876`) | row, `gap: 8`, `padding: 0`, width `342`, `overflow-x: auto`, `overflow-y: clip`, `white-space`/no wrap implied by fixed single row | same shell; adds `justify-content: flex-end`; right-packed / RTL flow |
| Chip shell | — | pill radius `999`, `padding: 14px inline / 10px block`; selected `accent/default` + `accent/on`; unselected transparent + `1px border/strong` + `text/primary` | same |
| Initial visible state | — | `All products` at inline-start, remaining chips overflow horizontally beyond the right edge of the `342` strip | `كل المنتجات` at inline-start/physical right of the `342` strip, remaining chips overflow to the left |

- **EN Mobile captured chip x-bounds within the `342` strip (VERIFIED):** `All products` `0…104`; `Apparel & Official Uniforms` `112…308`; `Bags & Carrying Storage` `316…498` (clipped at the strip's right edge); `Protective & Goalkeeper Gear` starts at `506`; `Home & Individual Training Equipment` starts at `726`. The strip clips the third chip, giving a visible horizontal-overflow cue. **VERIFIED.**
- **AR Mobile captured chip x-bounds within the `342` strip (VERIFIED):** `Home & Individual Training Equipment` `−502…−308`; `Protective & Goalkeeper Gear` `−300…−114`; `Bags & Carrying Storage` `−106…73`; `Apparel & Official Uniforms` `81…239`; selected `All products` `247…342` (physical rightmost, clipped chips off the physical left). **VERIFIED.**
- The Mobile strip has no visible scrollbar treatment, fade mask, arrows, or dots in the source. **VERIFIED** (absence).
- Unlike Desktop, Mobile has no standalone Filter section; the strip is a child of the Hero frame and occupies the bottom of the Hero. **VERIFIED.**

## 2. Content and copy — VERIFIED

| Logical category | EN | AR |
| --- | --- | --- |
| All products (selected default) | `All products` | `كل المنتجات` |
| Apparel & official uniforms | `Apparel & Official Uniforms` | `الملابس والأطقم الرسمية` |
| Bags & carrying storage | `Bags & Carrying Storage` | `الحقائب ومستلزمات التخزين` |
| Protective & goalkeeper gear | `Protective & Goalkeeper Gear` | `معدات الحماية وحراسة المرمى` |
| Home & individual training equipment | `Home & Individual Training Equipment` | `معدات التدريب الفردي والمنزلي` |

- EN/AR copy is identical across Desktop and Mobile and across Night/Day final UI frames. **VERIFIED.**
- AR Desktop DOM order is reversed relative to EN (Home → Protective → Bags → Apparel → All) so that All renders at the physical right/inline-start; AR Mobile retains the reversed DOM order and right-packs the strip. **VERIFIED.**
- Connectors in EN use the ampersand (`&`) with title case; AR uses the Arabic conjunction `و` attached as shown above. **VERIFIED.**

## 3. Typography and styling — VERIFIED

| Element | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Chip text | Space Grotesk Regular `14 / 1.55`, `text/primary` (selected `accent/on`) | Readex Pro Regular `13 / 1.75`, `text/primary` (selected `accent/on`), right-aligned, `HEXP 0` | Space Grotesk Regular `13 / 1.55`, `text/primary` (selected `accent/on`) | **Space Grotesk Regular `13 / 1.55` assigned to Arabic** — source font defect (§8.1) |
| Chip shell | pill radius `999`; padding `18/11`; unselected `1px border/strong`; selected `accent/default` fill | same; right-aligned text | pill radius `999`; padding `14/10`; unselected `1px border/strong`; selected `accent/default` | same |
| Root | row `gap: 8`, `padding: 0 64px 24px` | row `gap: 8`, `justify-content: flex-end`, `padding: 0 64px 24px` | row `gap: 8`, `overflow-x: auto; overflow-y: clip` | row `gap: 8`, `justify-content: flex-end`, `overflow-x: auto; overflow-y: clip` |

- Tokens consumed: `accent/default`, `accent/on`, `border/strong`, `text/primary`; no new colors, gradients, shadows, or radii are introduced. **VERIFIED.**
- **Font inconsistency (VERIFIED):** AR Desktop uses Readex Pro Regular `13/1.75`, while AR Mobile assigns Space Grotesk Regular `13/1.55` to Arabic chip copy. Space Grotesk has no Arabic coverage and will fall back to a system font; this is a source defect (same class as other Arabic mobile font defects). **DERIVED / OWNER DECISION** (§8.1).
- Selected chip `All products` desktop height is `44` vs `46` for bordered chips due to the border box; on Mobile selected is `42` high. Reproduce chip sizing with border-box and consistent line-height; avoid inventing a separate selected border if not specified. **DERIVED.**

## 4. States and prototype interactions — VERIFIED absence / UNVERIFIED behavior

- **Default state:** `All products` / `كل المنتجات` is selected in every reference frame (EN/AR Desktop/Mobile). All other chips are unselected. **VERIFIED.**
- **Recorded chip states:** selected (accent fill / dark text) and unselected (transparent / border / primary text). No hover, focus, pressed, disabled, loading, empty, or scroll-affordance variants are provided in the inspected frames. **VERIFIED (absence).**
- **Prototype interactions:** no `ON_CLICK`, `ON_HOVER`, `ON_DRAG`, navigation, delay, or state-change interaction is recorded on any filter chip in EN/AR Desktop or Mobile. **VERIFIED (absence).**
- Whether clicking a chip filters the Locker rail / Equipment shelf, changes the URL, updates chip selection, or scrolls the shelf is **UNVERIFIED / OWNER DECISION** (§8.2).
- Mobile horizontal scrolling is enabled by `overflow-x: auto` in metadata, but no drag/scroll interaction is recorded in the prototype; exact scroll snap, scrollbar visibility, touch behavior, and initial scroll position under RTL are **UNVERIFIED** (§8.3). **VERIFIED** (CSS property only).

## 5. Assets — VERIFIED

- The Filter uses **no raster or exported SVG assets**. It is text + CSS pill shells/borders only. **VERIFIED** (absence).
- No durable assets are needed beyond fonts already managed by the project. **DERIVED.**

## 6. Theme behaviour — VERIFIED for captured tokens / UNVERIFIED for live parity

- Night and Day final UI frames preserve the same chip order, copy, and geometry; differences are token-only. **VERIFIED.**
- Captured Night tokens relevant to Filter: `accent/default #c8ff2e`, `accent/on #060a12`, `border/strong #2c3a58`, `text/primary #eef3ff`, `bg/page #060a12` (transparent row). **VERIFIED.**
- Captured Day tokens: `text/primary #0a1220`, `border/strong #b3bfce`; `accent/default #c8ff2e` and `accent/on #060a12` stay unchanged. Figma's generated Day code may retain Night fallback literals; use theme variables. **VERIFIED / DERIVED.**
- Day frames are static captures; live theme-switch transitions, focus rings, and selected-chip transitions are **UNVERIFIED**. **VERIFIED** (absence of state variant).

## 7. Responsive and RTL behaviour — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Placement | Standalone section directly below Hero, height `70` EN / `71` AR, bottom padding `24px` | Nested bottom of Hero frame; strip height `42` at `(24,279)` EN / `(24,280)` AR |
| Root width | `1344` content width `1216` after `64px` inline padding | `342` content width (`390 − 2×24`) |
| Chip padding / text | `18/11`, `14px` EN / `13px` AR Readex Pro | `14/10`, `13px` both locales (AR font defect) |
| Overflow | All five chips fit in one row | Horizontal overflow clipped at strip edge; remaining chips scrollable/off-canvas |
| Alignment | EN left; AR right (`justify-content:flex-end`) | EN left; AR right; All chip at inline-start |

### 7.2 RTL (AR) behaviour

- **Desktop:** AR is the physical mirror of EN. `كل المنتجات` is selected at physical right; the other four chips extend to physical left. DOM order is reversed relative to EN. Text inside each chip is right-aligned, with `dir="auto"`/`HEXP 0` in source. **VERIFIED.**
- **Mobile:** strip is right-packed with `justify-content: flex-end`. At the initial state, `كل المنتجات` occupies the physical right edge (`247…342`), with remaining chips extending off physical left (`−502…239`). The selected chip is the inline-start control in RTL. **VERIFIED.**
- **RTL defect (source):** AR Mobile chip text uses `Space Grotesk Regular`, a Latin family without Arabic coverage. Implementation must not copy that font assignment (§8.1). **DERIVED.**
- **RTL overflow caveat:** source metadata sets `overflow-x: auto`; with `justify-content: flex-end`, the leftmost (logically later) chips start at negative x. Confirm that horizontal panning/scroll starts at the inline-start end (All visible at right) and allows reaching Home-equipment chip at physical left on touch/trackpad, without clipping focus rings. **UNVERIFIED / implementation check.**

## 8. Open items and owner decisions

1. **AR Mobile filter font defect.** `182:683` / `182:4161` (and Day equivalents) assign `Space Grotesk Regular 13/1.55` to Arabic chip labels, while AR Desktop uses Readex Pro Regular `13/1.75`. **OWNER DECISION:** confirm AR Mobile chips should use Readex Pro Regular (`13/1.75` recommended, consistent with AR Desktop) and confirm resulting line-height/pill heights. Switching to Readex Pro may slightly change chip widths and the overflow start positions; re-measure mobile chip widths after the fix. **UNVERIFIED** until confirmed.
2. **Filter behavior is unspecified.** No prototype interaction is recorded on any chip; only the default selected `All products`/`كل المنتجات` is shown. **OWNER DECISION:** confirm whether chips filter the Locker rail and/or Equipment shelf, whether this is client-side filtering of the 12 products or navigation, whether the selection persists across page sections, and what URL/ARIA state is expected. **Do not invent filtering logic until approved.** **UNVERIFIED.**
3. **Mobile horizontal strip behavior.** `overflow-x: auto` is present in metadata, but scroll snapping, hiding/visibility of scrollbars, initial RTL scroll offset, keyboard access, focus-ring clipping, and whether a gradient/fade affordance should be added are **UNVERIFIED / OWNER DECISION** (do not invent a fade or arrows that Figma does not show). **VERIFIED (absence of fade/arrows).**
4. **Hover/focus/pressed/selected transitions.** No visual states beyond default selected/unselected are recorded. **OWNER DECISION:** confirm keyboard focus styling and hover/pressed treatment, using existing design-system focus tokens only (do not invent colors/animations). **UNVERIFIED.**
5. **Chip wrapping / desktop overflow at smaller widths.** Desktop reference has all chips in one row at `1440` frame width; behavior below the desktop breakpoint is not specified. Tablet/compact widths need an engineering decision that preserves chips and RTL alignment (§9). **UNVERIFIED.**
6. **Day-theme live parity.** Day frames are static; live theme transitions are **UNVERIFIED**.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Shop Filter. Any tablet layout is an engineering adaptation preserving the Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; Desktop content width is `1216` after `64px` inline padding; Mobile is `342` after `24px` inline padding.
- **Layout:** keep the Filter as a standalone row below Hero at tablet widths. At landscape tablet widths, the Desktop chips can fit if inline padding reduces to roughly `40–48px` and chip padding/gap is slightly tightened; at portrait widths where the five chips exceed the row, do **not** squash text or shrink tap targets below comfortable size. Prefer either a horizontally scrollable single row (matching Mobile `overflow-x: auto` but with tablet padding) or a clean wrapped chip row with the same pill styling, right-packed in AR. These are engineering suggestions, not Figma-verified.
- **Typography:** use `Space Grotesk Regular 14/1.55` for EN and `Readex Pro Regular 13/1.75` for AR at all tablet widths (do not propagate the AR Mobile Space Grotesk defect). Keep selected/unselected token colors and pill radius `999`.
- **RTL:** maintain physical mirroring: `كل المنتجات` at physical right (inline-start), remaining chips to physical left, right-aligned chip text, and scrollable row starting from the right. Never left-align Arabic chip labels inside their pills. These are engineering suggestions, not Figma-verified.
- **No invented controls:** no dropdown, select menu, “more” button, or fade mask shown in Figma; adding one would require owner approval. These choices are engineering judgement only.
