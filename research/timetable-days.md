# Concept 2 Timetable — Days (`Days — Flip strip`) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, tokens, variant states, and prototype interactions for the Timetable **Days strip** (`Day=1..7` × `Phase=flip|rest`) in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI page `153:4`, Mobile Final UI page `153:5`, Prototype page `153:7`, Motion Components page `153:8`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames, instances, and variant sets

| Locale / viewport | Prototype Timetable screen | Days strip node on screen | Size / placement |
| --- | --- | --- | --- |
| EN Desktop | `184:4680` (`1440×2447`) | `198:28443` inside `Scoreboard block` `198:30406` / `Day=1, Phase=rest` `198:28442` | `1344×119` at `(0,0)` of the block (page `y=370`) |
| AR Desktop | `184:7478` (`1440×2460`) | `199:25045` inside `Scoreboard block` `199:27008` / `Day=1, Phase=rest` `199:25044` | `1344×120` at `(0,0)` of the block (page `y=375`) |
| EN Mobile | `184:12434` (`390×3016`) | `199:29603` inside `Hero — Scoreboard` `199:29583` / `Scoreboard block` `199:31013` | `342×56` at `(24,373)` inside the hero; no separate strip sibling |
| AR Mobile | `184:14646` (`390×2963`) | `199:33483` inside `Hero — Scoreboard` `199:33463` / `Scoreboard block` `199:34893` | `342×56` at `(24,340)` inside the hero; no separate strip sibling |

- **Scoreboard component variant sets (page `153:8` / prototype source):** EN Desktop root `Day=1, Phase=rest` `198:28442` (`1344×772`); AR Desktop root `199:25044` (`1344×774`); EN Mobile `199:29582` (`390×1108`); AR Mobile `199:33462` (`390×1058`). All variants are `1344×772` (EN D), `1344×774` (AR D), `390×1108` (EN M), or `390×1058` (AR M). **VERIFIED**.
- **Final UI frames (VERIFIED):**
  - Desktop: EN Night `174:491` (hero `174:492`, strip inside the Scoreboard block); EN Day `183:4615` (Days `183:4637` at `y=370`, `1344×119`); AR Night `176:1995` (hero `176:1996`); AR Day `183:6104` (hero `183:6105`, containing the strip).
  - Mobile: EN Night `181:445`; EN Day `183:7952`; AR Night `182:3682`; AR Day `183:9585`. The strip is inside the hero root in every mobile frame.
- **Section order:** Hero → **Days strip** → Day timeline → Departure board → Final whistle CTA → Footer on Desktop. On Mobile the strip is embedded at the bottom of the Hero frame, no Day timeline exists, and the Departure board follows the Hero. **VERIFIED**.
- **Default state:** `Day=1` = Saturday 28, initially active (`Phase=rest` appearance). The prototype screen's Scoreboard block starts by running the `Phase=flip` → `Phase=rest` entry transition; the Final UI captures show the `rest` appearance. **VERIFIED / DERIVED**.

### Complete day variant matrix (`Phase=flip` → `Phase=rest`)

| Day | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| `Day=1` (Sat 28) | `198:28291` → `198:28442` | `199:24893` → `199:25044` | `199:29472` → `199:29582` | `199:33352` → `199:33462` |
| `Day=2` (Sun 29) | `198:28593` → `198:28744` | `199:25195` → `199:25346` | `199:29692` → `199:29802` | `199:33572` → `199:33682` |
| `Day=3` (Mon 30) | `198:28895` → `198:29046` | `199:25497` → `199:25648` | `199:29912` → `199:30022` | `199:33792` → `199:33902` |
| `Day=4` (Tue 1) | `198:29197` → `198:29348` | `199:25799` → `199:25950` | `199:30132` → `199:30242` | `199:34012` → `199:34122` |
| `Day=5` (Wed 2) | `198:29499` → `198:29650` | `199:26101` → `199:26252` | `199:30352` → `199:30462` | `199:34232` → `199:34342` |
| `Day=6` (Thu 3) | `198:29801` → `198:29952` | `199:26403` → `199:26554` | `199:30572` → `199:30682` | `199:34452` → `199:34562` |
| `Day=7` (Fri 4) | `198:30103` → `198:30254` | `199:26705` → `199:26856` | `199:30792` → `199:30902` | `199:34672` → `199:34782` |

- Every day pair is a separate variant in each locale/viewport. Only the active day card changes between `Day=1..7`; the timeline and Departure board content are identical in all seven variants (source content gap, see §8). **VERIFIED**.

## 1. Structure and layout — VERIFIED

The strip is a single row of seven equal-width day cards. Desktop cards are taller with a flap seam; mobile cards are compact with no seam. Active state is `bg accent/default` + `accent/default` border + `accent/on` text; inactive state is `bg bg/surface` + `border/default` border, muted day label, and `text/primary` date.

### 1.1 Desktop (`1344×119` EN / `1344×120` AR)

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `198:28443` / `199:25045` | row, `gap: 10`, `align-items: flex-start`, `padding: 0 64px 32px`, width `1344` | row, `gap: 10`, `align-items: flex-start`, `justify-content: flex-end`, `padding: 0 64px 32px`, width `1344` |
| Cards | 7 equal `flex-1` cards | `165.14×87` each; `rounded 14`; column, `gap: 6`, `align-items: center`, `padding: 16px 10px` | `165.14×88` each; same radius/gap/padding/alignment; right-anchored row |
| Card x positions | — | `64`, `239.14`, `414.29`, `589.43`, `764.57`, `939.71`, `1114.86` | same physical x positions, but reversed content order (see §2) |
| Active card | EN `198:28444` / AR `199:25070` | `Day / Sat 28`: `bg accent/default`, `1px accent/default` border, radius `14` | `Day / Sat 28` at the rightmost position (`x=1114.86`): same active fill/border |
| Inactive card | e.g. EN `198:28448` (Sun 29) / AR `199:25046` (Fri 4) | `bg bg/surface`, `1px border/default` border, radius `14` | same |
| Flap seam | EN active `198:28447`; inactive e.g. `198:28451` | `position: absolute`; `1px` high full-width line (`left:-1px`, right offset `-0.86` etc.); metadata `y=51.5`; CSS `top: calc(50% + 8.5px)`; active `#00000026`, inactive `#00000059`; `translateY(-50%)`; clipped by card `rounded 14` | same 1px line; metadata `y=51.5`; CSS `top: calc(50% + 8px)`; active `#00000026`, inactive `#00000059`; left/right offsets mirror (e.g. `left:-0.86px; right:-1px`) |
| Card height vs strip | — | strip `119 = 87 + 32` bottom padding (no top padding) | strip `120 = 88 + 32` bottom padding |

- Desktop EN and AR both contain a `Flap seam` overlaid across the card around its mid-height, visually splitting label/date like a split-flap board. The seam is a styled 1px `div`, not an asset. **VERIFIED**.
- Card widths are fluid (`flex: 1`) distributed inside the `1216px` content width with six `10px` gaps: `(1216 - 60) / 7 ≈ 165.14`. **DERIVED**.
- The Day timeline begins immediately after the strip wrapper; its own `pt-8` supplies the gap beneath the `32px` strip bottom padding. **VERIFIED**.

### 1.2 Mobile (`342×56` in both locales)

| Element | Node (EN / AR) | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Root | `199:29603` / `199:33483` | row, `gap: 5`, `align-items: flex-start`, `width: 342`, `whitespace-nowrap`; positioned at `(24,373)` inside Hero `390×445` | row, `gap: 5`, `align-items: flex-start`, `justify-content: flex-end`, `width: 342`, `whitespace-nowrap`; at `(24,340)` inside Hero `390×412` |
| Cards | 7 equal `flex-1` cards | `44.57×56` each; `rounded 10`; column, `gap: 3`, `align-items: center`, `padding: 10px 4px` | same card geometry; right-anchored row |
| Card x positions | — | `0`, `49.57`, `99.14`, `148.71`, `198.29`, `247.86`, `297.43` (inside the 342-wide strip) | same physical x positions; reversed content order (see §2) |
| Active card | EN `199:29604` / AR `199:33502` (`rest`) | `Day / Sat 28` at `x=0`: `bg accent/default`, `1px accent/default`, `rounded 10`, label/date `accent/on` | `Day / Sat 28` at the rightmost `x=297.43`: same active fill/border/text |
| Inactive card | e.g. EN `199:29607` / AR `199:33484` | `bg bg/surface`, `1px border/default`, `rounded 10`, label `text/muted`, date `text/primary` | same |
| Flap seam | **none** | No seam child in any mobile day card (only label + date). | No seam child in any mobile day card. |

- Mobile strip width check: seven `44.57` cards + six `5` gaps = `312 + 30 = 342`. **DERIVED**.
- The mobile strip sits inside the Hero frame, so the Hero height already includes it (`EN 373 + 56 + 16 = 445`; `AR 340 + 56 + 16 = 412`). The Departure board starts immediately after the Hero at `y=445` EN / `y=412` AR. **VERIFIED**.
- Mobile intentionally omits the desktop `Flap seam`; there is no substitute seam or divider in mobile cards. **VERIFIED**.
- Day timeline is not present on mobile. **VERIFIED** (see `research/timetable-day-timeline.md`).

### 1.3 Card anatomy and styling

| Part | Desktop | Mobile |
| --- | --- | --- |
| Active card | `bg accent/default`, `1px accent/default`; label `accent/on`, date `accent/on` | same tokens; radius `10` |
| Inactive card | `bg bg/surface`, `1px border/default`; label `text/muted`, date `text/primary` | same tokens; radius `10` |
| Card layout | column, `align-items: center`, `gap: 6`, `padding: 16px 10px`, `rounded 14` | column, `align-items: center`, `gap: 3`, `padding: 10px 4px`, `rounded 10` |
| Semantic element | Active card is a non-interactive `div`; inactive cards are `<button>` elements with `ON_CLICK`. | Same. |
| Cursor / hover | No hover or focus styling is defined in the frames. **UNVERIFIED**. | Same. |

- There are no icons, arrows, or images inside the day cards. **VERIFIED** (absence).

## 2. Content and copy — VERIFIED

### 2.1 Day labels and dates

| Locale | Physical order left → right | Reading order (inline-start → end) | Initial active |
| --- | --- | --- | --- |
| EN | `SAT 28`, `SUN 29`, `MON 30`, `TUE 1`, `WED 2`, `THU 3`, `FRI 4` | `SAT 28` → `FRI 4` | `SAT 28` (leftmost) |
| AR | `جمعة 4`, `خميس 3`, `أربعاء 2`, `ثلاثاء 1`, `اثنين 30`, `أحد 29`, `سبت 28` | `سبت 28` → `جمعة 4` (right → left) | `سبت 28` (rightmost) |

- Dates are rendered as Latin digits in both locales (`28`, `29`, `30`, `1`, `2`, `3`, `4`). The AR day names are `سبت` (Sat), `أحد` (Sun), `اثنين` (Mon), `ثلاثاء` (Tue), `أربعاء` (Wed), `خميس` (Thu), `جمعة` (Fri). **VERIFIED**.
- The strip shows the same week (`28 Nov – 4 Dec` / `28 نوفمبر – 4 ديسمبر`) as the hero Week control. **VERIFIED**.

### 2.2 AR day-label font defect (mobile)

- **Desktop AR:** day labels use `Readex Pro Medium 12 / 1.5`, `text-right` (`dir="auto"`), correct Arabic family. **VERIFIED**.
- **Mobile AR:** every AR day label (`199:33485` `جمعة`, `199:33488` `خميس`, `199:33491` `أربعاء`, `199:33494` `ثلاثاء`, `199:33497` `اثنين`, `199:33500` `أحد`, `199:33503` `سبت`) is assigned `JetBrains Mono Medium 9px / 1.4`, tracking `8%`, uppercase — a Latin-only mono font applied to Arabic text. **VERIFIED (source defect)**.
- JetBrains Mono has no Arabic glyph coverage; the labels would fall back to a system font and lose the intended design language. **OWNER DECISION** (see §8.2).

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Day label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase; active `accent/on`, inactive `text/muted` | Readex Pro Medium `12 / 1.5`, `text-right`; active `accent/on`, inactive `text/muted` |
| Date | Unbounded Medium `30 / 1.0`, tracking `-1%`; active `accent/on`, inactive `text/primary` | Unbounded Medium `30 / 1.0`, tracking `-1%`; active `accent/on`, inactive `text/primary` |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Day label | JetBrains Mono Medium `9 / 1.4`, tracking `8%`, uppercase; active `accent/on`, inactive `text/muted` | **JetBrains Mono Medium `9 / 1.4`, tracking `8%`, uppercase assigned to Arabic** — font defect (§2.2) |
| Date | Unbounded Medium `18 / 1.0`, tracking `-1%`; active `accent/on`, inactive `text/primary` | Unbounded Medium `18 / 1.0`, tracking `-1%`; active `accent/on`, inactive `text/primary` |

- Tokens used by the strip: `bg/page` (section backdrop), `bg/surface`, `accent/default`, `accent/on`, `text/primary`, `text/muted`, `border/default`, plus literal seam colors `#00000026` (active) and `#00000059` (inactive). No new design-system tokens are introduced. **VERIFIED**.

## 4. Variant states and state model — VERIFIED

Each of the seven `Day=N` states exists twice: `Phase=flip` and `Phase=rest`.

| State | Days strip | Departure board | Timeline | Rest profile |
| --- | --- | --- | --- | --- |
| `Phase=flip` | Active day date has `opacity: 0` (hidden) while its day label remains visible; inactive day dates remain visible. | All four board rows have `opacity: 60`; all flap digits have `opacity: 0` (flap boxes/seams remain visible). | Timeline remains fully visible and unchanged. | Transient flip state shown for `0.05s` before auto-transition to `rest`. |
| `Phase=rest` | Active day date visible; all inactive dates visible. | Rows at full opacity; flap digits visible. | Timeline unchanged. | Settled state; Final UI frames show `rest`. |

- The flip hides only the **active** day's date, not all dates. **VERIFIED**.
- Active day card remains `div` (non-interactive) in both phases; inactive days are `<button>`. **VERIFIED**.

## 5. Prototype interactions — VERIFIED

### 5.1 Day switching

| Locale / viewport | Trigger | Action | Destination | Transition |
| --- | --- | --- | --- | --- |
| EN/AR Desktop/Mobile | `ON_CLICK` on any inactive day card | `CHANGE_TO` that day's `Phase=flip` variant | Same locale/viewport, selected `Day=N` | `SMART_ANIMATE` `0.2s`, cubic-bezier `(0.55, 0, 0.9, 0.5)`, `resetScrollPosition: true` |
| EN/AR Desktop/Mobile | Auto `AFTER_DELAY` in every `Phase=flip` variant | `CHANGE_TO` same day's `Phase=rest` variant | Same locale/viewport, selected `Day=N` | Delayed `0.05s`; `SMART_ANIMATE` `0.7s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true` |

- EN Desktop `Day=1, Phase=rest` (`198:28442`) records six `ON_CLICK` interactions from inactive day cards to flip variants: Sun 29 `198:28448` → `198:28593`; Mon 30 `198:28452` → `198:28895`; Tue 1 `198:28456` → `198:29197`; Wed 2 `198:28460` → `198:29499`; Thu 3 `198:28464` → `198:29801`; Fri 4 `198:28468` → `198:30103`. All use the `0.2s` curve above and `resetScrollPosition: true`. **VERIFIED**.
- EN Desktop `Day=1, Phase=flip` (`198:28291`) records one `AFTER_DELAY` interaction (`198:30557`, `0.05s`) → `198:28442` with `0.7s` curve above and `resetScrollPosition: true`. **VERIFIED**.
- AR Desktop `Day=1, Phase=rest` (`199:25044`), EN Mobile `Day=1, Phase=rest` (`199:29582`), and AR Mobile `Day=1, Phase=rest` (`199:33462`) follow the same pattern: six inactive day-button `ON_CLICK` records → corresponding `Day=N, Phase=flip` variants, plus the flip-state `AFTER_DELAY` → same-day `rest` record. **VERIFIED**.
- The EN Mobile `Day=1, Phase=rest` interaction list also includes the two gender segment `SET_VARIABLE` records (see `research/timetable-hero.md`); these are hero controls, not day switching. **VERIFIED**.
- The active day card has no interaction record; clicking it is a no-op / it is not focusable as a button. **VERIFIED**.
- There is no `ON_HOVER`, focus, pressed, or keyboard-specific interaction record on the day cards. **VERIFIED** (absence).
- The flip variant replacement affects the whole Scoreboard block: clicking an inactive day changes the active day card and triggers the transient board flip/dim behaviour before settling to the same day's rest variant. **DERIVED**.

## 6. Assets — VERIFIED

- No exported image, SVG, or icon assets are used in the Days strip. Card backgrounds, borders, and `Flap seam` lines are CSS-styled layers; day text is live text. **VERIFIED** (absence).
- No asset exports are required beyond the shared design-system typography/token infrastructure.

## 7. Theme behaviour — VERIFIED for captured token values / UNVERIFIED for interaction parity

- Both Day and Night final UI frames contain the same strip structure and geometry; only token values change. **VERIFIED**.
- Night tokens captured on the strip: `accent/default #c8ff2e`, `accent/on #060a12`, `bg/surface #0c1322`, `border/default #1c2740`, `text/primary #eef3ff`, `text/muted #8b97ae`; seam literals `#00000026` / `#00000059`. **VERIFIED**.
- Day tokens captured on the strip: `accent/default #c8ff2e`, `accent/on #060a12`, `bg/surface #ffffff`, `border/default #d3dbe5`, `text/primary #0a1220`, `text/muted #556175`; seam literals stay the same. Per the approved Design System, Day `bg/page` is `#eef2f6` (Night `#060a12`). Generated Day-frame code keeps Night fallback literals in places; implementation must consume theme variables. **VERIFIED** (captures) / **DERIVED** (mapping).
- Day frames are static captures; whether day-click transitions and flip timing behave identically in Day mode is **UNVERIFIED**.
- There is no theme-specific strip variant; it is token-only. **VERIFIED**.

## 8. Responsive and RTL behaviour — VERIFIED

### 8.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Strip placement | Separate sibling immediately below Hero inside the Scoreboard block | Embedded at the bottom of the Hero frame |
| Strip padding/gap | `padding: 0 64px 32px`, gap `10` | Inside hero side padding `24`; gap `5` |
| Card size / radius | `165.14×87` EN / `165.14×88` AR; radius `14` | `44.57×56`; radius `10` |
| Card padding / gap | `16px 10px`, gap `6` | `10px 4px`, gap `3` |
| Day label | JetBrains Mono `12/1.4` EN; Readex Pro `12/1.5` AR | JetBrains Mono `9/1.4` EN; JetBrains Mono `9/1.4` AR (defect) |
| Date | Unbounded `30/1.0` | Unbounded `18/1.0` |
| Flap seam | Present on all cards | **Absent** on all cards |

### 8.2 RTL (AR) behaviour

- AR desktop strip uses `justify-content: flex-end`, anchoring the active `سبت 28` card at the rightmost edge; physical left→right order is `جمعة 4` … `سبت 28`, so RTL reading begins at the right with Saturday and ends at the left with Friday. **VERIFIED**.
- AR mobile strip uses `justify-content: flex-end`; active `سبت 28` is at the rightmost `x=297.43`, with `جمعة 4` at the leftmost `x=0`. **VERIFIED**.
- Card text is centered (`align-items: center`) in both locales; AR day label nodes use `dir="auto"` and `text-right` on desktop. Dates remain Latin digits centered under the labels. **VERIFIED**.
- The day-name font defect on AR mobile (§2.2) must not be reproduced in implementation; use Readex Pro for Arabic day labels (owner to confirm mobile size/line-height). The desktop AR strip is the correct Arabic typography reference (`Readex Pro Medium 12/1.5`). **DERIVED / OWNER DECISION**.
- Source defects to avoid: AR mobile label font; identical board/timeline content across days; missing mobile seam is a verified mobile design difference (confirm intentional).

## 9. Open items and owner decisions

1. **All seven day variants share identical timeline and board content.** Every `Day=1..7` variant shows the same four sessions (`06:00`, `05:30`, `07:00`, `08:00`), same active row, and same timeline/NOW state; only the highlighted day card changes. **OWNER DECISION:** confirm whether selecting a day should swap/filter timeline and board sessions. If so, Figma is missing Day 2–7 content and it must be supplied; do not invent sessions. **VERIFIED (content gap) / OWNER DECISION**.
2. **AR mobile day-label font defect.** AR mobile day names (e.g. `199:33485` `جمعة`, `199:33503` `سبت`) are assigned `JetBrains Mono Medium 9/1.4`, tracking `8%`, uppercase instead of Readex Pro. **OWNER DECISION:** confirm Readex Pro for Arabic mobile day labels (recommended, matching AR desktop) and the intended mobile label size/line-height.
3. **Mobile Flap seam omitted.** Desktop cards include an overlaid 1px `Flap seam` (`#00000026` active / `#00000059` inactive); mobile cards have no seam layer. **OWNER DECISION:** confirm the omission is intentional on mobile (recommended to keep mobile cards clean at 44–56px height) or add a seam.
4. **Initial page-load flip vs reduced motion.** The prototype starts on `Day=1, Phase=flip` and auto-runs a `0.05s` delay + `0.7s` Smart Animate to `rest`. This is a section-entry animation that must respect reduced-motion preferences and should not replay unexpectedly on unrelated interactions. **OWNER DECISION:** confirm the flip entry should run on initial Timetable load (not on every scroll/re-render) and how reduced motion should render the rest state. **DERIVED / OWNER DECISION**.
5. **No hover/focus/keyboard states.** Inactive day cards are `<button>` elements but no hover/focus/pressed visuals or keyboard interaction details are recorded; active day is a non-interactive `div`. **OWNER DECISION** at implementation (shared focus-visible styling; consider whether active day remains a non-focusable element).
6. **Week switching not wired to days.** The hero Week Prev/Next controls have no prototype interactions; whether changing week updates the seven dates or resets the active day is **UNVERIFIED / OWNER DECISION** (see `research/timetable-hero.md` §8.4).
7. **Day-theme parity.** Day frames are static captures; day-switch/flip behavior in Day mode is **UNVERIFIED**.
8. **Reduced-motion / transition fidelity.** Flip duration `0.2s` in, `0.05s` hold, `0.7s` out are verified prototype timings; implementation should not substitute different timings without owner approval (see `research/CONCEPT-2-PROTOTYPE-MAP.md` motion rules). **VERIFIED / OWNER DECISION** for reduced-motion fallback.
9. **Source layer duplication / conditional branches.** Design context for a single `rest` variant includes both rest and flip conditional JSX fragments; only the resolved `rest` branch renders. Do not duplicate day cards from conditional branches. **VERIFIED (source anomaly)**.
10. **Tablet breakpoint behavior.** No tablet Figma design; the desktop one-row strip vs mobile embedded strip is an adaptation decision (§10). **UNVERIFIED**.

## 10. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Timetable Days strip. Any tablet layout is an engineering adaptation that must preserve the verified Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; desktop strip content width is `1216` (`padding: 64`) with cards `165×87`; mobile content width is `342` (`padding: 24`) with cards `44.57×56`.
- **Landscape tablet (`≥ ~900–1024px`):** keep the desktop one-row 7-card strip with the same structure, reduced inline padding (`32–40px`), gap `8–10`, and fluid card height (`~76–88px`). Scale label/date typography between mobile and desktop endpoints (e.g. label `10–12px`, date `24–30px`). Keep the desktop flap seam at landscape if cards remain tall enough to read it. These are engineering suggestions, not Figma-verified.
- **Portrait tablet (`768–899px`):** keep all seven cards in one row (do not wrap into two rows unless required by very narrow content) with `min-width: 0`, equal `flex: 1`, gaps `5–8`, and card height `~64–72px`. If the strip is visually compact like mobile, omit the seam or keep it only when card height is desktop-like; this is an engineering choice, not Figma-verified.
- **Placement:** on tablet, prefer the desktop sibling placement below the hero (rather than embedding inside the hero) when the hero is a separate section in the implementation; if the tablet hero stacks vertically as one component, ensure the total height includes the strip and the following Departure board sits directly below. (Engineering suggestion.)
- **RTL:** mirror the one-row order so `سبت 28` is at the rightmost edge and reading flows right → left; keep the active card on the right on initial load; use Readex Pro for Arabic labels at tablet sizes (do not carry the AR mobile JetBrains Mono defect).
- **Touch targets:** ensure each day card is at least `44px` tall (mobile already `56px`) and wide enough to tap without crowding; keep `gap` and border radius tokens consistent with the chosen tablet density.
- **Motion:** preserve the day-click → flip → rest sequence with the verified timings; respect reduced motion. Do not invent new day content; use the same static content until owner decisions in §9 resolve.
- These choices are engineering judgement only and must not be described as Figma-verified.
