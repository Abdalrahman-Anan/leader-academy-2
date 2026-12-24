# Concept 2 Timetable — Departure Board (`Departure board`) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, tokens, assets, variant states, and prototype behavior for the Timetable **Departure board** section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI page `153:4`, Mobile Final UI page `153:5`, Prototype page `153:7`, Motion Components page `153:8`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames, instances, and section placement

| Locale / viewport | Prototype Timetable screen | Departure board node(s) | Size / placement |
| --- | --- | --- | --- |
| EN Desktop | `184:4680` (`1440×2447`) | Section `198:28499`; Board `198:28500`; rows `198:28507`, `198:28528`, `198:28551`, `198:28572` (inside `Day=1, Phase=rest` `198:28442`) | Section `1344×509`; Board `1216×399` at `(64,0)` in section; page `y=633` |
| AR Desktop | `184:7478` (`1440×2460`) | Section `199:25101`; Board `199:25102`; rows `199:25109`, `199:25130`, `199:25153`, `199:25174` (inside `199:25044`) | Section `1344×510`; Board `1216×400` at `(64,0)`; page `y=639` |
| EN Mobile | `184:12434` (`390×3016`) | `199:29625`; cards `199:29626`, `199:29642`, `199:29660`, `199:29676` (inside `Scoreboard block` `199:31013`) | `390×663` at `(0,445)`, directly after `Hero — Scoreboard` `199:29583` |
| AR Mobile | `184:14646` (`390×2963`) | `199:33505`; cards `199:33506`, `199:33522`, `199:33540`, `199:33556` (inside `199:34893`) | `390×646` at `(0,412)`, directly after `Hero — Scoreboard` `199:33463` |

- **Final UI frames (VERIFIED):** Desktop EN Night page `174:491`, EN Day page `183:4615` (board `183:4693` at `y=633`, Board `183:4694`, rows `183:4701`, `183:4722`, `183:4745`, `183:4766`), AR Night `176:1995`, AR Day `183:6104`; Mobile EN Night `181:445`, EN Day `183:7952`, AR Night `182:3682`, AR Day `183:9585`. **VERIFIED**.
- **Section order:** On Desktop, Hero → Days strip → Day timeline → **Departure board** → Final whistle CTA → Footer. On Mobile, the board is the next section after the Hero (which embeds the Days strip); there is **no Day timeline** on Mobile. **VERIFIED**.
- **State model:** The board is rendered by the Scoreboard block for all `Day=1..7` × `Phase=flip|rest` variants. Only the active day card and the board's flip/rest visibility change; the four rows/cards and their content are identical in every day variant and both locales. **VERIFIED** (source content gap, see §10).
- Row 2 (`Football Fitness`) is the active/current session in every variant and locale; rows 1, 3, 4 are inactive. **VERIFIED**.

## 1. Structure and layout — VERIFIED

Desktop uses a bordered **table-like board** with a raised header and four rows. Mobile uses **four stacked cards** with no header row and no table columns. Neither layout has interactive rows.

### 1.1 Desktop board shell, header, and rows

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Section wrapper | `198:28499` / `199:25101` | column, `align-items: flex-start`, `padding: 0 64px 110px`, width `1344` | column, `align-items: flex-end`, `padding: 0 64px 110px`, width `1344` |
| Board panel | `198:28500` / `199:25102` | `(64,0)` `1216×399`; `bg bg/surface`; `1px border/default`; `rounded 24`; `overflow: clip`; column | `(64,0)` `1216×400`; same fill/border/radius/clip; column, `align-items: flex-end` |
| Header (`Head`) | `198:28501` / `199:25103` | `(1,1)` `1214×49`; `bg bg/raised`; row, `gap: 24`, `align-items: flex-start`, `padding: 16px 28px`; column widths below | `(1,1)` `1214×50`; `bg bg/raised`; row, `gap: 24`, `align-items: flex-start`, `justify-content: flex-end`, `padding: 16px 28px`, `text-right` |
| Rows | EN `198:28507` / `28528` / `28551` / `28572`; AR `199:25109` / `25130` / `25153` / `25174` | four `1214×87` rows at `x=1`, `y=50 / 137 / 224 / 311`; `border-top: 1px border/default`; row, `gap: 24`, `align-items: center`, `padding: 20px 28px` | four `1214×87` rows at `x=1`, `y=51 / 138 / 225 / 312`; same border/gap/padding/alignment with `justify-content: flex-end` |
| Active row (row 2) | `198:28528` / `199:25130` | `bg accent/glow`; `border-top: 1px border/default` (no accent border on desktop); flap digits `text/accent` | same `bg accent/glow` + `border-top: 1px border/default`; flap digits `text/accent` |
| Inactive rows | 1, 3, 4 | transparent fill; `border-top: 1px border/default`; flap digits `text/primary` | same |

**Column layout (header and rows share widths and gap):**

| Column | EN physical left→right (width) | AR physical left→right (width) | AR logical order (inline-start → end) |
| --- | --- | --- | --- |
| Status | `x=28`, `120` | `x=28`, `120` | 5th / last (left end) |
| No. | `x=982`, `60` | `x=172`, `60` | 4th |
| Details | `x=598`, `360` | `x=256`, `360` | 3rd |
| Class | `x=272`, `flex: 1` (`302`) | `x=640`, `flex: 1` (`302`) | 2nd |
| Time | `x=28`, `220` | `x=966`, `220` | 1st (right end) |

- EN physical order: **Time (220) → Class (flex 1) → Details (360) → No. (60) → Status (120)**. AR physical order is the mirror: **Status (120) → No. (60) → Details (360) → Class (flex 1) → Time (220)**. Check sum with four `24px` gaps and `28px` horizontal padding: fixed `220+360+60+120+96+56 = 912`; Class gets `1214 − 912 = 302`. **VERIFIED / DERIVED**.
- Header copy EN: `TIME`, `CLASS`, `DETAILS`, `No.`, `STATUS` (top→bottom row labels; displayed left→right in column order). AR header copy physical left→right: `الحالة` (Status), `رقم` (No.), `التفاصيل` (Details), `الحصة` (Class), `الوقت` (Time). **VERIFIED**.
- Board height checks: EN `1` border + `49` head + 4×`87` rows + `1` border = `399`; AR `1 + 50 + 4×87 + 1 = 400`. Section height includes `pb-110`; EN `399 + 110 = 509`, AR `400 + 110 = 510`. **DERIVED**.
- Desktop active row uses `bg accent/glow` only; its top border stays `border/default` like every row. **VERIFIED**.
- No shadows, gradients, or icons appear in the board chrome; the only icon asset is the 6×6 dot inside the NOW chip. **VERIFIED** (absence except dot).

### 1.2 Desktop row internals

| Cell | EN Desktop | AR Desktop |
| --- | --- | --- |
| Time | `Flap time` container `220×46` at `(28,21)`; row, `gap: 4`, `align-items: center`; four `Flap` boxes `34×46`, `bg bg/page`, `1px border/strong`, `rounded 6`; digits `Unbounded Medium 26 / 1.0`, tracking `-1%`; colon and AM/PM `JetBrains Mono Medium 12 / 1.4`, tracking `8%`, uppercase, `text/muted`; digits `text/primary` normally / `text/accent` on active row. Each flap contains a 1px `#00000080` seam line at about `top: 22–23px` (see §5). | `Flap time (LTR)` container `220×46` at the right-side Time column (`x=966` within board), `justify-content: flex-end`, `gap: 4`, `align-items: center`; AM/PM marker (`ص`/`م`, Readex Pro Medium `12 / 1.5`, `text/muted`) placed **before** the digits in physical left→right order, then four `34×46` flaps (`rounded 6`, `bg bg/page`, `border border/strong`) with digits `Unbounded Medium 26 / 1.0`, tracking `-1%`, `text-right`; colon `Unbounded Medium 26`, `text/muted`. Seam lines mirror (`right: -22/-23px`, `top: 22px`). |
| Class | `flex: 1`; `Unbounded Medium 18 / 1.3`, tracking `-0.5%`, `text/primary`; wraps to 2 lines for long titles (row 3 title height `46`, `y=21`). | `flex: 1`; **Unbounded Medium `18 / 1.3`, tracking `-0.5%` assigned to Arabic** (`text-right`, `text/primary`) — **font defect** (§9). One line for all four Arabic titles. |
| Details | `360` wide; `Space Grotesk Regular 14 / 1.55`, `text/muted`; single line. | `360` wide; `Readex Pro Regular 13 / 1.75`, `text/muted`, `text-right`; single line. |
| No. | `60` wide; `JetBrains Mono Medium 12 / 1.4`, tracking `8%`, uppercase, `text/muted`; values `01`–`04`. | `60` wide; `JetBrains Mono Medium 12 / 1.4`, tracking `8%`, uppercase, `text/muted`, `text-right`; values `01`–`04` (Latin digits). |
| Status (inactive) | `120` wide; text `—` in `Space Grotesk Regular 14 / 1.55`, `text/muted`. | `120` wide; text `—` in `Space Grotesk Regular 14 / 1.55`, `text/muted`, `text-right`. |
| Status (active, row 2) | Chip container `120×33` placed within the Status column; `Chip` `64×33`, `bg status/live`, `1px status/live`, `rounded 8`, row, `gap: 8`, `align-items: center`, `padding: 7px 12px`; 6×6 dot asset + label `NOW` (`JetBrains Mono Medium 12 / 1.4`, tracking `8%`, uppercase, `text/primary`). | Chip container `120×34`; `Chip` `59×34` at `x=61` inside the `120`-wide Status column (right-aligned), `bg status/live`, `1px status/live`, `rounded 8`, row, `gap: 8`, `align-items: center`, `justify-content: flex-end`, `padding: 7px 12px`; label `الآن` (`Readex Pro Medium 12 / 1.5`, `text/primary`) physically left of the 6×6 dot (dot at physical right of chip). |

- The time column on Desktop uses four individual digit flaps; the colon is a separate text node (`:`), and the AM/PM marker is a separate text node after the flaps in EN, before the flaps in AR. **VERIFIED**.
- Desktop Flap seam: `1px` high, `34px` wide, `#00000080` (50% black), centered at the flap's vertical midpoint (`top: 22–23px` relative to the 46-high flap; metadata y=23, border-box adjustments ±1), extending slightly beyond the flap edges in AR (`right:-22/-23`) and matching EN geometry. **VERIFIED**.
- The EN active row's time digits and `NOW` dot label use accent/live tokens; the Arabic active row mirrors digit colour (`text/accent`) and places `الآن` with the dot at the chip's right edge. **VERIFIED**.

### 1.3 Mobile cards (no table header, no columns)

| Element | Node (EN / AR) | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Section wrapper | `199:29625` / `199:33505` | column, `gap: 10`, `align-items: flex-start`, `padding: 8px 24px 56px`, width `390` | column, `gap: 10`, `align-items: flex-end`, `padding: 8px 24px 56px`, width `390` |
| Cards | EN `199:29626` / `29642` / `29660` / `29676`; AR `199:33506` / `33522` / `33540` / `33556` | x=`24`, width `342`; heights `137 / 137 / 158 / 137`; y=`8 / 155 / 302 / 470` | x=`24`, width `342`; heights `138 / 138 / 138 / 138`; y=`8 / 156 / 304 / 452` |
| Card styling | all cards | `bg bg/surface`; `1px border/default`; `rounded 18`; column, `gap: 12`, `align-items: flex-start`, `padding: 16px`; active row 2 = `bg accent/glow` + `1px accent/default` border | same tokens; column, `gap: 12`, `align-items: flex-end`, `padding: 16px`; active row 2 = `bg accent/glow` + `1px accent/default` |
| Top meta row | EN `199:29627` etc.; AR `199:33507` etc. | `308×36`; row, `justify-content: space-between`, `align-items: center`; left = Flap time (`142×36`), right = `No.0N` or active Chip | `308×36`; row, `justify-content: space-between`, `align-items: center`; **physical left** = `رقم 0N` or active Chip, **physical right** = Flap time (LTR) (`144` wide row 1; `133` wide rows 2–4) |
| Mobile flap clock | EN `199:29628`; AR `199:33509` | `142×36`, row, `gap: 3`, `align-items: center`; four `26×36` flaps (`bg bg/page`, `1px border/strong`, `rounded 5`), digits `Unbounded Medium 20 / 1.0`, tracking `-1%` (`text/primary`; active `text/accent`), colon `Unbounded Medium 20`, `text/muted`; AM/PM marker `JetBrains Mono Medium 12 / 1.4`, tracking `8%`, uppercase, `text/muted` **after** the flaps. | `Flap time (LTR)` row, `gap: 3`, `align-items: center`, `justify-content: flex-end`; AM/PM marker (`ص`/`م`, Readex Pro Medium `12 / 1.5`, `text/muted`) first, then four `26×36` flaps (`rounded 5`, `bg bg/page`, `border border/strong`), digits `Unbounded Medium 20 / 1.0`, tracking `-1%`, `text-right` (`text/primary`; active `text/accent`), colon `Unbounded Medium 20`, `text/muted`. |
| Mobile Flap seam | **none** | No `Rectangle` seam child inside the 26×36 flaps (unlike desktop) | No seam child inside the 26×36 flaps. |
| Index label | EN `No.01`/`No.03`/`No.04`; AR `رقم 01`/`رقم 03`/`رقم 04` | `JetBrains Mono Medium 12 / 1.4`, tracking `8%`, uppercase, `text/muted`; top row right side. Row 2 has Chip instead of number. | `Readex Pro Medium 12 / 1.5`, `text/muted`, `text-right`; top row physical left. Row 2 has Chip instead of number. |
| Active Chip | EN `199:29655`; AR `199:33524` | `(244,1.5)` within Top row; `64×33`; `bg status/live`; `1px status/live`; `rounded 8`; row, `gap: 8`, `align-items: center`, `padding: 7px 12px`; 6×6 dot then `NOW` label (`JetBrains Mono Medium 12 / 1.4`, tracking `8%`, uppercase, `text/primary`). | Physical left `x=0` within Top row; `59×34`; same bg/border/radius/padding/gap; `justify-content: flex-end`; `الآن` (`Readex Pro Medium 12 / 1.5`, `text/primary`) then dot (dot at physical right). |
| Class title | EN `199:29640` etc.; AR `199:33520` etc. | full width; `Unbounded Medium 16 / 1.3`, tracking `-0.5%`, `text/primary`; row 3 wraps to 2 lines (height `42`) making card height `158`. | full width; **Unbounded Medium `16 / 1.3`, tracking `-0.5%` assigned to Arabic** (`text-right`, `text/primary`) — **font defect**; all titles fit on one line (`height 21`), so all cards are `138` high. |
| Details | EN `199:29641` etc.; AR `199:33521` etc. | full width; `Space Grotesk Regular 14 / 1.55`, `text/muted`; single line. | full width; `Readex Pro Regular 13 / 1.75`, `text/muted`, `text-right`; single line. |

- Mobile card height checks: EN `1` border + `16` pad + `36` top + `12` gap + `21` title + `12` gap + `22` details + `16` pad + `1` border = `137`; row 3 adds one title line (`+21`) = `158`. AR `1+16+36+12+21+12+23+16+1 = 138`. **DERIVED**.
- Section height checks: EN `8` top pad + 4 cards `137+137+158+137` + 3 gaps `10` + `56` bottom pad = `663`. AR `8 + 4×138 + 30 + 56 = 646`. **DERIVED**.
- Active card border differs by viewport: mobile active cards use `1px accent/default`; desktop active row keeps the normal `border/default` top border and only changes background. **VERIFIED**.
- On mobile there is no header row, no column labels, no timeline, and no interaction on cards. Content is entirely within each card's Top row + title + details. **VERIFIED**.
- Mobile flap boxes are `26×36`, `rounded 5`, `gap 3`, digits `20px`; desktop flap boxes are `34×46`, `rounded 6`, `gap 4`, digits `26px`. **VERIFIED**.

## 2. Content and copy — VERIFIED

### 2.1 Timetable rows (identical in every `Day=1..7` variant)

| Row | No. | EN time (visual) | AR time (visual, LTR digits) | EN class | AR class | EN details | AR details | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `01` (`No.01`) | `06:00 AM` | `ص 06:00` | `Football Skills & Technique` | `مهارات وتقنيات كرة القدم` | `60 min · All levels · Ages: 10–12` | `60 دقيقة · جميع المستويات · الأعمار: 10–12` | `—` |
| 2 (active) | `02` (`No.02`) | `05:30 PM` | `م 05:30` | `Football Fitness` | `لياقة كرة القدم` | `60 min · All levels · Ages: 13–15` | `60 دقيقة · جميع المستويات · الأعمار: 13–15` | `NOW` / `الآن` chip |
| 3 | `03` (`No.03`) | `07:00 PM` | `م 07:00` | `Football Movement & Exploration` | `حركة واستكشاف كرة القدم` | `60 min · All levels · Ages: 16–18` | `60 دقيقة · جميع المستويات · الأعمار: 16–18` | `—` |
| 4 | `04` (`No.04`) | `08:00 PM` | `م 08:00` | `Football Match Performance` | `أداء مباريات كرة القدم` | `60 min · All levels · Ages: 19–21` | `60 دقيقة · جميع المستويات · الأعمار: 19–21` | `—` |

- Desktop No. column displays just `01`–`04`; mobile top-row metadata labels display `No.01`, `No.03`, `No.04` in EN and `رقم 01`, `رقم 03`, `رقم 04` in AR (row 2 replaces the number with the status chip on mobile; desktop keeps `02` in the No. column and places the chip in the Status column). **VERIFIED**.
- Arabic times are composed as the AM/PM marker (`ص` for AM, `م` for PM) followed by the LTR digital time. The digital clock digits are Latin digits and must remain left-to-right (`06:00`, `05:30`, `07:00`, `08:00`); the Arabic marker precedes them visually, mirroring EN where the marker follows the digits. **VERIFIED**.
- EN details use middle dot separators (`·`), `min`, and a colon after `Ages`; AR details use `دقيقة`, `·`, and the Arabic colon `:` after `الأعمار`, with the age range `10–12` etc. **VERIFIED**.
- The board never shows the date or selected day; the same four sessions appear under all seven day cards. **VERIFIED**.
- Status dash is an em dash (`—`) in both locales. **VERIFIED**.

### 2.2 AR class-title font defect

- AR Desktop class titles (`199:25114`, `199:25137`, `199:25158`, `199:25179`) and AR Mobile titles (`199:33520`, `199:33538`, `199:33554`, `199:33570`) are assigned **`Unbounded Medium`** (`18 / 1.3` desktop, `16 / 1.3` mobile), a Latin display font. Unbounded has no Arabic coverage, so the Arabic titles would fall back to a system font. **VERIFIED (source defect)**.
- EN titles correctly use Unbounded Medium; AR details correctly use Readex Pro Regular; AR header labels, chip label, AMPM markers, and mobile index labels use Readex Pro. **VERIFIED**.
- **OWNER DECISION:** confirm the Arabic class titles should use Readex Pro (recommended, consistent with other Arabic body/title usage) and the exact desktop/mobile size/line-height. Do not reproduce the Latin font fallback.

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Header labels | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` | Readex Pro Medium `12 / 1.5`, `text/muted`, `text-right` |
| Time digits | Unbounded Medium `26 / 1.0`, tracking `-1%`; normal `text/primary`, active `text/accent` | Unbounded Medium `26 / 1.0`, tracking `-1%`, `text-right`; normal `text/primary`, active `text/accent` |
| Colon | Unbounded Medium `26 / 1.0`, tracking `-1%`, `text/muted` | same |
| AM/PM marker | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` | Readex Pro Medium `12 / 1.5`, `text/muted` |
| Class title | Unbounded Medium `18 / 1.3`, tracking `-0.5%`, `text/primary` | **Unbounded Medium `18 / 1.3`, tracking `-0.5%` assigned to Arabic** — font defect |
| Details | Space Grotesk Regular `14 / 1.55`, `text/muted` | Readex Pro Regular `13 / 1.75`, `text/muted`, `text-right` |
| No. | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted`, `text-right` |
| Dash status | Space Grotesk Regular `14 / 1.55`, `text/muted` | Space Grotesk Regular `14 / 1.55`, `text/muted`, `text-right` |
| NOW chip label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/primary` | Readex Pro Medium `12 / 1.5`, `text/primary`, `text-right` |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Time digits | Unbounded Medium `20 / 1.0`, tracking `-1%`; normal `text/primary`, active `text/accent` | Unbounded Medium `20 / 1.0`, tracking `-1%`, `text-right`; normal `text/primary`, active `text/accent` |
| Colon | Unbounded Medium `20 / 1.0`, tracking `-1%`, `text/muted` | same |
| AM/PM marker | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` | Readex Pro Medium `12 / 1.5`, `text/muted` |
| Index label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` (`No.01`) | Readex Pro Medium `12 / 1.5`, `text/muted`, `text-right` (`رقم 01`) |
| NOW chip label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/primary` | Readex Pro Medium `12 / 1.5`, `text/primary`, `text-right` |
| Class title | Unbounded Medium `16 / 1.3`, tracking `-0.5%`, `text/primary` | **Unbounded Medium `16 / 1.3`, tracking `-0.5%` assigned to Arabic** — font defect |
| Details | Space Grotesk Regular `14 / 1.55`, `text/muted` | Readex Pro Regular `13 / 1.75`, `text/muted`, `text-right` |

- Tokens used: `bg/page`, `bg/surface`, `bg/raised`, `text/primary`, `text/muted`, `text/accent`, `border/default`, `border/strong`, `accent/glow`, `accent/default`, `status/live`; desktop flap seam literal `#00000080`, desktop row border token `border/default`. No new tokens are introduced. **VERIFIED**.
- No icons or imagery are used beyond the 6×6 NOW dot asset; clocks are composed from four boxed digit flaps, a colon text node, and an AM/PM text node. **VERIFIED**.

## 4. Variant states and state model — VERIFIED

| State | Board appearance | Days strip / timeline relationship |
| --- | --- | --- |
| `Phase=rest` | Rows at full opacity; all flap digits visible; active row 2 retains `accent/glow` (desktop) / `accent/glow + accent/default border` (mobile) and `text/accent` digits; NOW chip visible. | Active day date visible; timeline unchanged. Settled state shown in Final UI frames. |
| `Phase=flip` | All four rows/cards have `opacity: 60`; all flap digits have `opacity: 0` (boxes, seams, colons, AM/PM markers remain visible); active styling remains structurally in place. | Active day date `opacity: 0`; timeline fully visible; transient for `0.05s` before auto-transition to `rest`. |
| `Day=1..7` | Board content identical across all seven days; only the Day card selection changes. | Same timeline/NOW marker across days. |

- Flip opacity classes are attached to every board row/card (`opacity-60` when not `rest`) and every flap digit (`opacity-0` when not `rest`). The colon, AM/PM, class, details, index, chip, and row backgrounds are not hidden during flip. **VERIFIED**.
- On initial page load the Scoreboard block starts in `Phase=flip` and after `0.05s` transitions to `Phase=rest` with a `0.7s` Smart Animate (`cubic-bezier(0.22, 1, 0.36, 1)`). Clicking another day triggers `0.2s` Smart Animate (`cubic-bezier(0.55, 0, 0.9, 0.5)`) to that day's flip variant, then the `0.05s` delay + `0.7s` rest animation. See `research/timetable-days.md` for full interaction records. **VERIFIED / DERIVED**.
- No board row/card, chip, flap, or header has a click, hover, focus, or keyboard interaction record. **VERIFIED** (absence).

## 5. Prototype interactions — VERIFIED

| Locale / viewport | Trigger | Action |
| --- | --- | --- |
| EN/AR Desktop/Mobile | Day card click (inactive day) | `CHANGE_TO` selected day's `Phase=flip` variant; `SMART_ANIMATE` `0.2s`, cubic-bezier `(0.55, 0, 0.9, 0.5)`, `resetScrollPosition: true` |
| EN/AR Desktop/Mobile | Auto `AFTER_DELAY` in flip variant | `CHANGE_TO` same day's `Phase=rest` variant; `0.05s` delay; `SMART_ANIMATE` `0.7s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true` |
| Board rows, row 2 active chip, flaps, header | — | No interaction records; static display |

- Row 2 is not a button/link and does not navigate or expand. **VERIFIED**.
- No hover, pressed, focus-visible, or keyboard states are represented for any board element. **VERIFIED** (absence).
- The flip animation is the only board animation record; there is no per-flap spin/stagger, clock tick animation, or row reorder interaction. The only animated changes are Smart Animate between board variants (opacity/active day styling). **VERIFIED**.
- The NOW line/chip in the timeline shares the live-status token with the board chip but has no linked interaction or data binding. **DERIVED**.

## 6. Assets — VERIFIED

| Asset | Hash | Source node(s) | Size | Usage |
| --- | --- | --- | --- | --- |
| NOW dot (EN/AR prototype) | `174c51ea8ee12fd4.svg` | `imgDot` inside active row 2 chip (EN Desktop `198:28528` series) | `6×6` | White/light dot inside the `status/live` NOW chip (desktop and mobile); AR mobile dot `199:33526` uses the same asset. |
| NOW dot (Final UI Day frames) | `02b6c60a614a9082.svg` | `imgDot` on `183:4615` / `183:6104` / `183:7952` | `6×6` | Same graphic re-exported in Day final UI frames. |

- The NOW dot is the only image/SVG asset in the board. Flap boxes, seams, chip backgrounds, borders, and text are CSS/live nodes. **VERIFIED**.
- No asset exports are currently listed in `docs/design-system-assets.md` for the Timetable board; the dot and any chosen week-arrow exports require durable local files and provenance entries at implementation. **UNVERIFIED** until exported.
- Do not embed the temporary Figma URLs; hashes above are source references only. **VERIFIED**.

## 7. Theme behaviour — VERIFIED for captured token values / UNVERIFIED for interaction parity

- Day and Night final UI frames contain the same board structure, rows, cards, and geometry; theme differences are token-only. **VERIFIED**.
- Captured Night tokens: `bg/page #060a12`, `bg/surface #0c1322`, `bg/raised #121b2e`, `text/primary #eef3ff`, `text/muted #8b97ae`, `text/accent #c8ff2e`, `border/default #1c2740`, `border/strong #2c3a58`, `accent/default #c8ff2e`, `accent/glow #c8ff2e38`, `status/live #ff4d4d` (fallback captured). **VERIFIED**.
- Captured Day tokens: `bg/page #eef2f6`, `bg/surface #ffffff`, `bg/raised #e4eaf1`, `text/primary #0a1220`, `text/muted #556175`, `text/accent #3e7a00`, `border/default #d3dbe5`, `border/strong #b3bfce`, `accent/default #c8ff2e`, `accent/glow #c8ff2e73`, `status/live #e0353b` (per approved Design System; generated Day-frame code may keep `#ff4d4d` as a Night fallback literal — implementation must bind the theme variable). **VERIFIED** (captures + Design System) / **DERIVED** (mapping).
- Flap seam literal `#00000080` is the same in both themes; verify contrast on Day `bg/page`/flap boxes at runtime. **VERIFIED (literal) / UNVERIFIED (visual parity)**.
- Day frames are static captures; whether day-click flip transitions and active-state appearance behave identically in Day mode is **UNVERIFIED**. There is no theme-specific board variant. **VERIFIED**.

## 8. Responsive and RTL behaviour — VERIFIED

### 8.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Layout | Bordered table: header + 4 rows | Headerless stacked cards (4) |
| Section padding | `0 64px 110px` | `8px 24px 56px` |
| Board/container | `1216×399/400`; radius `24`; `bg/surface` + `border/default` | Each card `342×137/138` (EN row 3 `158`); radius `18`; `bg/surface` + `border/default` |
| Columns | Time 220 / Class flex / Details 360 / No. 60 / Status 120 | No columns; card = top meta row + title + details |
| Clock | 4 flaps `34×46`, radius `6`, digits `26px`, gap `4`; seam line present | 4 flaps `26×36`, radius `5`, digits `20px`, gap `3`; **no seam line** |
| Time marker | EN digits then AM/PM; AR `ص`/`م` then LTR digits | EN digits then AM/PM; AR `ص`/`م` then LTR digits |
| Index/status | Desktop `No.` column (`01`–`04`) + Status column; row 2 chip in Status column | `No.01`/`No.03`/`No.04` (AR `رقم 01`…) in Top row; row 2 chip replaces index; no status dash column |
| Active row | `bg accent/glow`, top border `border/default`, accent digits | `bg accent/glow`, `1px accent/default` border, accent digits |
| Class title | `18/1.3` Unbounded (EN) / Arabic font defect (AR); wraps up to 2 lines EN row 3 | `16/1.3` (EN/Arabic defect); EN row 3 wraps 2 lines; AR one line |
| Details | `14/1.55` EN Space Grotesk; `13/1.75` AR Readex Pro | same |
| Height | EN `509` section; AR `510` | EN `663`; AR `646` |

### 8.2 RTL (AR) behaviour

- Desktop AR board is a full mirror of EN: header and rows use `justify-content: flex-end`; physical left→right columns are Status → No. → Details → Class → Time; all text cells are `text-right`; the Time column sits at the far right. **VERIFIED**.
- Mobile AR cards align `items-end`; title and details occupy full width with `text-right`; card copy begins at the physical right edge. The Top metadata row is a two-end bar mirroring EN: time is on the physical right (`Flap time (LTR)`), index/`NOW` chip is on the physical left. The active `الآن` chip's text sits left of its dot (dot at physical right of chip). **VERIFIED**.
- Arabic period markers (`ص`/`م`) precede the LTR digits; digits stay left-to-right inside `Flap time (LTR)`. Do not reverse the digits or treat the clock as bidi text. **VERIFIED**.
- AR board class titles must start at the physical right edge and stay right-aligned, but their current `Unbounded` font assignment is a defect; implementation should use the owner-approved Arabic family (recommended Readex Pro) while preserving right alignment. **OWNER DECISION** (see §10.2).
- AR mobile index labels `رقم 0N` sit inside the left end of the top metadata bar (mirror of EN `No.0N` at the right); the card's main Arabic copy is right-aligned. Ensure this two-end metadata bar does not cause the title/details to become left-aligned. **VERIFIED**.
- On AR Desktop the header labels and row values are right-aligned in their columns; dashes (`—`) sit right-aligned in the Status column. **VERIFIED**.

## 9. Open items and owner decisions

1. **All day variants share the same board content.** `Day=1..7` all show sessions 1–4 with the same times and row 2 active. **OWNER DECISION:** confirm whether selecting a day should swap the four sessions/statuses. If yes, Figma must supply Day 2–7 content; do not invent sessions. **VERIFIED (content gap) / OWNER DECISION**.
2. **AR class-title font defect.** AR Desktop titles (`199:25114` etc.) and AR Mobile titles (`199:33520` etc.) assign `Unbounded Medium` (`18/1.3` / `16/1.3`) to Arabic, while AR details use Readex Pro and EN uses Unbounded. **OWNER DECISION:** confirm Readex Pro for Arabic class titles (recommended) and exact desktop/mobile size/line-height, preserving right alignment. **VERIFIED (defect) / OWNER DECISION**.
3. **Mobile Flap seam omitted.** Desktop flaps include the 1px `#00000080` seam; mobile flaps have no seam child. **OWNER DECISION:** confirm this is intentional on mobile (desktop-only split-flap detail) or add a mobile seam. **VERIFIED (difference) / OWNER DECISION**.
4. **Active-row border inconsistency between Desktop and Mobile.** Mobile active cards add `1px accent/default`; desktop active row keeps `border/default` top border with `bg accent/glow` only. **OWNER DECISION:** confirm whether desktop should also gain an accent border for consistency or remain as captured (recommended to match captured frames unless owner wants uniform emphasis). **VERIFIED (difference)**.
5. **NOW time vs timeline marker.** Row 2 displays `05:30 PM` / `م 05:30` as the current session time, while the timeline NOW line sits at ~5:46 PM inside the 5:30–6:30 block. **OWNER DECISION:** confirm whether times/NOW marker are static fixtures or computed from real time; keep timeline and board consistent. **DERIVED / OWNER DECISION**.
6. **NOW chip/fake live clock semantics.** The board shows `NOW` and accent active row statically across all day variants and has no live ticking behavior or data updates in the prototype. **OWNER DECISION:** confirm static demo data vs runtime time/status logic. **VERIFIED (static prototype) / OWNER DECISION**.
7. **No row interactivity or accessibility semantics.** Rows/cards/chips are non-interactive `div`s with no links, hover, focus, or keyboard behaviour. **OWNER DECISION:** confirm whether session rows should remain non-interactive (recommended per prototype) and how to expose structured timetable data accessibly (e.g., semantic table on desktop, list/cards on mobile) without adding invented interactions. **DERIVED / OWNER DECISION**.
8. **Day-theme and reduced-motion parity.** Day frames are static; verify flip transition opacity and active-row contrast (`text/accent` on `accent/glow`) in Day theme at runtime. **UNVERIFIED**.
9. **Assets not exported locally.** NOW dot asset (`174c51ea8ee12fd4.svg` / Final UI `02b6c60a614a9082.svg`) needs a durable local export and provenance entry; temporary hashes must not become runtime URLs. **UNVERIFIED** until exported.
10. **Source layer conditional branches.** Design context for a `rest` variant conditionally renders flip/rest branches; only the resolved branch is visible. Do not duplicate rows/flaps or render both phases simultaneously. **VERIFIED (source anomaly)**.
11. **Tablet layout.** No tablet Figma design; desktop table minimum width vs tablet content width requires an engineering adaptation (§10). **UNVERIFIED**.

## 10. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Departure board. Any tablet layout is an engineering adaptation that must preserve the verified Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; desktop board is `1216` wide inside `padding: 64`; mobile cards are `342` wide inside `padding: 24` with section `padding: 8px 24px 56px`.
- **Desktop table fit:** the fixed desktop columns (`220 + 360 + 60 + 120`), four `24px` gaps, and `56px` horizontal row padding already consume `912px` before a usable Class column; at the full `1214px` inner width the Class column receives `302px`. The table therefore fits comfortably only when the board width approaches `~1100–1216px` (high landscape tablet with reduced `32–40px` inline padding). At those widths, retain the desktop table with `32–40px` inline padding and allow the Class column to flex; scale details/No./Status columns down slightly only if needed while keeping the same five-column order and right/left RTL mirror. This is engineering judgement, not Figma-verified.
- **Below the table fit:** use the verified mobile card pattern rather than squeezing or horizontally scrolling the table. On tablet, cards can be presented in a single column with a max width of ~`620–680px`, or in a 2-column grid where each card is at least `340px` wide and gaps `16–24px` (e.g., content width `≥ 720px`). In RTL, the grid must flow right→left so session order `01 → 02 → 03 → 04` reads from top-right to bottom-left. Keep card padding `16–20px`, radius `18`, and title/details right alignment. This is engineering judgement, not Figma-verified.
- **Card/table vertical rhythm:** keep the section bottom padding `56–80px` on tablet; scale the clock flaps between mobile `26×36` and desktop `34×46` (e.g., `30×40`) and ensure the time, index/status, title, and details remain legible at touch sizes.
- **Active highlight:** preserve the verified mobile `accent/glow` fill + `accent/default` border on card layouts and the desktop `accent/glow` fill + `border/default` top border on table layouts unless the owner decides to unify them (§9.4). In both cases keep active digits `text/accent` and inactive digits `text/primary`.
- **RTL and Arabic typography:** mirror the table columns for AR on landscape tablet (Status → No. → Details → Class → Time left→right; Time at physical right); keep Arabic main copy right-aligned and use Readex Pro for Arabic class titles/details per owner decision, never the Latin Unbounded fallback. Keep the clock digits LTR with the Arabic `ص`/`م` marker before them; mirror the mobile Top metadata bar so time sits at the right and index/`NOW` at the left. These are engineering suggestions, not Figma-verified.
- **Do not invent interactions:** tablet rows/cards remain static like desktop/mobile; preserve the day-click telemetry/flip behavior from the Days strip and the verified timings. **UNVERIFIED** for tablet-specific hover/touch states.
- These choices are engineering judgement only and must not be described as Figma-verified.
