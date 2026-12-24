# Concept 2 Timetable — Hero (`Hero — Scoreboard`) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, tokens, assets, and prototype interactions for the **Timetable Hero** band (label, title, filters, week control) in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI page `153:4`, Mobile Final UI page `153:5`, Prototype page `153:7`, Motion Components page `153:8`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames, instances, and section placement

| Locale / viewport | Prototype Timetable screen | Hero section node on the screen | Size / placement |
| --- | --- | --- | --- |
| EN Desktop | `184:4680` (`1440×2447`) | `184:4681` — `Hero — Scoreboard` | `1344×370` at `(96, 0)` |
| AR Desktop | `184:7478` (`1440×2460`) | `184:7479` — `Hero — Scoreboard` | `1344×375` at `(0, 0)` |
| EN Mobile | `184:12434` (`390×3016`) | `199:29583` — `Hero — Scoreboard` | `390×445` at `(0, 0)`, inside `Scoreboard block` `199:31013` |
| AR Mobile | `184:14646` (`390×2963`) | `199:33463` — `Hero — Scoreboard` | `390×412` at `(0, 0)`, inside `Scoreboard block` `199:34893` |

- **Final UI Night frames (VERIFIED):** EN Desktop page `174:491` (hero `174:492`); AR Desktop page `176:1995` (hero `176:1996`); EN Mobile page `181:445`; AR Mobile page `182:3682`. **Final UI Day frames (VERIFIED):** EN Desktop page `183:4615` (hero `183:4616`); AR Desktop page `183:6104` (hero `183:6105`); EN Mobile page `183:7952`; AR Mobile page `183:9585`.
- **Prototype screen composition:** EN Desktop `184:4680` = `Hero — Scoreboard` `184:4681` → `Scoreboard block` variant instance `198:30406` (`1344×772` at `(96,370)`) → `Final whistle — CTA` `198:30630` (`y=1142`) → Footer. AR Desktop `184:7478` = hero `184:7479` → `Scoreboard block` `199:27008` (`1344×774` at `(0,375)`) → CTA `199:27232` (`y=1149`) → Footer. EN Mobile `184:12434` = `Scoreboard block` `199:31013` (`390×1108` at `(0,0)`) → CTA `199:31196` (`y=1108`) → Footer `184:12555` (`y=1668`). AR Mobile `184:14646` = `Scoreboard block` `199:34893` (`390×1058` at `(0,0)`) → CTA `199:35076` (`y=1058`) → Footer `184:14767` (`y=1618`). **VERIFIED**.
- **Section order:** Hero → Days strip → Day timeline → Departure board → Final whistle CTA → Footer. On **Desktop**, Days strip / Day timeline / Departure board are separate siblings inside the Scoreboard component root. On **Mobile**, the Days strip sits inside the Hero frame (`y=373` EN / `y=340` AR), the Day timeline is absent, and the Departure board follows the Hero inside the Scoreboard block. The site header is global layout, not a child of the page frame. **VERIFIED**.
- Hero content and geometry are identical across all seven `Day=1..7` variants and both `Phase=flip` / `Phase=rest` states; only the day strip and board state change during switching. **VERIFIED** (see `research/timetable-days.md`).

## 1. Structure and layout — VERIFIED

The Timetable Hero is a **typographic control band** over `bg/page`: section label → title → filter row → week control. It is transparent, with no imagery, scrim, HUD ticks, or decorative wrapper. On Desktop the Week control joins the filter row; on Mobile the Week control wraps to its own row, followed immediately by the Days strip.

### 1.1 Desktop (`1344×370` EN / `1344×375` AR)

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `184:4681` / `184:7479` | column, `gap: 28`, `align-items: flex-start`, `padding: 150px 64px 40px`, width `1344`, transparent | column, `gap: 28`, `align-items: flex-end`, `padding: 150px 64px 40px`, width `1344`, transparent |
| Section label | `184:4682` / `184:7480` | `(64,150)` `107×17`; row, `gap: 10`, `align-items: center`; dot `184:4683` `8×8`, label `184:4684` `89×17` | `(1175,150)` `105×18`; row, `justify-content: flex-end`, `gap: 10`, `align-items: center`; label `184:7481` `87×18`, dot `184:7482` `8×8` at the **right** of the text |
| Title | `184:4685` / `184:7483` | `(64,195)` `722×57` (1 line) | `(831,196)` `449×60` (1 line), right-aligned |
| Filters row | `184:4686` / `184:7484` | `(64,280)` `1216×50`; row, `gap: 14`, `align-items: center` | `(64,284)` `1216×51`; row, `gap: 14`, `align-items: center`, `justify-content: flex-end` |
| Segment | `184:4687` / `184:7495` | `(0,2.5)` `188×45` | `(1049,1.5)` `167×48` |
| Option order | `184:4688` / `184:7496`, `184:7498` | left `Men` (active), right `Women` | left `نساء` (Women, inactive), right `رجال` (Men, active) |
| Age dropdown | `184:4692` / `184:7492` | `(202,0)` `164×50` | `(867,0)` `168×51` |
| Dropdown internals | `184:4693`, `184:4694` / `184:7493`, `184:7494` | label `All age groups` at `(19,14)`; glyph `▾` at right | arrow `▾` at left (`x=19`); label `كل الفئات العمرية` at `(49,14)` |
| Spacer | `184:4695` / `184:7491` | `(380,0)` `596×10` (flex-grow space) | `(244,0)` `609×10` |
| Week control | `184:4696` / `184:7485` | `(990,3)` `226×44`; row, `gap: 12`, `align-items: center` | `(0,3.5)` `230×44`; row, `gap: 12`, `align-items: center` |
| Week arrows + range | `184:4697`, `184:4699`, `184:4700` / `184:7486`, `184:7488`, `184:7489` | Prev `44×44` left → range `28 Nov – 4 Dec` → Next `44×44` right (`x=182`) | Next `44×44` left (`x=0`) → range `28 نوفمبر – 4 ديسمبر` (`x=56`, `118` wide) → Prev `44×44` right (`x=186`) |

- EN content starts at `x=64` (left inset); AR content is anchored to `x=1280` (right inset `1344 - 64`) and the row is packed to the right with `justify-content: flex-end`. **VERIFIED**.
- Desktop height checks: EN `150 + 17 + 28 + 57 + 28 + 50 + 40 = 370`; AR `150 + 18 + 28 + 60 + 28 + 51 + 40 = 375`. **DERIVED**.
- EN filter order left→right: Segment → Dropdown → spacer → Week. AR filter order left→right: Week → spacer → Dropdown → Segment (logical RTL order starts at the right with Segment → Dropdown → spacer → Week). **VERIFIED**.
- The Week controls are not placed in a shared container with the dropdown; the spacer separates the filter controls from the week control. **VERIFIED**.

### 1.2 Mobile (`390×445` EN / `390×412` AR)

| Element | Node (EN / AR) | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Root | `199:29583` / `199:33463` | column, `gap: 16`, `align-items: flex-start`, `padding: 136px 24px 16px`, width `390` | column, `gap: 16`, `align-items: flex-end`, `padding: 136px 24px 16px`, width `390` |
| Section label | `199:29584` / `199:33464` | `(24,136)` `107×17`; dot `199:29585` `8×8` at left, label `199:29586` at right | `(261,136)` `105×18`; label `199:33465` `87×18`, dot `199:33466` `8×8` at the **right** |
| Title | `199:29587` / `199:33467` | `(24,169)` `342×68` (2 lines) | `(24,170)` `342×34` (1 line), right-aligned |
| Filters row | `199:29588` / `199:33468` | `(24,253)` `333×48`; row, `gap: 8`, `align-items: center` | `(51,220)` `315×48`; row, `gap: 8`, `align-items: center`, `justify-content: flex-end` |
| Segment | `199:29589` / `199:33472` | `(0,1.5)` `188×45`; Men `199:29590` `76×35` active, Women `199:29592` `98×35` inactive | `(148,0)` `167×48`; Women `199:33473` `75×38` inactive, Men `199:33475` `78×38` active |
| Age dropdown | `199:29594` / `199:33469` | `(196,0)` `137×48`; label `All age groups` `199:29595` at `(15,14)`, glyph `▾` `199:29596` at `(116,13)` | `(0,0)` `140×48`; arrow `▾` `199:33470` at `(15,13)`, label `كل الفئات العمرية` `199:33471` at `(33,14)` |
| Week control | `199:29597` / `199:33477` | `(24,317)` `342×40`; `justify-content: space-between`; Prev `40×40` `x=0`, range `x=114`, Next `40×40` `x=302` | `(24,284)` `342×40`; `justify-content: space-between`; Next `40×40` `x=0`, range `x=112`, Prev `40×40` `x=302` |
| Days strip | `199:29603` / `199:33483` | `(24,373)` `342×56` (see `research/timetable-days.md`) | `(24,340)` `342×56` (see `research/timetable-days.md`) |

- Mobile height checks: EN `136 + 17 + 16 + 68 + 16 + 48 + 16 + 40 + 16 + 56 + 16 = 445`; AR `136 + 18 + 16 + 34 + 16 + 48 + 16 + 40 + 16 + 56 + 16 = 412`. **DERIVED**.
- EN filter widths: `188 + 8 + 137 = 333`; AR filter widths: `140 + 8 + 167 = 315`, right-aligned to `x=366`. **DERIVED**.
- Mobile keeps the desktop segment sizes (`188×45` EN, `167×48` AR) but reduces the age dropdown (`137×48` EN, `140×48` AR) and week arrows (`40×40`). The days strip is the final child of the Hero root on mobile. **VERIFIED**.

### 1.3 Shared control anatomy

| Control | Visual spec |
| --- | --- |
| Gender segment container | Transparent fill; `1px border/strong`; radius `999`; `padding: 4`; row, `gap: 4`. EN `188×45`, AR `167×48`, `justify-content: flex-end` on AR. |
| Segment options | Active: `bg accent/default`, radius `999`, label `accent/on`. Inactive: transparent, label `text/muted`. EN options use `Space Grotesk Bold 15px`, `line-height: none`; AR options use `Readex Pro SemiBold 15px / 1.2`. EN sizes `Men 76×35`, `Women 98×35`; AR sizes `نساء 75×38`, `رجال 78×38`. |
| Age dropdown | Transparent fill; `1px border/strong`; radius `999`. Desktop padding `13px 18px`, gap `24`; mobile padding `12px 14px`, gap `12`. Value text `text/primary`; glyph `▾` is a text character in `text/muted`, not an SVG asset. |
| Week control | Row, `align-items: center`, gap `12` desktop / `space-between` mobile full-width. Arrow buttons have no visible fill/border and use exported arrow SVGs. Range label is centered between the arrows (desktop fixed gap; mobile space-between). |
| Section label dot | `8×8` rounded-rectangle vector, radius `2`, `accent/default`; not an exported asset. Positioned at inline-start (left in EN, right in AR in physical terms). |

- No shadows, gradients, blurs, or extra decorative borders are present in the hero. **VERIFIED** (absence).

## 2. Content and copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Section label | `WEEKLY PLAN` | `الخطة الأسبوعية` |
| Title | `FOOTBALL TIMETABLE` | `جدول حصص كرة القدم` |
| Gender option 1 | `Men` (initially active) | `نساء` (Women, initially inactive) |
| Gender option 2 | `Women` | `رجال` (Men, initially active) |
| Age dropdown value | `All age groups` | `كل الفئات العمرية` |
| Week range | `28 Nov – 4 Dec` | `28 نوفمبر – 4 ديسمبر` |
| Days strip copy | `SAT 28`, `SUN 29`, `MON 30`, `TUE 1`, `WED 2`, `THU 3`, `FRI 4` | `سبت 28`, `أحد 29`, `اثنين 30`, `ثلاثاء 1`, `أربعاء 2`, `خميس 3`, `جمعة 4` (right→left active first) |

- The week range uses an en dash (`–`) surrounded by spaces in both locales. The dropdown displays only the single current value; no option list is present in the frames. **VERIFIED**.
- AR segment labels are mirrored relative to EN: `نساء` (Women) on the physical left, `رجال` (Men) on the physical right, with `رجال` active by default. **VERIFIED**.

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12 / 1.5`, `text/accent` |
| Title | Unbounded SemiBold `52 / 1.1`, tracking `-1.5%`, `text/primary` | Readex Pro SemiBold `42 / 1.42`, `text/primary`, right-aligned |
| Segment active label | Space Grotesk Bold `15px`, `line-height: none`, `accent/on` | Readex Pro SemiBold `15 / 1.2`, `accent/on` |
| Segment inactive label | Space Grotesk Bold `15px`, `line-height: none`, `text/muted` | Readex Pro SemiBold `15 / 1.2`, `text/muted` |
| Dropdown value | Space Grotesk Regular `14 / 1.55`, `text/primary` (`All age groups`) | Readex Pro Regular `13 / 1.75`, `text/primary` (`كل الفئات العمرية`) |
| Dropdown glyph | Space Grotesk Regular `14 / 1.55`, `text/muted` | Space Grotesk Regular `14 / 1.55`, `text/muted` |
| Week range | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/primary` | Readex Pro Medium `12 / 1.5`, `text/primary` |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12 / 1.5`, `text/accent` |
| Title | Unbounded SemiBold `30 / 1.12`, tracking `-1%`, `text/primary` (wraps to 2 lines) | **Unbounded SemiBold `30 / 1.12`, tracking `-1%` assigned to Arabic** (`199:33467`) — **font defect** |
| Filter text | Same control typography as desktop; dropdown `Space Grotesk Regular 13 / 1.55` | Same control typography as desktop; dropdown `Readex Pro Regular 13 / 1.75` |
| Week range | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/primary` | Readex Pro Medium `12 / 1.5`, `text/primary` |

- All colors map to existing design-system tokens (`bg/page`, `text/primary`, `text/muted`, `text/accent`, `border/strong`, `accent/default`, `accent/on`); the hero introduces no new tokens. **VERIFIED**.
- Unbounded is a Latin display family with no Arabic coverage; assigning it to the AR mobile title is a source typography defect (same pattern as the Classes hero defect). **DERIVED** (see §8).

## 4. Prototype interactions — VERIFIED

| Locale / viewport | Trigger | Action |
| --- | --- | --- |
| EN/AR Desktop/Mobile | `ON_CLICK` on `Option / Men` | `SET_VARIABLE`: BOOLEAN `325:3217` = `true`; BOOLEAN `325:3218` = `false`; FLOAT `372:42155` = `0` |
| EN/AR Desktop/Mobile | `ON_CLICK` on `Option / Women` | `SET_VARIABLE`: BOOLEAN `325:3217` = `false`; BOOLEAN `325:3218` = `true`; FLOAT `372:42155` = `100` |

- The gender segment only sets variables; it has **no** `CHANGE_TO`, `NAVIGATE_TO`, or visible hero state change. Timetable has no `Gender` component variant, and all seven Scoreboard day variants show the same sessions. The visible effect of these variables on the Timetable page is therefore **UNVERIFIED** (same unresolved behavior as the Classes hero segment). **OWNER DECISION** (see §8).
- Variable names for `325:3217`, `325:3218`, `372:42155` were not resolved from the inspected data; only IDs, types, and values are verified. **UNVERIFIED**.
- **Week Prev / Next:** no interaction records; the arrows are static frames with no `ON_CLICK`. Week switching behavior is **UNVERIFIED / OWNER DECISION**.
- **Age dropdown:** no interaction record, no option list, and no expanded state in the frames. Its behavior and option values are **UNVERIFIED / OWNER DECISION**.
- **Day switching:** handled by the Days strip inside the Scoreboard block (six inactive day buttons per state) and documented in `research/timetable-days.md`. **VERIFIED**.
- The hero itself has no `ON_HOVER`, focus, pressed, keyboard-specific, or section-entry interaction record. The Scoreboard block's initial `Phase=flip` after-delay entry transition affects the day/board state, not the hero controls. **VERIFIED** (absence) / **DERIVED** (entry state).
- No hover/focus/pressed visual states are represented for the segment options, dropdown, or week arrows. **OWNER DECISION** at implementation (use shared accessible focus-visible styling).

## 5. Assets — VERIFIED

Week arrow controls are exported SVGs in the prototype frames. Export hashes are temporary source references and must not become runtime URLs.

| Locale / viewport | Prev hash (source node) | Next hash (source node) |
| --- | --- | --- |
| EN Desktop (prototype) | `04a4a59bfbaee6ed.svg` (`184:4697`) | `48814c94aae3941b.svg` (`184:4700`) |
| AR Desktop (prototype) | `a3aa4548f9c05c4d.svg` (`184:7489`) | `2f72e4cedeb9a844.svg` (`184:7486`) |
| EN Mobile (prototype) | `fbc04fe69dc83324.svg` (`199:29598`) | `e6d2785752da87a4.svg` (`199:29601`) |
| AR Mobile (prototype) | `82b27d07066183b6.svg` (`199:33481`) | `5d4cfdac6f078108.svg` (`199:33478`) |

- Figma metadata also exposes a `13×12` `Arrow` vector child inside each `40×40`/`44×44` week control (e.g. `184:7487`, `199:29599`); design context renders each arrow container as a full-size image using the hashes above. **VERIFIED**.
- Final UI Day frames re-export the same control graphics under different temporary hashes (e.g. EN Desktop `ca1d1b47674fc025.svg` / `4a46ec210cb5539f.svg`; AR Desktop `ea9c0566e11d11c5.svg` / `99c4b0a76ef174ae.svg`; EN Mobile `62e46c2335da66c4.svg` / `8a1bfa61e0955c5a.svg`). Treat these as frame-specific export IDs, not evidence of different artwork. **VERIFIED**.
- The section label dot is a vector `rounded-rectangle` (`8×8`, radius `2`, `accent/default`), not an asset. The dropdown arrow `▾` is a text glyph, not an asset. No other image/SVG assets are used by the hero. **VERIFIED** (absence).
- Timetable assets are not yet listed in `docs/design-system-assets.md` or exported to local project files; durable local exports and provenance entries are required at implementation. **UNVERIFIED** until exported.

## 6. Theme behaviour — VERIFIED for captured token values / UNVERIFIED for interaction parity

- Day and Night final UI frames contain the same hero structure and geometry; theme differences are token-only. **VERIFIED**.
- Captured Night tokens: `bg/page #060a12`, `text/primary #eef3ff`, `text/muted #8b97ae`, `text/accent #c8ff2e`, `border/strong #2c3a58`, `accent/default #c8ff2e`, `accent/on #060a12`. **VERIFIED**.
- Captured Day tokens: `bg/page #eef2f6`, `text/primary #0a1220`, `text/muted #556175`, `text/accent #3e7a00`, `border/strong #b3bfce`; `accent/default #c8ff2e` and `accent/on #060a12` stay unchanged. Figma's generated Day-frame code keeps Night literals as CSS fallback values in places; implementation must consume theme variables, not generated fallbacks. **VERIFIED** (captures + Design System) / **DERIVED** (mapping).
- Day frames are static captures; whether the gender variable click, week controls, dropdown, and day transitions behave the same in Day mode is **UNVERIFIED**.
- There is no theme-specific hero variant; it is token-only theming. **VERIFIED**.

## 7. Responsive and RTL behaviour — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Root layout | Single column, `gap: 28`, `padding: 150px 64px 40px` | Single column, `gap: 16`, `padding: 136px 24px 16px`, includes Days strip |
| Header/title | EN `52/1.1` 1 line; AR `42/1.42` 1 line | EN `30/1.12` 2 lines; AR `30/1.12` 1 line (font defect) |
| Filter row | Segment + inline Dropdown + spacer + Week in one `50`/`51`-high row | Segment + Dropdown in one row; Week wraps below on its own `40`-high row |
| Segment | EN `188×45`; AR `167×48` | Same sizes as desktop |
| Dropdown | EN `164×50`; AR `168×51`; padding `13px 18px` | EN `137×48`; AR `140×48`; padding `12px 14px` |
| Week control | EN `226×44`; AR `230×44`; arrows `44×44` | `342×40`; arrows `40×40`; space-between |
| Section height | EN `370`; AR `375` | EN `445`; AR `412` |

### 7.2 RTL (AR) behaviour

- Desktop root uses `align-items: flex-end`; label, title, and filters all anchor to the physical right edge (`x=1280` for the content box). Label order is text then dot; the dot sits at the physical right of `الخطة الأسبوعية`. **VERIFIED**.
- Desktop filter row is mirrored: Week at the left, Dropdown in the middle, Gender segment at the right. Inside Week, `Next` is on the left and `Prev` on the right. Inside Dropdown, the glyph is on the left and the Arabic value occupies the right side. **VERIFIED**.
- Mobile root is right-anchored (`filters` frame ends at `x=366 = 390 - 24`): Dropdown on the left, Segment on the right (`رجال` active at the far right). Week row mirrors to `Next` left / `Prev` right. **VERIFIED**.
- Arabic copy is right-aligned and uses Readex Pro except for the AR mobile title font defect. The week range contains Arabic month names and Latin digits (`28` / `4`), isolated within the range string. **VERIFIED**.
- Label dot stays to the right of the Arabic label in both viewports (it is visually the last, rightmost item), matching RTL start-edge alignment. **VERIFIED**.
- The AR gender segment has `نساء` on the physical left and `رجال` on the physical right, matching the EN physical mirror (Women left, Men right) rather than reversing the labels within the segment; active Men is always at the right end. **VERIFIED**.

## 8. Open items and owner decisions

1. **AR mobile hero title font defect.** `199:33467` assigns `Unbounded SemiBold 30/1.12` to the Arabic title `جدول حصص كرة القدم`, while AR Desktop (`184:7483`) uses Readex Pro SemiBold `42/1.42` and AR labels/controls use Readex Pro. Unbounded lacks Arabic coverage and would fall back to a system font. **OWNER DECISION:** confirm the Arabic mobile title should use Readex Pro SemiBold at the equivalent mobile size (recommended, consistent with other AR sections) and confirm the exact mobile size/line-height.
2. **Gender segment variables have no visible Timetable-page effect.** `Option / Men` and `Option / Women` only set `325:3217`, `325:3218`, and `372:42155`; there is no `CHANGE_TO`/destination and the Timetable board/timeline does not vary by gender. **OWNER DECISION:** confirm whether this is a shared header control whose state is consumed elsewhere (e.g., global preference or future content swap), should be non-functional/decorative on Timetable, or should filter/highlight timetable content not present in the prototype. **UNVERIFIED** until confirmed.
3. **Variable names unresolved.** IDs `325:3217`, `325:3218` (BOOLEAN) and `372:42155` (FLOAT, values `0`/`100`) have no resolved names. **UNVERIFIED** — implementation should replace them with explicit gender state.
4. **Week Prev/Next have no prototype behavior.** There are no interactions, no alternate week frames, and no other week ranges shown. **OWNER DECISION:** confirm whether week navigation should change the strip/board dates (and what happens to the selected day/board content), be disabled, or be decorative. Week range switching is **UNVERIFIED**.
5. **Age dropdown has no expanded state or options.** Only the closed value `All age groups` / `كل الفئات العمرية` exists; no menu, option list, filter behavior, or hover/focus state is documented. **OWNER DECISION:** confirm dropdown options, interaction, and whether selecting an age group filters the Days strip/timeline/board. **UNVERIFIED**.
6. **Timetable content is identical across day variants.** All `Day=1..7` variants share the same four sessions/times/status; only the active date changes. If the day selector should change sessions, the content for Days 2–7 is missing from Figma. **OWNER DECISION** (also documented in `research/timetable-days.md` and `research/timetable-departure-board.md`).
7. **No hover, pressed, or focus states.** No `ON_HOVER` or focus/keyboard interactions exist for segment options, dropdown, or arrows. **OWNER DECISION** at implementation (reuse shared accessible focus/hover treatment).
8. **Day-theme parity and fallback literals.** Day frames are static; verify segment/dropdown/week behavior in Day mode. Day-frame generated code can retain Night hex fallbacks; implementation must bind theme tokens. **UNVERIFIED / DERIVED**.
9. **Assets not exported locally.** Week arrow SVGs need durable local exports and provenance entries in `docs/design-system-assets.md`; the temporary hashes above are source references only. **UNVERIFIED** until exported.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Timetable Hero. Any tablet layout is an engineering adaptation that must preserve the verified Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; verified desktop content width is `1344` with `64px` inline padding (content `1216`), mobile is `390` with `24px` inline padding (content `342`).
- **Hero column:** keep the label → title → filter sequence at all tablet widths. Use fluid inline padding (`32–40px` landscape, `24–32px` portrait) and fluid title sizing between the mobile `30px` and desktop `52px` endpoints (e.g., `clamp(36px, 5vw, 48px)` at landscape). Do not scale the AR mobile font defect into tablet; use Readex Pro for Arabic title text. These are engineering suggestions, not Figma-verified.
- **Filter row:** at landscape widths, keep Segment, Dropdown, spacer, and Week on one row like desktop, reducing gap if needed and allowing the Week range label to stay nowrap; at portrait widths, keep Segment + Dropdown on one row and let Week occupy its own full-width row like mobile. Maintain segment touch sizes (`188×45` / `167×48`) and enlarge dropdown/week hit targets to at least `44px`.
- **RTL:** mirror the tablet arrangement exactly as desktop/mobile: Segment at the right (with `رجال` active at the right end), Dropdown left of it, Week at the far left in landscape or as its own row with `Next` left / `Prev` right; title and label right-anchored with the dot to the right of the label. Keep the dropdown glyph on the left of the Arabic value. These are engineering suggestions, not Figma-verified.
- **Unresolved behavior:** do not invent week-switching, age filtering, or gender-driven content on tablet; implement only after the owner resolves §8.2–§8.5.
- These choices are engineering judgement only and must not be described as Figma-verified.
