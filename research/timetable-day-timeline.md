# Concept 2 Timetable — Day Timeline (`Day timeline`) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, tokens, states, and prototype behavior for the Timetable **Day timeline** section in EN/AR Desktop. **There is no Day timeline section on Mobile** in any Timetable reference frame. This document does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI page `153:4`, Mobile Final UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames and section instances

| Locale / viewport | Prototype Timetable screen | Day timeline node | Size / placement |
| --- | --- | --- | --- |
| EN Desktop | `184:4680` (`1440×2447`) | `198:28472` inside `Scoreboard block` `198:30406` / `Day=1, Phase=rest` `198:28442` | `1344×144`; inside the Scoreboard block between Days strip and Departure board (page `y=489`) |
| AR Desktop | `184:7478` (`1440×2460`) | `199:25074` inside `Scoreboard block` `199:27008` / `Day=1, Phase=rest` `199:25044` | `1344×144`; inside the Scoreboard block between Days strip and Departure board |
| EN Mobile | `184:12434` (`390×3016`) | **None** | — |
| AR Mobile | `184:14646` (`390×2963`) | **None** | — |

- **Desktop component states (VERIFIED):** rest branch `198:28472` (EN) / `199:25074` (AR); flip branch `198:28321` (EN, inside `198:28291`) / `199:24923` (AR, inside `199:24893`). Timeline geometry and content are identical in every `Day=1..7` variant and both `Phase=flip` / `Phase=rest` states. **VERIFIED**.
- **Final UI frames (VERIFIED):** Desktop EN Night `174:491`, EN Day `183:4615` (timeline `183:4666` at `y=489`, `1344×144`), AR Night `176:1995`, AR Day `183:6104` (timeline inside); Mobile Night/Day frames (`181:445`, `183:7952`, `182:3682`, `183:9585`) contain **no** timeline node. **VERIFIED**.
- **Section order on Desktop:** Hero → Days strip → **Day timeline** → Departure board → Final whistle CTA → Footer. **Section order on Mobile:** Hero (with embedded Days strip) → Departure board → Final whistle CTA → Footer. The Day timeline is omitted entirely on Mobile; do not add one there from this research. **VERIFIED**.
- The timeline is a static display: no component variants beyond the enclosing Scoreboard day/phase states, no interactions, and no entry animation of its own. **VERIFIED** (absence).

## 1. Structure and layout — VERIFIED

### 1.1 Desktop wrapper and axis (`1344×144`)

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Section wrapper | `198:28472` / `199:25074` | column, `align-items: flex-start`, `padding: 8px 64px 32px`, width `1344` | column, `align-items: flex-end`, `padding: 8px 64px 32px`, width `1344` |
| Axis panel | `198:28473` / `199:25075` | `(64,8)` `1216×104`; `bg bg/surface`; `1px border/default`; radius `16`; `overflow: hidden`/clip; `position: relative` | same `1216×104`, `bg/surface`, `border/default`, radius `16`, `position: relative`; right-anchored within the padded wrapper |
| Height check | — | `8 + 104 + 32 = 144` | `8 + 104 + 32 = 144` |

- The Axis inner coordinate system is `1216×104`; all hours, ticks, session blocks, NOW line, and chip are absolutely positioned inside it. Because the Axis has a `1px` border, metadata positions are sometimes `1px` larger than the generated CSS left/right offsets; both resolve to the same physical placement. **VERIFIED / DERIVED**.
- No background image, gradient, shadow, or decorative HUD is present. **VERIFIED** (absence).

### 1.2 Time scale and tick grid (EN, inside Axis)

The axis maps the day from **6 AM to 10 PM** with labels every 2 hours and ticks every 2 hours at the labeled hour. Each hour is `73px` wide (two hours = `146px`). **DERIVED** from tick positions.

| Hour label | EN copy | CSS `left` (top `77`) | Tick CSS `left` (top `65`) | Tick size |
| --- | --- | --- | --- | --- |
| 6 AM | `6 AM` | `7` | `23` | `1×10` |
| 8 AM | `8 AM` | `153` | `169` | `1×10` |
| 10 AM | `10 AM` | `295` | `315` | `1×10` |
| 12 PM | `12 PM` | `441` | `461` | `1×10` |
| 2 PM | `2 PM` | `591` | `607` | `1×10` |
| 4 PM | `4 PM` | `737` | `753` | `1×10` |
| 6 PM | `6 PM` | `883` | `899` | `1×10` |
| 8 PM | `8 PM` | `1029` | `1045` | `1×10` |
| 10 PM | `10 PM` | `1171` | `1191` | `1×10` |

- Metadata positions for labels are `8, 154, 296, 442, 592, 738, 884, 1030, 1172` and for ticks `24, 170, 316, 462, 608, 754, 900, 1046, 1192`; these are the same elements one pixel inboard due to border-box reporting. **VERIFIED**.
- Hour labels sit along the lower half of the axis (`top: 77px`), ticks sit immediately above them (`top: 65px`, height `10`), and session blocks float above the ticks at `top: 43px`, height `18`. **VERIFIED**.
- Ticks and labels are plain absolutely positioned nodes; there are no vertical gridlines. **VERIFIED** (absence).

### 1.3 AR mirrored geometry (inside Axis)

AR mirrors the same grid from the right edge using `right` offsets instead of `left`, with Arabic hour labels (`ص` = AM, `م` = PM) and right-aligned text:

| Hour label | AR copy | CSS `right` (top `77`) | Tick CSS `right` (top `65`) |
| --- | --- | --- | --- |
| 6 AM | `6 ص` | `11` | `23` |
| 8 AM | `8 ص` | `157` | `169` |
| 10 AM | `10 ص` | `300` | `315` |
| 12 PM | `12 م` | `457` | `461` |
| 2 PM | `2 م` | `606` | `607` |
| 4 PM | `4 م` | `751` | `753` |
| 6 PM | `6 م` | `898` | `899` |
| 8 PM | `8 م` | `1043` | `1045` |
| 10 PM | `10 م` | `1187` | `1191` |

- AR label metadata x positions (from left) are `1176, 1030, 880, 734, 592, 446, 300, 154, 4` for the labels above; tick x positions mirror the EN tick grid (`1192, 1046, 900, 754, 608, 462, 316, 170, 24`). **VERIFIED**.
- The Arabic hour labels are `text-right` with `dir="auto"`, so each label's right edge aligns to the mirrored grid position. The physical positions are mirrored: the earliest hour (`6 ص`) is at the physical right and the latest (`10 م`) at the physical left, matching RTL reading order. **VERIFIED**.
- AR chips and blocks are anchored from the right so the whole timeline is a true RTL mirror, not merely translated text. **VERIFIED**.

## 2. Session blocks and NOW marker — VERIFIED

### 2.1 Session blocks

All four blocks share: `width: 73px` (one hour), `height: 18px`, `top: 43px`, `rounded: 6px`. They correspond to the four board sessions (06:00, 05:30 PM, 07:00 PM, 08:00 PM) and represent one-hour classes.

| Block | Node (EN / AR) | EN CSS `left` / AR CSS `right` | Fill | Timing (DERIVED) | State |
| --- | --- | --- | --- | --- | --- |
| Session 1 | `198:28492` / `199:25094` | `23` | `border/strong` | 6:00–7:00 AM | Completed / inactive styling |
| Session 2 (current) | `198:28493` / `199:25095` | `862.5` | `accent/default` | 5:30–6:30 PM | Active/current session |
| Session 3 | `198:28494` / `199:25096` | `972` | `border/strong` | 7:00–8:00 PM | Future / inactive styling |
| Session 4 | `198:28495` / `199:25097` | `1045` | `border/strong` | 8:00–9:00 PM | Future / inactive styling |

- Check: 6 AM tick `x=23`; 5:30 PM = `23 + (17.5 - 6) × 73 = 862.5`; 7 PM = `23 + 13 × 73 = 972`; 8 PM = `23 + 14 × 73 = 1045`. **DERIVED**.
- The active block uses `accent/default` fill with no border; the other three use `border/strong` fill with no border. Blocks are plain `div` nodes, not interactive. **VERIFIED**.
- Blocks are unlabelled (no session title text inside the axis). Their meaning is inferred from the shared times with the Departure board rows; the mapping is static. **VERIFIED (nodes) / DERIVED (mapping)**.

### 2.2 NOW line and chip

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| NOW line | `198:28496` / `199:25098` | `2×104`; `bg status/live`; CSS `left: 882.5px; top: -1px` (spans full axis height) | `2×104`; `bg status/live`; CSS `right: 882.5px; top: -1px` |
| Chip | `198:28497` / `199:25099` | `50×33`; `bg status/live`; `1px status/live` border; `rounded 8`; `padding: 7px 12px`; CSS `left: 888.5px; top: 9px` | `45×34`; same fill/border/radius/padding; `justify-content: flex-end`; CSS `right: 888.5px; top: 9px` |
| Chip label | `198:28498` / `199:25100` | `NOW` — JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/primary` | `الآن` — Readex Pro Medium `12 / 1.5`, `text/primary`, right-aligned |

- The NOW line sits inside the active session block at `x=882.5`, `20px` after the block start (`862.5`). At `73px/hour`, that is approximately `20/73` hour ≈ `16.4 minutes` after 5:30 PM, so the line represents roughly **5:46 PM** on the axis. **DERIVED**.
- The chip sits immediately to the right of the line in EN (`888.5` after line at `882.5`); in AR it sits to the left of the line (`right: 888.5` vs line `right: 882.5`), with the Arabic label right-aligned inside. **VERIFIED / DERIVED** (mirror).
- The line spans the full axis height (`104px`, `top: -1`), crossing both above and below the active block; the chip overlays the upper area (`top: 9`). **VERIFIED**.
- Both line and chip use `status/live`; captured generated-code fallback is `#ff4d4d`. Per the approved Design System, Night `status/live = #ff4d4d` and Day `status/live = #e0353b`. **VERIFIED (capture) / DERIVED (token)**.
- The line and chip are static: no drag, hover, hover-tooltip, or interaction record. **VERIFIED** (absence).

## 3. Content and copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Axis hour labels | `6 AM`, `8 AM`, `10 AM`, `12 PM`, `2 PM`, `4 PM`, `6 PM`, `8 PM`, `10 PM` | `6 ص`, `8 ص`, `10 ص`, `12 م`, `2 م`, `4 م`, `6 م`, `8 م`, `10 م` |
| NOW chip | `NOW` | `الآن` |
| Session block labels | none (blocks only) | none (blocks only) |

- No session titles, durations, or other text appear inside the timeline axis. **VERIFIED** (absence).
- The EN hour labels are uppercase due to `text-transform: uppercase`; AR labels are not transformed (Arabic has no case). **VERIFIED**.

## 4. Typography and styling — VERIFIED

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Hour labels | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` | Readex Pro Medium `12 / 1.5`, `text/muted`, `text-right`, `dir="auto"` |
| NOW chip label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/primary` | Readex Pro Medium `12 / 1.5`, `text/primary`, `text-right` |
| Ticks | `1×10`, `bg border/strong` | same, mirrored |
| Session blocks | `73×18`, `rounded 6`; inactive `bg border/strong`; active `bg accent/default` | same, mirrored |
| NOW line | `2×104`, `bg status/live` | same, mirrored |
| Chip | `bg status/live`, `1px status/live`, `rounded 8`, `px 12 px`, `py 7 px` | same; `justify-content: flex-end` |

- Tokens used: `bg/surface`, `border/default`, `border/strong`, `accent/default`, `status/live`, `text/muted`, `text/primary`. No new tokens are introduced. **VERIFIED**.
- No icons, images, or SVG assets are used in the timeline. **VERIFIED** (absence).

## 5. Variant states and prototype interactions — VERIFIED

| Enclosing state | Timeline appearance | Interaction |
| --- | --- | --- |
| `Day=1..7, Phase=rest` | Full opacity; blocks, NOW line/chip visible as specified | None (static display) |
| `Day=1..7, Phase=flip` | Unchanged and fully visible; timeline is **not** dimmed or hidden during the board flip | None; inherits the Scoreboard block's flip → rest sequencing |
| Day click / initial load | Timeline stays in place while the Days strip and Departure board animate; no timeline-specific timeline motion | Driven by Days strip interactions (`research/timetable-days.md`) |

- There are no interactions on the Axis, hour labels, ticks, session blocks, NOW line, or chip. **VERIFIED** (absence).
- The timeline does not vary by day; all seven day variants contain the same blocks and NOW marker (source content gap). **VERIFIED**.
- No `ON_HOVER`, focus, keyboard, or tooltip behavior is recorded. **VERIFIED** (absence).

## 6. Assets — VERIFIED

- No assets are used in the timeline. All marks are CSS-styled `div`s or live text. **VERIFIED** (absence).
- No asset exports are required beyond shared design-system typography/token infrastructure.

## 7. Theme behaviour — VERIFIED for captured token values / UNVERIFIED for Day-time runtime

- Both Day and Night final UI Desktop frames contain the same timeline structure and geometry; theme differences are token-only. **VERIFIED**.
- Captured Night tokens: `bg/surface #0c1322`, `border/default #1c2740`, `border/strong #2c3a58`, `accent/default #c8ff2e`, `status/live #ff4d4d` (fallback), `text/muted #8b97ae`, `text/primary #eef3ff`. **VERIFIED**.
- Captured Day tokens (Design System): `bg/surface #ffffff`, `border/default #d3dbe5`, `border/strong #b3bfce`, `accent/default #c8ff2e`, `status/live #e0353b`, `text/muted #556175`, `text/primary #0a1220`. Figma's generated Day-frame code keeps `#ff4d4d` (Night literal) as a fallback inside `var(--status/live, …)`; implementation must consume the theme variable so Day uses `#e0353b`. **VERIFIED (capture + Design System) / DERIVED**.
- Day frames are static captures; whether the timeline's NOW marker/active block should remain a live fixture or be computed from real time is **UNVERIFIED / OWNER DECISION** (see §9).
- No theme-specific timeline variant; it is token-only. **VERIFIED**.

## 8. Responsive and RTL behaviour — VERIFIED

### 8.1 Desktop → Mobile difference

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Day timeline | `1344×144` section with `1216×104` axis, 9 hour ticks, 4 session blocks, NOW line/chip | **Not rendered at all**; mobile Hero is followed directly by Departure board |
| Where board sits | After timeline at page `y=633` EN / `y=639` AR (block-local) | At `y=445` EN / `y=412` AR (immediately after hero) |
| Time information on mobile | Timeline + board | Board card times only (no axis/blocks/NOW line) |

- The timeline omission on mobile is consistent across all four mobile final UI frames and both mobile prototype screens. **VERIFIED**.
- No compressed/mobile timeline variant exists in the file. **VERIFIED** (absence).

### 8.2 RTL (AR) behaviour

- AR axis mirrors the entire time grid from the right: hour labels and ticks use `right` offsets, hour 6 AM is at the physical right, 10 PM at the physical left, and labels are right-aligned `text-right` in Readex Pro. **VERIFIED**.
- Session blocks use the same mirrored `right` offsets (`23`, `862.5`, `972`, `1045`), and NOW line (`right: 882.5`) / chip (`right: 888.5`) mirror EN; the chip sits left of the line with `justify-content: flex-end` and right-aligned Arabic `الآن`. **VERIFIED**.
- The Arabic hour markers use `ص` for AM and `م` for PM with Latin digits (`6`, `8`, `10`, `12`, `2`, `4`); they are separate text nodes inside the axis. **VERIFIED**.
- The active session block is `accent/default` and the NOW marker is `status/live` in both locales. **VERIFIED**.
- No Arabic font defect is present in the timeline: all AR labels and the chip use Readex Pro. **VERIFIED**.

## 9. Open items and owner decisions

1. **Mobile Day timeline absence.** All mobile frames omit the Day timeline entirely; the mobile page jumps from the Hero (including Days strip) to the Departure board. **OWNER DECISION:** confirm that mobile should not render the timeline (recommended to match verified mobile design) rather than expecting a compact/mobile variant. Do not invent a mobile timeline without approval. **VERIFIED (absence) / OWNER DECISION**.
2. **NOW line time vs active session start.** The NOW line is positioned at ~5:46 PM (≈16 minutes into the 5:30–6:30 PM block), while the board row displays `05:30 PM` as the active session time. **OWNER DECISION:** confirm whether the timeline marker is a static demo fixture (~5:46 PM), should align exactly to session start/current time, or should be computed at runtime. **DERIVED / OWNER DECISION**.
3. **Static timeline across all day variants.** All `Day=1..7` variants show the same four blocks and NOW marker; changing day does not change the timeline. **OWNER DECISION:** confirm whether each day should have distinct session blocks (missing Figma content) or remain identical until content is supplied. **VERIFIED (content gap) / OWNER DECISION**.
4. **Block-to-board mapping is inferred.** Blocks carry no labels; mapping to the four board rows is derived from matching times (06:00, 05:30, 07:00, 08:00) and 60-minute durations. **DERIVED** — confirm if any other mapping is intended (e.g., whether the NOW line should be tied to row status dynamically).
5. **Chip/line duplication and micro-geometry.** EN chip is `50×33`; AR chip is `45×34`; AR top/label use `right` anchoring. Verify at implementation whether the chip height difference (`33` vs `34`) is intentional or a text-measurement artifact and normalize if needed. **VERIFIED (capture) / OWNER DECISION** (minor).
6. **Interactive or accessible semantics.** The timeline is purely visual and has no text alternative, tooltip, or focus target. **OWNER DECISION** at implementation: confirm whether the timeline should be `aria-hidden` decorative or expose an accessible summary of session times/current time (recommended for accessibility, without inventing visible UI).
7. **Reduced-motion / animation.** The timeline has no animation of its own; it remains visible during the Scoreboard flip. No separate reduced-motion behavior is documented. **UNVERIFIED**.
8. **Day-theme runtime parity.** Day frames are static; verify Day `status/live` (`#e0353b`) and active block contrast at runtime. **UNVERIFIED**.
9. **Timetable timeline on Tablet.** No tablet design exists; choosing whether/how to show the timeline at tablet widths is an engineering adaptation pending owner review (§10). **UNVERIFIED**.

## 10. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Timetable Day timeline. Any tablet treatment is an engineering adaptation that must preserve the verified Desktop endpoint (full 1216-wide axis) and the verified Mobile endpoint (timeline omitted).

- **Recommended range:** `768–1199px`; desktop section content width is `1216` (`padding: 64`) inside `1344`; mobile `390` (`padding: 24`) omits the timeline.
- **Landscape tablet (`≥ ~900–1024px`):** the timeline can reasonably be retained. Render the axis full content width (`100%` of padded container, padding `32–40px`) with the same absolute hour grid scaled proportionally: compute hour x from percentage (`(hour − 6) / 16 × axis inner width`) rather than fixed `73px` steps so all labels, ticks, blocks, and the NOW line stay aligned as the axis narrows. Keep hour labels `11–12px`, ticks `1×10` (or `8` at narrow widths), block height `16–18px`, and the NOW chip readable (`NOW`/`الآن` at `11–12px`). This is engineering judgement, not Figma-verified.
- **Portrait tablet (`768–899px`):** the same percentage-scaled axis can still fit if labels remain legible and don't collide; if the available width makes 2-hour labels collide or the NOW chip overlap neighboring labels, prefer following the verified mobile behavior (omit the timeline) rather than inventing a new compact widget. Owner should approve this breakpoint choice during implementation.
- **RTL:** keep the timeline as a full mirror at tablet sizes — earliest hour at the right, latest at the left, labels right-aligned Readex Pro, blocks/NOW line/chip anchored from the right, chip label `الآن` right-aligned. Percentage positions must mirror accordingly.
- **No new features:** do not make the timeline interactive or add mobile-specific timeline content. Preserve the active block `accent/default`, inactive blocks `border/strong`, and `status/live` NOW marker tokens across themes.
- These choices are engineering judgement only and must not be described as Figma-verified.
