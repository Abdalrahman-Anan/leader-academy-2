# Concept 2 About Us — Core Values (Floodlights) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, assets, states, and prototype interactions for the About Us **Core values — Floodlights** section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals and font names quoted below are Figma source captures; runtime implementation must consume centralized CSS custom properties/tokens and the existing local font setup.

### Source frames and component sets

| Locale / viewport | Prototype About screen | Section instance on About | Component set | Variants |
| --- | --- | --- | --- | --- |
| EN Desktop | `184:3856` | `198:26568` at `(96, 866)`, `1344×790` | `198:26567` — `C2 · EN Desktop · About Us · Core values` | `Open=1` `198:26459`, `Open=2` `198:26486`, `Open=3` `198:26513`, `Open=4` `198:26540` (each `1344×790`) |
| AR Desktop | `184:6654` | `199:23170` at `(0, 866)`, `1344×794` | `199:23169` — `C2 · AR Desktop · About Us · Core values` | `Open=1` `199:23061`, `Open=2` `199:23088`, `Open=3` `199:23115`, `Open=4` `199:23142` (each `1344×794`) |
| EN Mobile | `184:11787` | `199:28382` at `(0, 1017)`, `390×565` | `199:28381` — `C2 · EN Mobile · About Us · Core values` | `Open=1` `199:28290` (`390×565`), `Open=2` `199:28312` (`390×566`), `Open=3` `199:28335` (`390×566`), `Open=4` `199:28358` (`390×566`) |
| AR Mobile | `184:13999` | `199:32248` at `(0, 869)`, `390×544` | `199:32247` — `C2 · AR Mobile · About Us · Core values` | `Open=1` `199:32156` (`390×544`), `Open=2` `199:32178` (`390×572`), `Open=3` `199:32201` (`390×545`), `Open=4` `199:32224` (`390×545`) |

- The default state on the About screen is `Open=1` in all four flows. **VERIFIED**.
- Final UI frames: EN Desktop Night `171:238` (`1344×790`) / Day `183:4102`; AR Desktop Night `176:972` (`1344×794`) / Day `183:5591`; EN Mobile Night `180:137` (`390×565`) / Day `183:7520`; AR Mobile Night `182:2932` (`390×544`) / Day `183:9153`. **VERIFIED**.
- On the About screen the section sits directly after the Hero and before `Achievements — Tour`. EN Desktop following sections: Achievements `198:26771` at `y=1656`, Training video `198:26882` at `y=2425`, Coaches `198:26945` at `y=3045`, CTA `198:26999` at `y=3815`, Footer `184:4026` at `y=4455`. **VERIFIED (EN Desktop only)**.
- Section heights change between `Open` states on Mobile (accordion grows/shrinks); in normal document flow later sections would shift accordingly. Desktop height is fixed at `790` (EN) / `794` (AR) across all four variants. **VERIFIED dimensions / DERIVED reflow**.

## 1. Structure and layout — VERIFIED

| Locale / viewport | Root | Heading | Values container |
| --- | --- | --- | --- |
| EN Desktop | `1344×790`; `bg/surface`; column flex, gap `40`, `items-start`, padding x `64`, y `110` | `(64,110)` `594×90`; column flex, gap `16`, `items-start` | `(64,240)` `1216×440`; row flex, gap `16`, `items-start` |
| AR Desktop | `1344×794`; same surface/flex, `items-end`, padding x `64`, y `110` | `(999,110)` `281×94`; column flex, gap `16`, `items-end` | `(64,244)` `1216×440`; row flex, gap `16`, `items-start`, `justify-end` |
| EN Mobile | `390×565`; column flex, gap `16`, `items-start`, padding x `24`, y `56` | Section label `(24,56)` `99×17`; title `(24,89)` `323×33` | Accordion `(24,138)` downward; each row `342` wide |
| AR Mobile | `390×544`; column flex, gap `16`, `items-end`, padding x `24`, y `56` | Section label `(320,56)` `46×18`; title `(198,90)` `168×36` | Accordion `(24,142)` downward; each row `342` wide |

- Desktop: one expanded card (`flex: 1 0 0`, `min-width: 0`) plus three fixed `220` px collapsed cards. Card order stays fixed; only the expanded index changes. **VERIFIED**.
- Desktop card order (visual left-to-right): EN `Value / 1 → 2 → 3 → 4`; AR `Value / 4 → 3 → 2 → 1` (mirrored, so logical value 1 sits at the inline-start/right edge). **VERIFIED**.
- Mobile: vertical accordion; the expanded row contains its description, collapsed rows show only the head row. **VERIFIED**.

### 1.1 Desktop expanded-card geometry by state — VERIFIED

| State | EN expanded card | AR expanded card | Collapsed widths |
| --- | --- | --- | --- |
| `Open=1` | `Value / 1` at `(0,0)`, `508×440` | `Value / 1` at `(708,0)`, `508×440` | `220` each |
| `Open=2` | `Value / 2` at `(236,0)`, `508×440` | `Value / 2` at `(472,0)`, `508×440` | `220` each |
| `Open=3` | `Value / 3` at `(472,0)`, `508×440` | `Value / 3` at `(236,0)`, `508×440` | `220` each |
| `Open=4` | `Value / 4` at `(708,0)`, `508×440` | `Value / 4` at `(0,0)`, `508×440` | `220` each |

- Total row width `1216` = `508 + 3×220 + 3×16` gaps. **DERIVED**.
- EN keeps `Value / 1` at `x=0` in every state; AR keeps `Value / 1` at `x=996` or `x=708` depending on whether the expanded card precedes or follows it. **VERIFIED metadata**.

### 1.2 Mobile accordion geometry — VERIFIED

| State | EN Mobile rows (y, height) | AR Mobile rows (y, height) |
| --- | --- | --- |
| `Open=1` | `1`: `138`, `131`; `2`: `285`, `64`; `3`: `365`, `64`; `4`: `445`, `64` | `1`: `142`, `106`; `2`: `264`, `64`; `3`: `344`, `64`; `4`: `424`, `64` |
| `Open=2` | `1`: `138`, `63`; `2`: `217`, `133`; `3`: `366`, `64`; `4`: `446`, `64` | `1`: `142`, `63`; `2`: `221`, `135`; `3`: `372`, `64`; `4`: `452`, `64` |
| `Open=3` | `1`: `138`, `63`; `2`: `217`, `64`; `3`: `297`, `133`; `4`: `446`, `64` | `1`: `142`, `63`; `2`: `221`, `64`; `3`: `301`, `108`; `4`: `425`, `64` |
| `Open=4` | `1`: `138`, `63`; `2`: `217`, `64`; `3`: `297`, `64`; `4`: `377`, `133` | `1`: `142`, `63`; `2`: `221`, `64`; `3`: `301`, `64`; `4`: `381`, `108` |

- Collapsed row height is `64`; expanded row height varies with description line count (`131`/`133` EN, `106`/`108`/`135` AR). **VERIFIED**.
- Row gaps are `16` px (e.g. `138 + 131 + 16 = 285`). **DERIVED**.

## 2. Content and copy — VERIFIED

### 2.1 Heading

| Element | EN | AR |
| --- | --- | --- |
| Section label | `OUR VALUES` | `قيمنا` |
| Title | `OUR CORE VALUES` | `قيمنا الأساسية` |

### 2.2 Values (logical order 01–04)

| No. | EN title | EN description | AR title | AR description |
| --- | --- | --- | --- | --- |
| `01` | `COMMUNITY` | `Building a culture of belonging and encouraging every member.` | `المجتمع` | `بناء ثقافة الانتماء وتشجيع كل الأعضاء.` |
| `02` | `INCLUSIVITY` | `Offering a space where everyone feels welcome and respected.` | `الشمول` | `توفير مساحة يشعر فيها الجميع بالترحيب والاحترام.` |
| `03` | `INNOVATION` | `Delivering modern training methods and technology.` | `الابتكار` | `تقديم أساليب وتقنيات تدريب حديثة.` |
| `04` | `PERSONALIZATION` | `Shaping programs around each member's goals.` | `التخصيص` | `تصميم البرامج حول أهداف كل عضو.` |

- The open row's counter renders `01 −`, `02 −`, etc.; closed rows render `01 +`, `02 +`, … with two spaces between number and sign in source (`whitespace: pre`). **VERIFIED**.
- Descriptions exist in every variant but are visually hidden (`opacity: 0`, fixed `164` width) on collapsed desktop cards; on Mobile, collapsed rows omit the description node entirely. **VERIFIED**.

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent`; dot `8×8` radius `2` `accent/default`, gap `10` | `12px` Readex Pro Medium, lh `1.5`, `text/accent`, `HEXP 0`; dot on the right, gap `10` |
| Title | `52px` Unbounded SemiBold, lh `1.1`, tracking `-1.5%`, `text/primary` | `42px` Readex Pro SemiBold, lh `1.42`, `text/primary`, right aligned |
| Expanded card shell | `bg/raised`, `1px` `accent/default` border, radius `24`, padding `28`, gap `14`, `justify-end`, overflow clip | Same, `items-end` |
| Collapsed card shell | `bg/page`, `1px` `border/default` border, radius `24`, padding `28`, gap `14`, `justify-end`, overflow clip, width `220` | Same, `items-end` |
| Card number | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase; expanded `text/accent`, collapsed `text/muted` | Same; expanded `text/accent`, collapsed `text/muted` |
| Card title — expanded, `Open=1` | `Value / 1`: `36px` Unbounded Medium, lh `1.16`, tracking `-1%`, `text/primary` | `Value / 1`: `30px` Readex Pro SemiBold, lh `1.46`, `text/primary` |
| Card title — expanded, `Open=2/3/4` | `Unbounded Medium 36px`, lh `1.3`, tracking `-0.5%` (INCLUSIVITY, INNOVATION, PERSONALIZATION in their expanded variants). `Value / 1` when collapsed in these variants is `Unbounded Medium 20px` lh `1.16`, tracking `-1%` — see open items | Expanded card title captured as `Unbounded Medium 30px`, lh `1.3`, tracking `-0.5%`; the collapsed `Value / 1` card in these variants is instead captured with `Readex Pro SemiBold 30px` lh `1.46` (plus a `Readex Pro SemiBold 20px` lh `1.46` node) — source inconsistency, see open items |
| Card title — collapsed | `Unbounded Medium`, lh `1.3`, tracking `-0.5%`, `text/primary`; captured sizes `20px` (INCLUSIVITY), `21px` (INNOVATION), `14px` (PERSONALIZATION), and `20px` for `Value / 1` in `Open=2/3/4` — see open items | `Unbounded Medium 20px`, lh `1.3`, tracking `-0.5%`, `text/primary` in source for Arabic titles — see open items |
| Card description | `16px` Space Grotesk Regular, lh `1.6`, `text/muted`; expanded width `450` | `15px` Readex Pro Regular, lh `1.8`, `text/muted`; expanded width `450` |
| Beam | Absolute gradient layer `#c7ff2e52 → #c7ff2e00`, `300` high; geometry varies by variant and is not visibly rendered in captured states (see open items) | Same |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent`; dot `8×8` radius `2` | `12px` Readex Pro Medium, lh `1.5`, `text/accent`, `HEXP 0`; dot on the right |
| Title | `28px` Unbounded SemiBold, lh `1.18`, tracking `-0.8%`, `text/primary` | `25px` Readex Pro SemiBold, lh `1.45`, `text/primary`, right aligned |
| Row shell | Expanded: `bg/raised` + `1px` `accent/default`, radius `20`, padding `20`, gap `10`. Collapsed: `bg/page` + `1px` `border/default`, radius `20`, padding `20` | Same, `items-end` |
| Head row | `flex`, `items-center`, `justify-between`, full width; title first, counter at the inline-end | Title at the inline-start/right, counter at the left |
| Row title (expanded) | `22px` Unbounded Medium, lh `1.24`, tracking `-0.5%`, `text/primary` | `22px` Unbounded Medium assigned in source — see open items |
| Row title (collapsed) | `17px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, `text/primary` | `17px` Unbounded Medium assigned in source — see open items |
| Counter | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase; expanded `text/accent`, collapsed `text/muted` | Same |
| Description | `16px` Space Grotesk Regular, lh `1.6`, `text/muted`, full width | `15px` Readex Pro Regular, lh `1.8`, `text/muted`, full width |

### 3.3 Day theme token captures — VERIFIED

Day frames return Day token fallbacks for the same structure: `bg/surface` `#ffffff`, `bg/raised` `#e4eaf1`, `bg/page` `#eef2f6`, `text/primary` `#0a1220`, `text/muted` `#556175`, `text/accent` `#3e7a00`, `border/default` `#d3dbe5`; `accent/default` stays `#c8ff2e` and the beam gradient stays `#c7ff2e52 → transparent`. Implement via approved theme tokens, not literal captures.

## 4. Geometry details — VERIFIED

### 4.1 EN Desktop `Open=1` (`198:26459`)

- Heading `(64,110)` `594×90`: Section label `(0,0)` `99×17` (Dot `(0,4.5)` `8×8`, Label `(18,0)` `81×17`), Title `(0,33)` `594×57`.
- Values `(64,240)` `1216×440`:
  - `Value / 1` `(0,0)` `508×440`; Beam `(-120,0)` `52×300`; No. `(29,272)`; Title `(29,303)` `291×42`; Desc `(29,359)` `450×52`.
  - `Value / 2` `(524,0)` `220×440`; No. `(29,236)`; Title `(29,267)` `157×26`; Desc `(29,307)` `164×104` (hidden).
  - `Value / 3` `(760,0)` `220×440`; No. `(29,261)`; Title `(29,292)` `163×27`; Desc `(29,333)` `164×78` (hidden).
  - `Value / 4` `(996,0)` `220×440`; No. `(29,270)`; Title `(29,301)` `164×18`; Desc `(29,333)` `164×78` (hidden).

### 4.2 AR Desktop `Open=1` (`199:23061`)

- Heading `(999,110)` `281×94`: Section label `(235,0)` `46×18` (Label `(0,0)` `28×18`, Dot `(38,5)` `8×8`), Title `(0,34)` `281×60`.
- Values `(64,244)` `1216×440`, `justify-end`:
  - `Value / 4` `(0,0)` `220×440`; No. `(175,286)`; Title `(106,317)` `85×26`; Desc `(27,357)` `164×54` (hidden).
  - `Value / 3` `(236,0)` `220×440`; No. `(175,286)`; Title `(137,317)` `54×26`; Desc `(27,357)` (hidden).
  - `Value / 2` `(472,0)` `220×440`; No. `(175,259)`; Title `(127,290)` `64×26`; Desc `(27,330)` (hidden).
  - `Value / 1` `(708,0)` `508×440`; Beam `(576,0)` `52×300`; No. `(463,295)`; Title `(367,326)` `112×44`; Desc `(29,384)` `450×27`.

### 4.3 Mobile `Open=1` rows

- EN: label `(24,56)`, title `(24,89)` `323×33`; `Value / 1` `(24,138)` `342×131` — Head `(21,21)` `300×27` with title `COMMUNITY` `(0,0)` `179×27` and `01 −` `(260,5)` `40×17`; Desc `(21,58)` `300×52`.
- EN collapsed: `Value / 2` `(24,285)` `342×64`, Head `(21,21)` `300×22` with `INCLUSIVITY` `(0,0)` `133×22` and `02 +` `(260,2.5)`; `Value / 3` `(24,365)`; `Value / 4` `(24,445)`.
- AR: label `(320,56)` `46×18`, title `(198,90)` `168×36`; `Value / 1` `(24,142)` `342×106` — Head `(21,21)` `300×27` with counter `01 −` `(0,5)` `40×17` and `المجتمع` `(228,0)` `72×27`; Desc `(21,58)` `300×27`.
- AR collapsed: `Value / 2` `(24,264)`, `Value / 3` `(24,344)`, `Value / 4` `(24,424)`.

## 5. Assets — VERIFIED source exports

No image fills, image layers, or exported icon assets were found on the section root, cards, or headings. The only decorative elements are gradient/solid Figma fills (`Beam`) and the `rounded-rectangle` accent dot, which are shapes rather than assets. **VERIFIED for inspected nodes**.

- Because no asset is involved, the dot and any approved fill treatment would be implemented with CSS using approved tokens; the `Beam` fill itself remains an **UNVERIFIED / OWNER DECISION** item (see §7).

## 6. States, motion, and interactions — VERIFIED

### 6.1 Accordion/card state changes

| Locale / viewport | Trigger | Source nodes | Action | Destination | Transition |
| --- | --- | --- | --- | --- | --- |
| EN Desktop | `ON_CLICK` on collapsed `Value / 2`, `Value / 3`, `Value / 4` | `198:26471`, `198:26476`, `198:26481` | `CHANGE_TO` | `Open=2` `198:26486`, `Open=3` `198:26513`, `Open=4` `198:26540` | `SMART_ANIMATE` `0.65 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true` |
| EN Desktop (`Open=2`) | `ON_CLICK` on collapsed cards | `198:26493`, `198:26503`, `198:26508` | `CHANGE_TO` | `198:26459`, `198:26513`, `198:26540` | same |
| EN Desktop (`Open=3`) | `ON_CLICK` on collapsed cards | `198:26520`, `198:26525`, `198:26535` | `CHANGE_TO` | `198:26459`, `198:26486`, `198:26540` | same |
| EN Desktop (`Open=4`) | `ON_CLICK` on collapsed cards | `198:26547`, `198:26552`, `198:26557` | `CHANGE_TO` | `198:26459`, `198:26486`, `198:26513` | same |
| AR Desktop (`Open=1`) | `ON_CLICK` on collapsed cards | `199:23068` (Value 4), `199:23073` (Value 3), `199:23078` (Value 2) | `CHANGE_TO` | `199:23142`, `199:23115`, `199:23088` | same |
| AR Desktop (`Open=2`) | `ON_CLICK` on collapsed cards | `199:23095` (Value 4), `199:23100` (Value 3), `199:23110` (Value 1) | `CHANGE_TO` | `199:23142`, `199:23115`, `199:23061` | same |
| AR Desktop (`Open=3`) | `ON_CLICK` on collapsed cards | `199:23122` (Value 4), `199:23132` (Value 2), `199:23137` (Value 1) | `CHANGE_TO` | `199:23142`, `199:23088`, `199:23061` | same |
| AR Desktop (`Open=4`) | `ON_CLICK` on collapsed cards | `199:23154` (Value 3), `199:23159` (Value 2), `199:23164` (Value 1) | `CHANGE_TO` | `199:23115`, `199:23088`, `199:23061` | same |
| EN Mobile | `ON_CLICK` on collapsed rows | `199:28300`, `199:28304`, `199:28308` | `CHANGE_TO` | `199:28312`, `199:28335`, `199:28358` | same |
| AR Mobile | `ON_CLICK` on collapsed rows | `199:32166`, `199:32170`, `199:32174` | `CHANGE_TO` | `199:32178`, `199:32201`, `199:32224` | same |

- In every inspected variant the expanded card is a `div` with no recorded interaction, and the collapsed cards are `button` elements whose clicks only ever open another card. There is no collapse-to-none state and clicking the open card is not wired to anything. **VERIFIED for inspected nodes**.
- `Open=3`/`Open=4` mobile variants were inspected via metadata/design context only; their click interactions were not individually enumerated, but follow the same per-row pattern. **UNVERIFIED exact mobile interaction IDs for those states**.
- No hover, focus, keyboard, or drag interactions are recorded for cards. **VERIFIED absence in inspected records**.

## 7. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| Arabic card titles use `Unbounded Medium` in source | **OWNER DECISION / implementation check** | AR Desktop collapsed/title nodes (`المجتمع`, `الشمول`, `الابتكار`, `التخصيص`) are mostly assigned `Unbounded Medium`, with inconsistent exceptions (`Value / 1` in `Open=2/3/4` uses `Readex Pro SemiBold 30px`/`20px`), while expanded AR Desktop cards use `Unbounded Medium 30px lh 1.3`. AR Mobile value titles are all `Unbounded Medium` (`17px` collapsed, `22px` expanded; expanded row `Value / 1` is `22px` lh `1.24`). The section title and body use Readex Pro. Unbounded has no Arabic glyphs. Confirm normalizing Arabic value titles to Readex Pro (Medium/SemiBold) with the matching sizes. |
| Inconsistent collapsed desktop title sizes | **VERIFIED capture / OWNER DECISION** | EN Desktop collapsed titles are captured at `20px` (INCLUSIVITY), `21px` (INNOVATION) and `14px` (PERSONALIZATION) — `PERSONALIZATION` is much smaller than the others. This looks like a source fit artifact rather than intent. Confirm a single collapsed title size (or per-card sizing) before implementation. |
| Expanded-card `Beam` layer | **UNVERIFIED visual / OWNER DECISION** | The lime gradient `Beam` (`#c7ff2e52 → #c7ff2e00`, `300` high) is captured inconsistently: in `Open=1` the EN `Value / 1` beam sits at `(-120, 0)` `52×300` (outside the card's `508` width, inside an `overflow: clip` card), mirrored in AR at `left:575`; in `Open=2/3/4` (and the alternating cards) the layer spans the card width but has a fully transparent fill and `opacity: 0`. No visible beam is captured in any state. Confirm intended beam design (which card, what geometry/opacity) before implementing; do not invent a glow. |
| Accordion vs fixed-height layout on Mobile | **DERIVED** | Mobile section height changes per state (`565/566` EN, `544/545/572` AR), so the accordion pushes following content. Desktop height is fixed at `790/794` with card widths changing instead. Preserve these different behaviors per breakpoint. |
| Reveal/entrance animation | **OWNER DECISION** | No section reveal or entrance animation is recorded; only `CHANGE_TO` accordion transitions. Project rules require scroll-entry reveals; confirm whether this section should reveal on scroll and in what form. |
| Mobile section-label/title alignment | **VERIFIED capture** | EN Mobile label and title are left aligned; AR Mobile label sits at `x=320` (right) and the title box spans `(198,90) 168×36` right aligned. Preserve RTL right alignment rather than reusing EN positions. |
| Card semantics and keyboard behavior | **UNVERIFIED / OWNER DECISION** | Source uses `button` for collapsed cards and `div` for the expanded card. Decide whether the accordion should be a button-based disclosure (`aria-expanded`) with keyboard support, and whether the expanded card should be collapsible. Do not invent hover/focus visuals not present in the design system. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering must adapt the four-column `508 + 3×220` Desktop row and the stacked Mobile accordion intentionally; do not label Tablet as Figma-verified. |
| Day theme | **VERIFIED token captures** | Day frames exist (`183:4102` EN Desktop, `183:5591` AR Desktop, `183:7520` EN Mobile, `183:9153` AR Mobile) and expose Day token fallbacks. Implement through theme tokens. |
| Local asset mapping | **N/A** | No assets to map for this section; the beam and dot are CSS-drawn shapes. |
