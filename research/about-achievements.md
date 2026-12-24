# Concept 2 About Us — Achievements (Tour) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, assets, states, and prototype interactions for the About Us **Achievements — Tour** section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7` (`Motion · section states` `193:20226`). All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames and component sets

| Locale / viewport | Prototype About screen | Section instance on About | Component set (page `153:7`) | Variants |
| --- | --- | --- | --- | --- |
| EN Desktop | `184:3856` (`1440×5120`) | `198:26771` at `(96, 1656)`, `1344×769` | `198:26770` — `C2 · EN Desktop · About Us · Achievements` | `View=1` `198:26608`, `View=2` `198:26689` (each `1344×769`) |
| AR Desktop | `184:6654` (`1440×5116`) | `199:23373` at `(0, 1660)`, `1344×751` | `199:23372` — `C2 · AR Desktop · About Us · Achievements` | `View=1` `199:23210`, `View=2` `199:23291` (each `1344×751`) |
| EN Mobile | `184:11787` (`390×5063`) | `184:11822` at `(0, 1582)`, `390×534` (plain frame, not a component instance) | none — no mobile component set exists | n/a |
| AR Mobile | `184:13999` (`390×4863`) | `184:14034` at `(0, 1413)`, `390×520` (plain frame) | none — no mobile component set exists | n/a |

- Final UI frames (Night / Day): EN Desktop `171:265` / `183:4129` (`1344×769`); AR Desktop `176:999` / `183:5618` (`1344×751`); EN Mobile `180:159` / `183:7542` (`390×534`); AR Mobile `182:2954` / `183:9175` (`390×520`). **VERIFIED**.
- Section order on the About page: Hero → Core Values → **Achievements** → Training video → Coaches → Final whistle CTA → Footer. Achievements sits at `y=1656` (EN Desktop), `y=1660` (AR Desktop), `y=1582` (EN Mobile), `y=1413` (AR Mobile). **VERIFIED**.
- Desktop has **two prototype views** of the same section; Mobile has **no prototype views and no interactions**. **VERIFIED**.

## 1. Structure and layout — VERIFIED

### 1.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Root | `1344×769`; column flex, gap `40`, `items-start`, padding `110` top / `110` bottom / `64` left (`pl-64`), no right padding | `1344×751`; column flex, gap `40`, `items-end`, padding `110` top/bottom / `64` right (`pr-64`), no left padding |
| Heading row | `(64,110)` `1280×90`; row flex, `items-end`, `justify-between`, right padding `64` | `(0,110)` `1280×94`; row flex, `items-end`, `justify-between`, left padding `64` |
| Heading left block | `(0,0)` `668×90`; column, gap `16`, `items-start` | `(1127,0)` `153×94`; column, gap `16`, `items-end` (right aligned) |
| Heading right block | `(990,42)` `226×48`; row, gap `12`, `items-center` | `(64,46)` `168×48`; row, gap `12`, `items-center`, `justify-end` |
| Track | `(64,240)` `1280×419`; column, `overflow: clip` | `(0,244)` `1280×397`; column, `overflow: clip` |
| Timeline | `(0,0)` `1280×40` | `(0,0)` `1280×40` |
| Cards strip | absolute at `(0,40)`, `2568×379`; row, gap `24` | absolute at `(-1288,40)`, `2568×357`; row, gap `24`, `justify-end` |

- The track is a **horizontal tour viewport**: the timeline and card strip are `2400` / `2568` wide inside a `1280` clipped window. **VERIFIED**.
- `View=1` shows cards `01–04`; `View=2` shifts the strip by `-1296` (four card pitches of `324`) and shows cards `05–08`. **VERIFIED**.
- The strip width is `8 × 300 + 7 × 24 = 2568`. **DERIVED**.
- Card heights vary with title wrapping: `356` for most cards, `379` for `No.05` (three-line title). `No.05` sets the `419` track height (`40` timeline + `379`). **VERIFIED** (EN Desktop). AR: `No.03` is `357`, others `334`, track `397`. **VERIFIED**.

### 1.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Root | `390×534`; column, gap `16`, `items-start`, padding `56` top/bottom / `24` left | `390×520`; column, gap `16`, `items-end`, padding `56` top/bottom / `24` right |
| Heading | `(24,56)` `363×62`; column, gap `12`, `items-start` | `(213,56)` `153×66`; column, gap `12`, `items-end` |
| Cards | `(24,134)` `366×311`; row, gap `14`, `overflow-x: auto`, `overflow-y: clip` | `(0,138)` `366×292`; row, gap `14`, `justify-end`, `overflow-x: auto` |
| Counter | `(24,461)` `366×17`; row, `justify-between`, right padding `24` | `(0,446)` `366×18`; row, `justify-between`, left padding `24` |

- Mobile cards are `260` wide with a `14` gap (`260 + 14 = 274` pitch) and the row scrolls natively; the first card is flush to the inline-start in EN and flush to the inline-end in AR. **VERIFIED**.
- Mobile has **no Prev/Next controls and no timeline**; a static counter row replaces them. **VERIFIED**.
- Mobile card heights: `273` (one-line title), `292` (two-line), `311` for `No.05` (three-line). EN `No.03` is `292`. **VERIFIED**.

## 2. Content and copy — VERIFIED

### 2.1 Heading

| Element | EN | AR |
| --- | --- | --- |
| Section label | `REAL MILESTONES` | `محطات وإنجازات حقيقية` |
| Title | `OUR ACHIEVEMENTS` | `إنجازاتنا` |
| Counter (Desktop) | `No.01 → No.08` (`View=1`) / `No.05 → No.08` (`View=2`) | `01 ← 08` (`View=1`) / `05 ← 08` (`View=2`) |
| Counter (Mobile) | `01 / 08` | `01 / 08` |
| Swipe hint (Mobile) | `← SWIPE →` | `→ اسحب ←` |

### 2.2 Archive cards — all eight, logical order `01 → 08`

| No. | EN category | EN title | AR category | AR title |
| --- | --- | --- | --- | --- |
| `01` | `CHAMPIONSHIP RESULT` | `First place on the podium` | `نتيجة بطولة` | `المركز الأول على منصة التتويج` |
| `02` | `CHAMPIONSHIP RESULT` | `A second-place finish at the youth championship` | `نتيجة بطولة` | `المركز الثاني في بطولة الناشئين` |
| `03` | `PROFESSIONAL MILESTONE` | `A three-year contract with Al‑Shabab` | `محطة احترافية` | `عقد احترافي لثلاث سنوات مع نادي الشباب` |
| `04` | `PLAYER DEVELOPMENT` | `Three players selected for regional trials` | `تطوير اللاعبين` | `اختيار ثلاثة لاعبين للتجارب الإقليمية` |
| `05` | `ACADEMY RECOGNITION` | `Recognized for outstanding player development` | `تقدير الأكاديمية` | `تكريم لتميّزنا في تطوير اللاعبين` |
| `06` | `MEMBER SUCCESS` | `A season of personal bests` | `نجاح الأعضاء` | `موسم حافل بالإنجازات الشخصية` |
| `07` | `TEAM ACHIEVEMENT` | `An unbeaten run through the season` | `إنجاز الفريق` | `موسم كامل دون هزيمة` |
| `08` | `COMMUNITY IMPACT` | `Bringing the community together through sport` | `أثر مجتمعي` | `الرياضة تجمع أفراد المجتمع` |

- **Metrics:** this section has **no numeric statistics, counters, or animated numbers**. The only numbers are the archive indices (`No.01–No.08`), the index meta label, and the tour counter. Any “achievement metric” counters described in a general brief are **not present** in Concept 2. **VERIFIED absence**.
- Meta row: EN `ARCHIVE — No.0n` (left) + `LA` (right). AR `LA` (left) + `أرشيف — 0n` (right) — order and alignment mirrored. **VERIFIED**.
- `Al‑Shabab` uses U+2011 (non-breaking hyphen), matching the Hero chip. **VERIFIED**.
- AR card copy is authored Arabic, not a literal translation; titles are shorter than EN. **VERIFIED**.

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent`; dot `8×8` radius `2` `accent/default`, gap `10` | `12px` Readex Pro Medium, lh `1.5`, `text/accent`, `HEXP 0`; label first, dot on the right, gap `10` |
| Title | `52px` Unbounded SemiBold, lh `1.1`, tracking `-1.5%`, `text/primary` | `42px` Readex Pro SemiBold, lh `1.42`, `text/primary`, right aligned |
| Tour counter | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/muted` | `12px` Readex Pro Medium, lh `1.5`, `text/muted`, right aligned |
| Prev / Next buttons | `48×48` exported SVG hit areas, `cursor: pointer` | Same, `48×48`, Next first (inline-start) then Prev |
| Card shell | `bg/surface`, `1px` border, radius `22`, padding `16`, gap `14`, width `300` | Same, `items-end`, right aligned |
| Card border — current | `accent/default` | `accent/default` |
| Card border — others | `border/default` | `border/default` |
| Card image | `268×200`, radius `14`, `object-fit: cover` | Same |
| Card meta | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase; index `text/muted`, `LA` `text/accent` | Same fonts/sizes; `LA` at inline-start, index at inline-end |
| Card category | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent` | `12px` Readex Pro Medium, lh `1.5`, `text/accent`, right aligned |
| Card title | `18px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, `text/primary` | `18px` Unbounded Medium assigned to Arabic titles — see open items |
| Timeline rail | `2px` `border/strong`, `2400` wide at `y=19` | Same, mirrored (`right: 0`) |
| Timeline stop | `12×12` exported SVG, `y=14`, pitch `324`, first stop at `16` | Same, first stop at `right: 16` |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent`; dot `8×8` radius `2` | `12px` Readex Pro Medium, lh `1.5`, `text/accent`; dot on the right |
| Title | `28px` Unbounded SemiBold, lh `1.18`, tracking `-0.8%`, `text/primary` | `25px` Readex Pro SemiBold, lh `1.45`, `text/primary`, right aligned |
| Card shell | `bg/surface`, `1px` border, radius `18`, padding `12`, gap `10`, width `260` | Same, `items-end` |
| Card image | `236×170`, radius `12`, `object-fit: cover` | Same |
| Card meta | `10px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase | Same; `LA` inline-start, index inline-end |
| Card category | `10px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent` | `10px` JetBrains Mono Medium assigned to Arabic category — see open items |
| Card title | `15px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, `text/primary` | `15px` Unbounded Medium assigned to Arabic titles — see open items |
| Counter / hint | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase; counter `text/primary`, hint `text/muted` | Hint `12px` Readex Pro Medium lh `1.5` `text/muted`; counter `12px` JetBrains Mono Medium lh `1.4` tracking `8%` `text/primary` |

### 3.3 Day theme token captures — VERIFIED

Day frames return Day token fallbacks for the same structure: `bg/surface` `#ffffff` (capture uses `white`), `text/primary` `#0a1220`, `text/muted` `#556175`, `text/accent` `#3e7a00`, `border/default` `#d3dbe5`, `border/strong` `#b3bfce`; `accent/default` stays `#c8ff2e`. Card photos, scrims, and the `bg/page` photo container are unaffected by theme. Implement through approved theme tokens, not literal captures.

## 4. Geometry details — VERIFIED

### 4.1 EN Desktop `View=1` (`198:26608`)

- Heading `(64,110)` `1280×90`: Left `(0,0)` `668×90` — Section label `(0,0)` `140×17` (Dot `(0,4.5)` `8×8`, Label `(18,0)` `122×17`), Title `(0,33)` `668×57`. Right `(990,42)` `226×48` — counter `(0,15.5)` `106×17`, Prev `(118,0)` `48×48`, Next `(178,0)` `48×48`.
- Track `(64,240)` `1280×419`: Timeline `(0,0)` `1280×40` with rail `(0,19)` `2400×2` and Stops 1–8 at `x = 16, 340, 664, 988, 1312, 1636, 1960, 2284`, each `12×12` at `y=14`.
- Cards `(0,40)` `2568×379`, pitch `324`:

| Card | x | Size | Image | Category y | Title y | Title lines |
| --- | --- | --- | --- | --- | --- | --- |
| `No.01` | `0` | `300×356` | `(17,17)` `268×200` | `262` | `293` (`266×46`) | 2 |
| `No.02` | `324` | `300×356` | `(17,17)` | `262` | `293` (`266×46`) | 2 |
| `No.03` | `648` | `300×356` | `(17,17)` | `262` | `293` (`266×46`) | 2 |
| `No.04` | `972` | `300×356` | `(17,17)` | `262` | `293` (`266×46`) | 2 |
| `No.05` | `1296` | `300×379` | `(17,17)` | `262` | `293` (`266×69`) | 3 |
| `No.06` | `1620` | `300×356` | `(17,17)` | `262` | `293` (`266×46`) | 2 |
| `No.07` | `1944` | `300×356` | `(17,17)` | `262` | `293` (`266×46`) | 2 |
| `No.08` | `2268` | `300×356` | `(17,17)` | `262` | `293` (`266×46`) | 2 |

- Meta row sits at `(17,231)` `266×17`; `No.01` is the current card (accent border). **VERIFIED**.

### 4.2 EN Desktop `View=2` (`198:26689`)

- Cards shift to `(-1296,40)`; card ids `198:26714…198:26763` (`No.01–No.08`). Counter becomes `No.05 → No.08`. Stops shift to `x = -1280, -956, -632, -308, 16, 340, 664, 988`. `No.01` (offscreen) and `No.05` (first visible) carry the accent border. **VERIFIED**.

### 4.3 AR Desktop `View=1` (`199:23210`)

- Heading `(0,110)` `1280×94`: Right block `(64,46)` `168×48` — Next `(0,0)` `48×48`, Prev `(60,0)` `48×48`, counter `(120,15)` `48×18`. Left block `(1127,0)` `153×94` — Section label `(0,0)` `153×18` (Label `(0,0)` `135×18`, Dot `(145,5)` `8×8`), Title `(2,34)` `151×60`.
- Track `(0,244)` `1280×397`: rail `(-1120,19)` `2400×2`; Stops 1–8 at `x = 1252, 928, 604, 280, -44, -368, -692, -1016` (right-anchored, descending).
- Cards `(-1288,40)` `2568×357`, visual left→right order **`No.08 → No.01`** (RTL): `No.08` at `0`, `No.07` `324`, `No.06` `648`, `No.05` `972`, `No.04` `1296`, `No.03` `1620`, `No.02` `1944`, `No.01` `2268`. `No.03` is `357` tall (two-line title), others `334`. Meta at `(17,231)`, category at `~217,262`, title at `(17,294)`.
- `No.01` (rightmost) is the current card with the accent border. **VERIFIED**.

### 4.4 AR Desktop `View=2` (`199:23291`)

- Cards `(8,40)`; counter `05 ← 08`; `No.01` and `No.05` carry accent borders. **VERIFIED**.

### 4.5 Mobile

- **EN Mobile** (`184:11822`): label `(24,56)` `140×17`, title `(24,89)` `363×33`; cards `(24,134)` `366×311`, `No.01` at `0`, `No.02` `274`, `No.03` `548`, `No.04` `822`, `No.05` `1096` (`311` tall), `No.06` `1370`, `No.07` `1644`, `No.08` `1918`. Card internals: image `(13,13)` `236×170`, meta `(13,193)` `234×14`, category `(13,217)`, title `(13,241)` `234×…`. Counter `(24,461)` `366×17` — `01 / 08` left, `← SWIPE →` right.
- **AR Mobile** (`184:14034`): label `(213,56)` `153×18`, title `(63,30)` within heading → absolute `(276,86)` `90×36`; cards `(0,138)` `366×292`, visual left→right `No.08` at `-1812` … `No.01` at `106` (i.e. `No.01` flush to the inline-end). Card internals: image `(11,13)` `236×170`, meta `(13,193)` (`LA` left, `أرشيف — 0n` right), category right aligned at `~170–220,217`, title `(13,241)` `234×…` right aligned. Counter `(0,446)` `366×18` — `→ اسحب ←` left, `01 / 08` right.
- AR card names/heights: `No.03` is `292` (two-line title), others `273`. **VERIFIED**.

## 5. Assets — VERIFIED source exports

All images are full-bleed `object-fit: cover` photos inside rounded card containers. Temporary Figma export hashes below are research references only and must not be used at runtime.

| Asset (Figma layer) | Hash | Used by |
| --- | --- | --- |
| `Image / team-trophy` | `4bdec9b22e8c7dd4.png` | Card `No.01` |
| `Image / hero-keeper` | `103e1ba09e22cb94.png` | Card `No.02` |
| `Image / news-contract` | `7eeb5d43c52920e7.png` | Card `No.03`; same photo as the About Hero (`about-hero-contract.png` locally) |
| `Image / coach-kid` | `8f2edb8904961242.png` | Card `No.04` |
| `Image / training-drills` | `6011cba2294a1bde.png` | Card `No.05`; also the Training video poster |
| `Image / hero-kick` | `3ea4a5f5538a6b76.png` | Card `No.06` |
| `Image / boot-ball` | `43df62a68b2c596f.png` | Card `No.07` |
| `Image / stadium-night` | `f7b110694cbf9e40.png` | Card `No.08` |
| `Prev` / `Next` (EN Night) | `2904e895c840d72c.svg` / `57dd349ec715c08a.svg` | EN Desktop `View=1` controls (`198:26617`, `198:26619`) |
| `Prev` / `Next` (AR Night) | `bdde72c0754ebc00.svg` / `d02c283b3a9dc5aa.svg` | AR Desktop `View=1` controls (`199:23215`, `199:23213`) |
| `Prev` / `Next` (EN Day) | `14ccd6a03265d260.svg` / `3abe173e5798fad7.svg` | EN Desktop Day (`183:4129`) |
| `Prev` / `Next` (AR Day) | `5e1268902850e1ae.svg` / `4e191fb2a56897d2.svg` | AR Desktop Day (`183:5618`) |
| `Stop 1` | `2180ed6f5f9f69d1.svg` | First (current) timeline stop, all locales |
| `Stop 2`…`Stop 8` | `e57bde6af7d415e3.svg` | Remaining stops, all locales |

- Prev/Next are **exported 48×48 SVG buttons** whose artwork includes the circular shell and the lime-filled active state; they are not CSS-drawn. Day frames ship different arrow SVGs from Night, so theme-specific exports are required. **VERIFIED**.
- Local asset mapping status: only `about-hero-contract.png` currently exists locally. The other seven archive photos, four arrow pairs, and the two stop markers are **not yet exported** into `public/assets`. **VERIFIED**.
- Mobile uses the same eight photos with no separate mobile crops (single `object-fit: cover` layer). **VERIFIED**.

## 6. Interactions and motion — VERIFIED

### 6.1 Desktop tour (two views)

| Locale | Source view | Trigger | Source node | Action | Destination | Transition |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `View=1` `198:26608` | `ON_CLICK` | Prev `I198:26771;198:26617` (`198:26857`) | `CHANGE_TO` | `View=2` `198:26689` | `SMART_ANIMATE` `0.8 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true` |
| EN Desktop | `View=1` | `ON_CLICK` | Next `I198:26771;198:26619` (`198:26852`) | `CHANGE_TO` | `View=2` | same |
| EN Desktop | `View=1` | `ON_DRAG` | Cards `I198:26771;198:26632` (`198:26854`) | `CHANGE_TO` | `View=2` | same |
| EN Desktop | `View=2` `198:26689` | `ON_CLICK` | Prev `198:26698` (`198:26853`) | `CHANGE_TO` | `View=1` `198:26608` | same |
| EN Desktop | `View=2` | `ON_CLICK` | Next `198:26700` (`198:26856`) | `CHANGE_TO` | `View=1` | same |
| EN Desktop | `View=2` | `ON_DRAG` | Cards `198:26713` (`198:26855`) | `CHANGE_TO` | `View=1` | same |
| AR Desktop | `View=1` `199:23210` | `ON_CLICK` | Next `I199:23373;199:23213` (`199:23454`) | `CHANGE_TO` | `View=2` `199:23291` | same |
| AR Desktop | `View=1` | `ON_CLICK` | Prev `I199:23373;199:23215` (`199:23459`) | `CHANGE_TO` | `View=2` | same |
| AR Desktop | `View=1` | `ON_DRAG` | Cards `I199:23373;199:23234` (`199:23456`) | `CHANGE_TO` | `View=2` | same |
| AR Desktop | `View=2` `199:23291` | `ON_CLICK` | Next `199:23294` (`199:23458`) | `CHANGE_TO` | `View=1` `199:23210` | same |
| AR Desktop | `View=2` | `ON_CLICK` | Prev `199:23296` (`199:23455`) | `CHANGE_TO` | `View=1` | same |
| AR Desktop | `View=2` | `ON_DRAG` | Cards `199:23315` (`199:23457`) | `CHANGE_TO` | `View=1` | same |

- **Both** Prev and Next navigate to the single alternate view in each state: the prototype is a two-state toggle, not a clamped pager. There is no disabled/first/last state and no per-card step. **VERIFIED**.
- Drag on the card strip changes view in the same way (a single `ON_DRAG` on the strip container, not per card). **VERIFIED**.
- No auto-advance, no hover, no keyboard/focus, and **no counter animation or scroll-triggered reveal** are recorded for this section. The counter text is static per view. **VERIFIED absence in inspected records**.
- Mobile: `get_interaction_context` reports **0 interactions** for `184:11822` and `184:14034`; the mobile card row is a native horizontal scroll container (`overflow-x: auto`), and the counter/hint are static. **VERIFIED**.

## 7. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| No numeric metrics / counters exist | **VERIFIED** | The brief's request for “achievement metrics, numbers, and counter animations” does not match Concept 2: the section is an eight-card archive tour with index numbers only. No count-up or metric animation is recorded. |
| Tour paging model | **OWNER DECISION** | Source is a two-state toggle where Prev and Next both move to the other view (4 cards per view, `1296` px shift), with a single `ON_DRAG` on the strip. Decide the production behavior: strict pager (Prev/Next step one card, clamped ends, disabled states), 4-card page pager, or free native scroll. Preserve the documented `0.8 s` / `(0.22, 1, 0.36, 1)` motion if a paged model is chosen. |
| Mobile has no paging UI | **OWNER DECISION** | Mobile exposes native horizontal scroll with a static `01 / 08` counter and a `← SWIPE →` / `→ اسحب ←` hint. Decide whether the counter must track scroll position (not recorded in Figma) and whether mobile keeps the hint permanently. |
| Arabic card titles use `Unbounded Medium` | **OWNER DECISION / implementation check** | AR card titles (`المركز الأول على منصة التتويج`, …) and AR card categories are assigned Unbounded/JetBrains Mono in source; Unbounded has no Arabic glyphs. The section title and body use Readex Pro. Confirm normalizing Arabic card titles/categories to Readex Pro (Medium/SemiBold) with matching sizes (`18px` desktop / `15px` mobile). |
| Scroll-entry reveal | **OWNER DECISION** | No entrance animation exists for Achievements (unlike Training video and Coaches, which have prototype `State=Hidden → Shown` reveals). Project rules require a scroll-triggered reveal once per visit with reduced-motion support. Confirm the reveal treatment, or confirm that Achievements stays static to match the prototype. |
| Prev/Next are SVG artwork | **VERIFIED / implementation check** | Controls are exported 48×48 SVGs that bake in the circle, the lime active fill, and the arrow direction, with separate Night and Day exports. If the project prefers token-driven controls, the exact shape, stroke, and fill must be taken from these exports rather than re-drawn. |
| Current-card accent border | **VERIFIED capture / OWNER DECISION** | The accent border marks the first visible card of the active view (`No.01` in `View=1`, `No.05` in `View=2`); in `View=2` the offscreen `No.01` also retains an accent border. Confirm whether the accent should follow the “current/first visible” card, a selected card, or only `No.01`. |
| Timeline stops are static | **VERIFIED** | Stops are `12×12` SVGs with the first stop visually distinct; they do not change state per view and are not interactive. |
| Card heights differ per title length | **VERIFIED / implementation check** | Heights vary (`356`/`379` desktop, `273`/`292`/`311` mobile) because titles wrap to 1–3 lines. Do not hard-code a fixed card height that clips the three-line `No.05` title. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering must adapt the 4-across desktop tour and the single-card mobile scroll intentionally (for example, 2–3 visible cards with the same paging semantics); never label Tablet as Figma-verified. |
| Day theme | **VERIFIED token captures** | Day frames exist and expose Day tokens for text, borders, and `bg/surface`; card photos and their scrims are unchanged. |
| Asset export pending | **VERIFIED gap** | Eight archive photos, four arrow pairs, and two stop SVGs still need durable local exports with provenance recorded in `docs/design-system-assets.md`. |
