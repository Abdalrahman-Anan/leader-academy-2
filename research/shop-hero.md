# Concept 2 Shop — Hero — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, geometry, typography, tokens, assets, and prototype behavior for the **Shop Hero** band (section label, title, meta chips, and the nested Mobile filter strip) in EN/AR Desktop and Mobile. It does not authorize website UI implementation. The nested filter strip is documented in detail in `research/shop-filter.md`.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI page `153:4`, Mobile Final UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals and font names quoted below are Figma source captures; runtime implementation must consume centralized CSS custom properties/tokens and existing local font setup.

### Source frames, instances, and section placement

| Locale / viewport | Prototype Shop screen | Hero on the Final UI page | Size / placement |
| --- | --- | --- | --- |
| EN Desktop | `184:5209` — `EN / Desktop / Shop` (`1440×3530`) | Night `175:666`; Day `183:4969` | `1344×276` at `(96, 0)` |
| AR Desktop | `184:8007` — `AR / Desktop / Shop` (`1440×3548`) | Night `176:2661`; Day `183:6458` | `1344×280` at `(0, 0)` |
| EN Mobile | `184:12830` — `EN / Mobile / Shop` (`390×3825`) | Night `182:675`; Day `183:8235` | `390×337` at `(0, 0)` (includes nested Filter) |
| AR Mobile | `184:15042` — `AR / Mobile / Shop` (`390×3754`) | Night `182:4153`; Day `183:9868` | `390×338` at `(0, 0)` (includes nested Filter) |

- **Final UI Night pages (VERIFIED):** EN Desktop `175:665` (Hero `175:666`: copy `175:667`, label `175:668`; title `175:671`; meta `175:675` with chips `175:676` and `175:679`); AR Desktop `176:2660` (Hero `176:2661`: meta `176:2670` with chips `176:2671` and `176:2674`; copy `176:2662`, label `176:2663` with text `176:2665` and dot `176:2664`, title `176:2666` with children `176:2669`, `176:2668`, `176:2667`); EN Mobile `182:674` (Hero `182:675`: title `182:679`, nested Filter `182:683`); AR Mobile `182:4152` (Hero `182:4153`: title `182:4157`, nested Filter `182:4161`).
- **Final UI Day pages (VERIFIED):** EN Desktop `183:4968` (Hero `183:4969`), AR Desktop `183:6457` (Hero `183:6458`), EN Mobile `183:8234` (Hero `183:8235`), AR Mobile `183:9867` (Hero `183:9868`).
- **Prototype section order (VERIFIED):** Hero at the top of the Shop screen → Filter (Desktop standalone; Mobile nested inside the Hero frame) → Locker rail → Equipment shelf → CTA → Footer. The global site header is layout, not a child of the Hero frame. **DERIVED.**
- **Desktop RTL composition (DERIVED):** AR Desktop Shop sections occupy `x=0…1344` inside the `1440` frame, mirroring EN Desktop's `x=96…1440` placement and leaving a `96`-wide rail on the opposite side.

## 1. Structure and layout — VERIFIED

The Shop Hero is a typographic band over `bg/page`: section label → large three-part headline, accompanied on Desktop by two compact meta chips. Desktop is a two-column row (copy inline-start, meta inline-end, bottom-aligned); Mobile stacks label → title → nested horizontal Filter strip. It has no background image, scrim, gradient, HUD ticks, or card wrapper.

### 1.1 Desktop (`1344×276` EN / `1344×280` AR)

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `175:666` / `176:2661` | row, `gap: 40`, `align-items: flex-end`, `padding: 150px 64px 32px`, width `1344`, transparent | row, `gap: 40`, `align-items: flex-end`, `justify-content: flex-end`, `padding: 150px 64px 32px`, width `1344`, transparent |
| Copy block | `175:667` / `176:2662` | column, `gap: 20`, `align-items: flex-start`; `flex: 1` | column, `gap: 20`, `align-items: flex-end`; right-aligned at physical right |
| Section label | `175:668` / `176:2663` | row `gap: 10`, `align-items: center`; dot `8×8`, radius `2`, `accent/default`; text `THE LEADER ACADEMY SHOP` | row `gap: 10`, `justify-content: flex-end`; text `متجر أكاديمية ليدر` (`176:2665`) with dot `176:2664` physically **right** of the text |
| Title | `175:671` / `176:2666` | one row, `gap: 18`, `align-items: center`; `GEAR UP.` + `SHOW UP.` primary, `LEAD.` accent; x offsets `0`, `306`, `638` | one row, `gap: 18`, `justify-content: flex-end`; reading order `استعد. تدرّب. تميّز.`; source child x offsets `235` (`استعد.`, primary), `109` (`تدرّب.`, primary), `0` (`تميّز.`, accent) = physical left→right, making `تميّز.` the rightmost/final accented phrase |
| Meta column | `175:675` / `176:2670` | column, `gap: 10`, `align-items: flex-end`; sits at physical right | column, `gap: 10`, `align-items: flex-start`; sits at physical left (mirror of EN) |
| Meta chip 1 | `175:676` / `176:2671` | `1px border/strong`, radius `8`, padding `12×7`, row `gap: 8`, dot `6×6` `text/primary`+secondary text `text/primary` | same shell, content `justify-content: flex-end`; text `منتجات رسمية` with dot physically right |
| Meta chip 2 | `175:679` / `176:2674` | same shell; `Ready for training days` | same shell; `جاهز لأيام التدريب` |

- **Desktop physical mirror (VERIFIED):** EN places Copy at physical left (`64…`) and Meta chips at physical right (`…1280`). AR places Meta at physical left (`64…`) and Copy right-aligned at physical right (`…1280`). Although the AR layer/child order lists Meta before Copy, the physical frame is a true mirror of the EN composition. **DERIVED.**
- Desktop bottom padding is `32px`; there are no borders, cards, or shadows on the hero root. **VERIFIED** (absence).

### 1.2 Mobile (`390×337` EN / `390×338` AR)

| Element | Node (EN / AR) | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Root | `182:675` / `182:4153` | column, `gap: 12`, `align-items: flex-start`, `padding: 136px 24px 16px`, width `390`, transparent | column, `gap: 12`, `align-items: flex-end`, `padding: 136px 24px 16px`, width `390`, transparent |
| Section label | inside root (`182:677` region) / AR label | `THE LEADER ACADEMY SHOP`, dot at inline-start, same `12px` style as Desktop | right-aligned `متجر أكاديمية ليدر` with dot physically right |
| Title | `182:679` / `182:4157` | three lines: `GEAR UP.` / `SHOW UP.` / `LEAD.`; first two primary, `LEAD.` accent | three lines: `استعد.` / `تدرّب.` / `تميّز.`; first two primary, final `تميّز.` accent; right-aligned |
| Nested Filter | `182:683` (Day `183:8243`) / `182:4161` (Day `183:9876`) | `(24, 279)`, `342×42`; horizontal chip strip | `(24, 280)`, `342×42`; right-packed horizontal chip strip |

- EN Mobile content width is `342 = 390 − 2×24`; AR anchors to the physical right edge at `x=366`. Title spans full available width and is right-aligned in AR. **VERIFIED.**
- The Mobile hero frame height includes the nested Filter (`EN 337`, `AR 338`), not just the copy block. **DERIVED.**
- Meta chips are **not rendered on Mobile** in either locale. **VERIFIED** (absence).

### 1.3 Shared anatomy

| Element | Visual spec |
| --- | --- |
| Section label | `8×8` dot, radius `2`, `accent/default`, `gap: 10`; uppercase mono in EN, Readex Pro in AR; text `text/accent`. |
| Headline | Three short phrases in one sentence. EN uses a single desktop row with `gap: 18`; AR uses a right-aligned desktop row with `gap: 18`; Mobile stacks the three phrases on three lines. Final phrase is consistently `text/accent`; earlier phrases are `text/primary`. |
| Meta chips | Two outlined pills/cards (`radius: 8`, not pill), `border/strong 1px`, transparent/surface background, `6×6` dot, `px: 12`, `py: 7`, `gap: 8`; Desktop only. |
| Nested Mobile filter | Pill chips, horizontally overflowing strip; see `research/shop-filter.md`. |

## 2. Content and copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Section label | `THE LEADER ACADEMY SHOP` | `متجر أكاديمية ليدر` |
| Title | `GEAR UP.` / `SHOW UP.` / `LEAD.` (`LEAD.` accented) | `استعد.` / `تدرّب.` / `تميّز.` (`تميّز.` accented) |
| Meta chip 1 (Desktop only) | `Official products` | `منتجات رسمية` |
| Meta chip 2 (Desktop only) | `Ready for training days` | `جاهز لأيام التدريب` |

- EN title copy includes trailing periods; AR also has trailing periods on each phrase (`استعد.` `تدرّب.` `تميّز.`). **VERIFIED.**
- Arabic title reading order is `استعد.` → `تدرّب.` → `تميّز.` (right to left); physical source positions in the Desktop row are reversed (final accented `تميّز.` at physical left x=`0`, first phrase `استعد.` at physical right x=`235`). **VERIFIED / DERIVED.**
- No other visible copy, buttons, links, legal text, or controls exist inside the hero apart from the nested Mobile filter chips. **VERIFIED** (absence).

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12 / 1.5`, `text/accent`, right-aligned, `HEXP 0` |
| Title | Unbounded SemiBold `52 / 1.1`, tracking `-1.5%`, `text/primary`; final phrase `text/accent` | Readex Pro SemiBold `42 / 1.42`, `text/primary`, right-aligned; final phrase `text/accent` |
| Meta chip text | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/primary` | Readex Pro Medium `12 / 1.5`, `text/primary`, right-aligned, `HEXP 0` |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12 / 1.5`, `text/accent`, right-aligned, `HEXP 0` |
| Title | Unbounded SemiBold `30 / 1.12`, tracking `-1%`; three lines; final line accent | **Unbounded SemiBold `30 / 1.12`, tracking `-1%` assigned to Arabic** — source font defect (§8.1), right-aligned, three lines; final line accent |
| Nested Filter | Space Grotesk Regular `13 / 1.55` chips (see `shop-filter.md`) | **Space Grotesk Regular `13 / 1.55` assigned to Arabic chips** — source font defect logged in `shop-filter.md` |

- The hero introduces no new tokens: `text/primary`, `text/accent`, `border/strong`, `accent/default`, and `text/primary` for chip dots. **VERIFIED.**
- The Desktop title metrics (`Unbounded SemiBold 52/1.1`, `-1.5%`) match other Concept 2 desktop H1 usage; the Mobile title (`30/1.12`, `-1%`) is a section-specific mobile display size distinct from `C2/EN/Mobile/H1` (`28/1.18`). Use the captured values. **VERIFIED.**

## 4. Prototype interactions — none recorded

- No `ON_CLICK`, `ON_HOVER`, `ON_DRAG`, focus, pressed, delay, scroll, or section-entry interaction is recorded on the hero root or its label/title/meta chips in EN/AR Desktop or Mobile. **VERIFIED** (absence).
- The only interactive elements inside the Mobile hero frame belong to the nested filter strip; those chips also have no recorded prototype interactions (`research/shop-filter.md`). **VERIFIED** (absence).
- Whether to add a section entrance reveal to the hero is **UNVERIFIED / OWNER DECISION** (§8.2).

## 5. Assets — VERIFIED

- The hero uses no raster photography or exported illustration. The visible graphics are the section-label dot (`8×8`, radius `2`, `accent/default`) and the `6×6` meta-chip dots; implement these with tokens/markup.
- Figma's generated Hero code references a temporary dot export (`e1cd94147bb7da8e.svg`, `imgDot`), but the rendered node is a simple `8×8` rounded rectangle. Do not add a durable binary asset for this dot. **DERIVED.**
- No other hero assets are present. Assets are not yet added to `docs/design-system-assets.md` for Shop. **VERIFIED** (absence).

## 6. Theme behaviour — VERIFIED for captured tokens / UNVERIFIED for live parity

- Night and Day final UI frames contain the same hero structure, geometry, and copy; theme differences are token-only. **VERIFIED.**
- Captured Night tokens relevant to Hero: `bg/page #060a12`, `text/primary #eef3ff`, `text/muted #8b97ae`, `text/accent #c8ff2e`, `border/strong #2c3a58`, `accent/default #c8ff2e`. **VERIFIED.**
- Captured Day tokens: `bg/page #eef2f6`, `text/primary #0a1220`, `text/muted #556175`, `text/accent #3e7a00`, `border/strong #b3bfce`; `accent/default #c8ff2e` remains unchanged. Figma's generated Day-frame code can retain Night fallback literals; implementation must consume theme variables. **VERIFIED (captures) / DERIVED (mapping).**
- Day frames are static captures; live theme-switch transitions are **UNVERIFIED**. There is no theme-specific hero variant. **VERIFIED.**

## 7. Responsive and RTL behaviour — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Root layout | Two-column row, `gap: 40`, `align-items: flex-end`, `padding: 150px 64px 32px` | Single column, `gap: 12`, `padding: 136px 24px 16px` |
| Meta chips | Two outlined chips at inline-end, bottom-aligned with copy | Hidden / not rendered |
| Title | EN one line at `52/1.1`; AR one line at `42/1.42` | EN/AR three stacked lines at `30/1.12` (AR font defect) |
| Filter | Standalone section immediately below Hero | Nested inside Hero at `(24,279)` EN / `(24,280)` AR |
| Height | EN `276`; AR `280` | EN `337`; AR `338` (including nested filter) |

### 7.2 RTL (AR) behaviour

- Desktop root is right-packed (`justify-content: flex-end`, `align-items: flex-end`): Copy block sits at physical right; Meta chips sit at physical left, mirroring EN. **VERIFIED.**
- AR label is right-anchored with the accent dot physically to the **right** of the text. **VERIFIED.**
- AR headline reads right-to-left `استعد. تدرّب. تميّز.` and is right-aligned; the accented final phrase `تميّز.` is at the physical right edge of the line. **VERIFIED.**
- AR meta chips right-align their content and place the `6×6` dot physically to the right of the chip text. **VERIFIED.**
- AR Mobile root uses `align-items: flex-end`; label, title, and nested filter occupy full available content width and anchor to the physical right edge. **VERIFIED.**
- AR Mobile title uses the wrong family (`Unbounded`) in the source; per project RTL/typography rules, implementation should use Readex Pro (§8.1). **DERIVED / OWNER DECISION.**

## 8. Open items and owner decisions

1. **AR Mobile hero title font defect.** `182:4157` (Night) and `183:9872` (Day) assign `Unbounded SemiBold 30/1.12`, tracking `-1%`, to Arabic `استعد. تدرّب. تميّز.`. Unbounded has no Arabic coverage, while AR Desktop uses Readex Pro SemiBold `42/1.42`. **OWNER DECISION:** confirm the Arabic mobile title should use Readex Pro SemiBold (recommended, consistent with other AR sections), and confirm the exact mobile size/line-height (likely around `C2/AR/Mobile/Display` `30/1.42` or `C2/AR/H2` `30/1.46`). Changing line-height increases the title box and the AR Mobile hero height; recheck the nested filter offset and following section top. **UNVERIFIED** until confirmed.
2. **Hero entry motion.** Figma records no scroll-entry or load animation for the hero. Project rules require section entrance animations when scrolling to a section; because the hero is at the top of the page, it is unclear whether a load reveal is desired or whether the hero stays static. **OWNER DECISION:** confirm whether to add a standard entrance reveal (duration/easing) or keep the hero static. **UNVERIFIED.**
3. **AR Mobile nested filter font defect.** Logged in `research/shop-filter.md`; it also affects the Hero frame height/content. **OWNER DECISION** required there before implementation.
4. **AR Desktop two-column reading order.** Verified physical layout places Meta chips on the physical left and Copy on the physical right (mirror of EN). **OWNER DECISION only if not desired:** confirm keeping the mirrored layout (recommended; preserves EN title-first reading order and right-aligns all Arabic copy). No other desktop RTL alignment defect found in Hero.
5. **Day-theme live parity.** Day frames are static and identical in structure/copy; live theme-switch behavior is **UNVERIFIED**.
6. **Meta chip copy wording confirmation.** EN uses sentence case (`Official products`, `Ready for training days`) while rendering uses uppercase mono `text-transform: uppercase`; verify in implementation that the visual uppercase treatment is intentional (source text is sentence case, display is uppercase). **DERIVED.**

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Shop Hero. Any tablet layout is an engineering adaptation preserving the verified Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; Desktop content width is `1344` with `64px` inline padding (content `1216`), Mobile is `390` with `24px` inline padding (content `342`).
- **Layout:** retain the two-column Desktop composition (Copy + Meta chips bottom-aligned, `gap` reduced from `40` to roughly `24–32px`) at landscape tablet widths; at portrait tablet widths consider stacking Meta chips below the title as a small row (still Desktop-style outlined chips) or keeping them inline-end if space allows. Do not render the Mobile nested filter inside the hero until the Mobile breakpoint; keep a standalone filter row below the hero at tablet. These are engineering suggestions, not Figma-verified.
- **Typography:** fluidly scale the EN title between `30px` mobile and `52px` desktop while preserving Unbounded SemiBold and negative tracking; use Readex Pro SemiBold for AR at all tablet widths (never propagate the AR Mobile Unbounded defect). Keep labels at `12px`. These are engineering suggestions, not Figma-verified.
- **RTL:** mirror Desktop: Copy right-aligned at the physical right, Meta chips at physical left (or stacked right-aligned if wrapped); label dot at the physical right of Arabic label; full-width right-aligned Arabic title/copy containers. These are engineering suggestions, not Figma-verified.
- **No invented controls:** do not add buttons, images, badges, or scroll cues to the hero on tablet. These choices are engineering judgement only and must not be described as Figma-verified.
