# Concept 2 Service Detail — Hero — Verified Research Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, layout, copy, typography, tokens, assets, theme behavior, states, prototype interactions, and RTL behavior for the **Hero** section of the **Service Detail** page in EN/AR Desktop and Mobile. It does not authorize UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop/Mobile Final UI pages `153:4`/`153:5`; Prototype page `153:7`. All inspected nodes belong to Concept 2 Service Detail (`C2 · 04 Desktop — Final UI`, `C2 · 05 Mobile — Final UI`, `C2 · 07 Prototype ▶`).
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no Tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile; never describe it as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and image-fill hashes are source captures; runtime implementation must consume centralized CSS custom properties/tokens, existing local fonts, and durable local assets.

### Source frames and section instances

| Locale / viewport | Final UI Night host | Hero Night node | Hero Day node (host) | Prototype host | Hero Prototype node | Section size |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `326:14380` `1440×3799` at `(19800,200)` page `200:20451` | `326:14381` at host `(96,0)` | `326:14784` (host `326:14783`, page `200:20452`) | `331:65832` `1440×3799` | `331:65833` at `(96,0)` | `1344×760` |
| AR Desktop | `326:15186` `1440×3768` at `(19800,200)` page `200:20453` | `326:15187` at host `(0,0)` | `326:15590` (host `326:15589`, page `200:20454`) | `331:67951` `1440×3768` | `331:67952` at `(0,0)` | `1344×760` |
| EN Mobile | `328:17888` `390×4381` at `(6400,200)` page `200:23171` | `328:17889` at host `(0,0)` | `328:18163` (host `328:18162`, page `200:23172`) | `331:66994` `390×4381` | `331:66995` at `(0,0)` | `390×640` |
| AR Mobile | `328:18436` `390×4282` at `(6400,200)` page `200:23173` | `328:18437` at host `(0,0)` | `328:18711` (host `328:18710`, page `200:23174`) | `331:69115` `390×4282` | `331:69116` at `(0,0)` | `390×640` |

**VERIFIED / DERIVED:**
- The Hero section is the first section in every Service Detail frame; it sits above the Overview section. The shared CTA, Footer, desktop Zone Rail / HUD overlay, and mobile top bar / scoreboard / nav spacer are outside this section and researched separately.
- Final UI and Prototype sections are structurally and textually identical in all four locale/viewport combinations (zero node differences found, `diffCount: 0`).
- Prototype frames exist only in Night mode. Final UI provides Night and Day frames that are structurally identical (see §6). Day frames use host mode `VariableCollectionId:155:2 → 155:1` (Day); Night hosts use `155:0` (Night). Media/image container layers are pinned to Night (`155:0`) because the image content is unchanged by theme.

## 1. Structure and layout — VERIFIED

### 1.1 Desktop (`1344×760`, `bg/page`, overflow clip)

| Element | Node | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `326:14381` / `326:15187` | `1344×760`, fill `bg/page` (`#060a12@VariableID:155:3`), squared corners, transparent section over page bg | same |
| Ambient scene image | `326:14382` / `326:15188` | `(0,0)` `1344×760`, `FILL` image, scalingFactor `0.5`, hash `0904bf9e6186e68b1727ac84f3549641171ea5fd` | same hash, same geometry |
| Scrim 1 | `326:14383` / `326:15189` | Full `(0,0) 1344×760`; linear gradient `#060a12f2@0 > #060a1291@0.5 > #060a1200@1`; gradientTransform `[[-1,0,1],[0,1,0]]` → renders `to left` (dark at inline-end/right edge) | same stops/transform; **not mirrored for RTL** |
| Scrim 2 | `326:14384` / `326:15190` | `(0,460) 1344×300`; linear gradient `#060a12e5@0 > #060a128a@0.5 > #060a1200@1`; gradientTransform `[[0,-1,1],[1,0,0]]` → renders `to top` | same |
| HUD ticks | `326:14385` / `326:15191` | `(28,28) 1288×704`; stroke `#c8ff2e@VariableID:155:13` weight `1.5`, center alignment; two vector paths forming corner brackets | same geometry and stroke; vector paths verified identical to Services hero `184:4191` |
| Copy column | `326:14386` / `326:15192` | `(640,190) 640×252`; vertical auto layout, `gap: 26`, `align-items: flex-start`; occupies inline-end half | `(640,190) 640×257`; vertical gap `26`, `align-items: flex-end`; copy right-aligned |

- Desktop hero is a single full-bleed media band with no radius; both scrims and the HUD sit above the image, and the Copy column is the only text layer. **VERIFIED**.
- The Copy column occupies the inline-end half of the desktop hero (`x=640…1280` in EN; right-anchored in AR), leaving the image readable on the opposite half. **VERIFIED**.

### 1.2 Mobile (`390×640`)

| Element | Node | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Root | `328:17889` / `328:18437` | `390×640`, fill `bg/page`, overflow clip, squared corners | same |
| Ambient scene image | `328:17890` / `328:18438` | `(-560,0)` `1138×640` over-wide scene crop | `(-188,0)` `1138×640` — mirrored box so the same crop content reads on the correct side |
| Scrim | `328:17891` / `328:18439` | Full `390×640`; linear gradient `#060a12f7@0 > #060a1294@0.5 > #060a1200@1`; gradientTransform `[[0,-1,1],[1,0,0]]` → `to top` | same vertical scrim |
| HUD ticks | `328:17892` / `328:18440` | `(14,14) 362×612`; stroke `#c8ff2e@VariableID:155:13` weight `1.5`; vector paths verified identical to Services hero mobile `184:12059` | same |
| Copy column | `328:17893` / `328:18441` | `(24,213) 342×259`; vertical gap `16`, `align-items: flex-start` | `(24,213) 342×261`; vertical gap `16`, `align-items: flex-end` |

- Mobile drops the two desktop scrims in favor of one vertical bottom-up scrim, and replaces the `28px` HUD inset with `14px`. The HUD ticks are retained on mobile. **VERIFIED**.
- Mobile copy is bottom-weighted: the block starts at `y=213` and the CTAs end at `y=600`, leaving `40px` to the bottom edge. **VERIFIED**.
- Mobile CTAs stack vertically and both buttons are full width (`342`), the main layout difference from desktop. **VERIFIED**.

## 2. Copy and typography — VERIFIED

### 2.1 Copy

| Element | EN | AR |
| --- | --- | --- |
| Chip label | `LEADER ACADEMY — 2023` | `ليدر أكاديمي — 2023` |
| Title | `BALL MASTERY` | `إتقان الكرة` |
| Body | `Build confident control and technique.` | `ابنِ تحكمًا واثقًا وتقنية ثابتة.` |
| Primary CTA | `Book a class` | `احجز حصتك` |
| Secondary CTA | `View timetable` | `عرض الجدول` |

- The chip label is uppercase Latin in EN and mixed Arabic/Latin in AR (`2023` stays Latin digits). **VERIFIED**.
- **Instance names are stale:** primary instances are named `Button / Meet the trainers` and secondary `Button / View Services` (main components `159:15` / `159:21` EN, `159:37` / `159:43` AR), but the visible labels are `Book a class` / `View timetable` and their Arabic equivalents. Visible labels are the source of truth. **VERIFIED** (defect).

### 2.2 Chip (all viewports)

- Container: radius `8`, padding `7×12`, gap `8`; fill `glass/fill` (`#0c1322@VariableID:155:17`); stroke `1px` `#ffffff@VariableID:155:18` (glass/stroke). Dot: `6×6` ellipse, `accent/default` (`#c8ff2e@VariableID:155:13`).
- EN Desktop `326:14387` `211×33`: dot x`13` y`13.5` (physical left); text `326:14389` x`27` `LEADER ACADEMY — 2023`, JetBrains Mono Medium `12/1.4`, tracking `8%`, `UPPER`, `text/primary` `155:7`, left.
- AR Desktop `150×34`: text x`13` `ليدر أكاديمي — 2023`, Readex Pro Medium `12/1.5`, `text/primary`, right-aligned; dot x`131` y`14` (physical right).
- Mobile chips match desktop geometry/styling per locale (EN `211×33`, AR `150×34`). **VERIFIED.**

### 2.3 Typography by locale / viewport

| Element | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Chip label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, `UPPER`, `text/primary`, left | Readex Pro Medium `12 / 1.5`, `text/primary`, right | same as EN Desktop | same as AR Desktop |
| Title | Unbounded SemiBold `52 / 1.1`, tracking `-1.5%`, `text/primary`, left, `640×57` | Readex Pro SemiBold `42 / 1.42`, `text/primary`, right, `640×60` | Unbounded SemiBold `30 / 1.12`, tracking `-1%`, `text/primary`, left, `342×34` | **Unbounded SemiBold `30 / 1.12`, tracking `-1%`, `text/primary`, right, `342×34` — font defect (Arabic assigned Latin display font)** |
| Body | Space Grotesk Regular `19 / 1.6`, `text/muted` `155:8`, left, `640×30` | Readex Pro Regular `17 / 1.8`, `text/muted`, right, `640×31` | Space Grotesk Regular `16 / 1.6`, `text/muted`, left, `342×26` | Readex Pro Regular `15 / 1.8`, `text/muted`, right, `342×27` |
| Primary CTA label | Space Grotesk Bold `15 / 1.0`, `accent/on` `155:15` | Readex Pro SemiBold `15 / 1.2`, `accent/on`, arrow physically left | Space Grotesk Bold `15 / 1.0`, `accent/on`, centered | Readex Pro SemiBold `15 / 1.2`, `accent/on`, arrow physically left |
| Secondary CTA label | Space Grotesk Bold `15 / 1.0`, `text/primary` | Readex Pro SemiBold `15 / 1.2`, `text/primary`, arrow physically left | Space Grotesk Bold `15 / 1.0`, `text/primary` | Readex Pro SemiBold `15 / 1.2`, `text/primary`, arrow physically left |

- **Title size deviation from DS typography tokens:** EN Mobile title `30px` vs DS EN Mobile Display token `34 / 1.12`; `30` is a verified source override. EN Desktop `52 / 1.1` matches DS EN H1; AR Desktop `42 / 1.42` matches DS AR H1. **OWNER DECISION** whether to preserve the captured mobile size or use the DS token (§8.4).
- **AR Mobile title font defect:** `328:18445` assigns `Unbounded SemiBold` to Arabic `إتقان الكرة`, while AR Desktop uses `Readex Pro SemiBold` and AR mobile body uses Readex Pro. Unbounded has no Arabic coverage. **OWNER DECISION** (recommended: Readex Pro SemiBold at the same `30px` size/weight/tracking). Same defect pattern as Services hero AR mobile title.

## 3. CTA buttons — VERIFIED

| Locale / viewport | Row geometry | Primary | Secondary |
| --- | --- | --- | --- |
| EN Desktop | `326:14392` `(0,198) 374×54`, H gap `14`, `align-items` start | `326:14393` `170×54`, instance main `159:15` (`Type=Primary, State=Default`), name `Button / Meet the trainers` (stale); visible `Book a class`, Space Grotesk Bold `15/1.0` `accent/on`; arrow `I326:14393;159:17` (`15×14`) after label | `326:14394` `190×54`, instance main `159:21` (`Type=Secondary, State=Default`), name `Button / View Services` (stale); visible `View timetable`, `text/primary`; arrow `I326:14394;159:23`; stroke `1.5px` `border/strong` `155:12` |
| AR Desktop | `326:15198` `(287,203) 353×54`, H gap `14`, `align-items: flex-end` | Physical right: `326:15200` `170×54`, main `159:37`, visible `عرض الجدول` `accent/on`, arrow `I326:15200;159:39` physically left | Physical left: `326:15199` `169×54`, main `159:43`, visible `احجز حصتك` `text/primary`, arrow `I326:15199;159:45` physically left |
| EN Mobile | `328:17899` `(0,141) 342×118`, V gap `10` | `328:17900` `342×54` full width, `Book a class` centered (label x`112`, arrow x`215`) | `328:17901` `342×54` full width, `View timetable` (label x`103.5`, arrow x`223.5`) |
| AR Mobile | `328:18447` `(0,143) 342×118`, V gap `10` | `328:18448` `342×54` full width, `احجز حصتك` (arrow x`114`, label x`141`) | `328:18449` `342×54` full width, `عرض الجدول` (arrow x`112`, label x`139`) |

- Both buttons: radius `999`, horizontal padding `26`, content gap `12`. Primary fill `accent/default`; secondary transparent with `1.5px` `border/strong` stroke. **VERIFIED**.
- AR Desktop row order is secondary then primary (physical left→right); primary sits on the inline-end (right) side in AR. **VERIFIED** — differs from Services hero where primary stays inline-start; do not copy Services hero ordering here.
- Button arrows are shared `15×14` vectors; stroke `1.8px` on secondary where captured. Reuse existing local arrow assets where applicable (see §7). **VERIFIED.**

## 4. States, motion, and prototype interactions — VERIFIED

### 4.1 State inventory

- No Hidden/Shown or section-level entrance-reveal state exists for the Hero section in Final UI or Prototype; content is present from first paint. **VERIFIED** (absence).
- No hover state is recorded for the primary lime button at section level; the shared button component's hover variant applies at runtime. **VERIFIED** (absence).
- No reactions exist on chip, title, body, image, or HUD ticks. **VERIFIED** (absence).

### 4.2 Recorded prototype reactions

All Hero reactions use `SMART_ANIMATE`, custom cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true`; hover `0.25s`, click `0.6s`.

| Locale / viewport | Control (node) | Trigger | Action |
| --- | --- | --- | --- |
| EN Desktop | Primary `331:65845` | `ON_HOVER` | `CHANGE_TO` `159:18` (primary hover), `0.25s` |
| EN Desktop | Primary `331:65845` | `ON_CLICK` | `NAVIGATE` → `184:5746` (Sign in), `0.6s` |
| EN Desktop | Secondary `331:65846` | `ON_HOVER` | `CHANGE_TO` `159:24` (secondary hover), `0.25s` |
| EN Desktop | Secondary `331:65846` | `ON_CLICK` | `NAVIGATE` → `184:4680` (Timetable), `0.6s` |
| AR Desktop | Primary `331:67965` | `ON_HOVER` | `CHANGE_TO` `159:40` (primary hover), `0.25s` |
| AR Desktop | Primary `331:67965` | `ON_CLICK` | `NAVIGATE` → `184:7478` (AR Timetable), `0.6s` |
| AR Desktop | Secondary `331:67964` | `ON_HOVER` | `CHANGE_TO` `159:46` (secondary hover), `0.25s` |
| AR Desktop | Secondary `331:67964` | `ON_CLICK` | `NAVIGATE` → `184:8544` (AR Sign in), `0.6s` |
| EN Mobile | Primary `331:67006` | `ON_HOVER` | `CHANGE_TO` `159:18`, `0.25s` |
| EN Mobile | Primary `331:67006` | `ON_CLICK` | `NAVIGATE` → `184:13254` (EN Mobile Sign in), `0.6s` |
| EN Mobile | Secondary `331:67007` | `ON_HOVER` | `CHANGE_TO` `159:24`, `0.25s` |
| EN Mobile | Secondary `331:67007` | `ON_CLICK` | `NAVIGATE` → `184:12434` (EN Mobile Timetable), `0.6s` |
| AR Mobile | Primary `331:69127` | `ON_HOVER` | `CHANGE_TO` `159:40`, `0.25s` |
| AR Mobile | Primary `331:69127` | `ON_CLICK` | `NAVIGATE` → `184:15466` (AR Mobile Sign in), `0.6s` |
| AR Mobile | Secondary `331:69128` | `ON_HOVER` | `CHANGE_TO` `159:46`, `0.25s` |
| AR Mobile | Secondary `331:69128` | `ON_CLICK` | `NAVIGATE` → `184:14646` (AR Mobile Timetable), `0.6s` |

- Hero CTAs navigate to Sign in / Timetable screens rather than a trainers/timetable flow; record as a prototype destination observation requiring owner confirmation (§8). **OWNER DECISION.**
- The hero's only motion is the ambient phase loop (scene component) — see §6 theme behavior. **VERIFIED.**

## 5. Ambient scene component — VERIFIED source reference

- The hero image is the reusable component `C2 / Ambient / 0904bf9e` (`Image / scene-training`), hash `0904bf9e6186e68b1727ac84f3549641171ea5fd`, with two phases that animate back and forth in the prototype (Phase A ↔ Phase B, `AFTER_DELAY 0.05s`, `SMART_ANIMATE`, `3.4s`).
- Desktop nodes render the full `1344×760` box; mobile renders an over-wide `1138×640` box (`x=-560` EN / `x=-188` AR) so the same crop content appears on the correct side per locale. **VERIFIED.**
- On mobile the same choreography runs inside the over-wide box, proportionally identical. **DERIVED.**
- Day frames use a static image placeholder rather than the animated ambient component instance used in Night prototype frames; whether the loop runs in Day at runtime is **UNVERIFIED / OWNER DECISION** (§8).

## 6. Assets — VERIFIED source references

Temporary identifiers below are Figma image-fill hashes / node references, not runtime URLs. Export original bytes and record durable local paths during implementation; do not redraw or substitute artwork.

| Asset | Figma source node(s) | Reference | Notes |
| --- | --- | --- | --- |
| Hero scene photo (all phases/viewports) | `326:14382`, `326:15188`, `328:17890`, `328:18438`; Day equivalents share same fill | `0904bf9e6186e68b1727ac84f3549641171ea5fd` | `FILL`, scalingFactor `0.5`. Desktop `1344×760`; mobile `1138×640` over-wide box. Component `C2 / Ambient / 0904bf9e`. |
| HUD ticks overlay | `326:14385`, `326:15191` (desktop); `328:17892`, `328:18440` (mobile) | Native vectors; paths identical to Services hero `184:4191` / `184:12059` | Reuse candidate: `services-ticks-desktop.svg` / `services-ticks-mobile.svg`; durable export TBD |
| Chip dot | `326:14388` / `326:15194` (desktop); mobile equivalents | Native `6×6` ellipse `accent/default` | Reuse candidate: `services-dot.svg`; durable export TBD |
| CTA arrows (primary/secondary) | `I326:14393;159:17`, `I326:14394;159:23` (EN); `I326:15200;159:39`, `I326:15199;159:45` (AR) | `15×14` vectors | Reuse candidate: Services hero arrow assets (`dd0e776832f1cee4.svg` primary EN, `e15318fc1b5c5c45.svg` secondary EN, AR equivalents); durable export TBD |

- No asset mapping exists yet in `docs/design-system-assets.md` for Service Detail hero; add entries at implementation. **UNVERIFIED** until exported.
- The HUD ticks, dot, and arrows are original Concept 2 vectors — do not redraw them. **VERIFIED** (source).

## 7. Tokens, colors, and effects — VERIFIED

- All solid fills and strokes in the Hero section are bound to Concept 2 variables except the scene image fill. **VERIFIED.**
- Consumed tokens and resolved values:

| Token | Night | Day | Used by |
| --- | --- | --- | --- |
| `bg/page` (`155:3`) | `#060A12` | `#EEF2F6` | Root section background |
| `glass/fill` (`155:17`) | `#0C13229E` | `#FFFFFFB8` | Chip fill |
| `glass/stroke` (`155:18`) | `#FFFFFF1A` | `#0A12201A` | Chip stroke |
| `accent/default` (`155:13`) | `#C8FF2E` | `#C8FF2E` | HUD ticks, chip dot |
| `text/primary` (`155:7`) | `#EEF3FF` | `#0A1220` | Chip label, title, primary CTA label |
| `text/muted` (`155:8`) | `#8B97AE` | `#556175` | Body copy |
| `border/strong` (`155:12`) | `#2C3A58` | `#B3BFCE` | Secondary CTA stroke |

- The scene image fill is not token-bound; it is shared unchanged across Night and Day. **VERIFIED.**
- Gradient stops are captured as raw hex with alpha (scrims); directions derived from `gradientTransform` (scrim 1 `to left`, scrims 2/mobile `to top`). **DERIVED.**

## 8. Theme behavior — VERIFIED structure / UNVERIFIED live parity

- Night and Day Hero sections are structurally and textually identical (`diffCount: 0`), with explicit host variable modes: Night `VariableCollectionId:155:2 → 155:0`; Day → `155:1`. No child pins another mode except Media/image container layers pinned to `155:0` (image content unchanged). **VERIFIED.**
- All token-bound colors (scrims, chip glass, tick stroke, copy) resolve through the theme. The only non-tokenized visual is the scene image fill, shared across themes. **VERIFIED.**
- Day frames use a static image placeholder; Night prototype frames use the animated ambient component. Live theme transitions and whether the phase loop runs in Day are **UNVERIFIED**. **OWNER DECISION:** recommended — run the same loop in Day since the hero is visually identical in both themes.
- The mobile description defect does not apply to Hero (body uses `text/muted` on both locales/viewports). **VERIFIED.**

## 9. Responsive and RTL behavior — VERIFIED

### 9.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Section height | `760` | `640` |
| Image | `1344×760` phase component | `1138×640` over-wide box at `x=-560` (EN) / `x=-188` (AR) |
| Scrims | horizontal `to left` full + bottom `460px` `to top` | single vertical `to top` full scrim |
| HUD inset | `28px` → `1288×704` ticks | `14px` → `362×612` ticks |
| Copy x / top | `640` / `190` (EN); right-anchored `640` wide (AR) | `24` / `213` (both), width `342` |
| Copy gap | `26` | `16` |
| Title | `52px` EN / `42px` AR | `30px` both (EN override vs DS `34`) |
| Body | `19/1.6` EN / `17/1.8` AR | `16/1.6` EN / `15/1.8` AR |
| CTAs | inline row, gap `14`, natural widths | stacked column, gap `10`, full width `342` |

- Mobile retains the chip on both locales; nothing is dropped from the desktop composition except the horizontal scrim pair and the inline CTA row. **VERIFIED**.

### 9.2 RTL (AR) behavior

- **Copy alignment (VERIFIED):** AR copy column uses `align-items: flex-end` and all text nodes are right-aligned; at implementation use `text-align: start` under `dir="rtl"` so Arabic content begins at the physical right / inline-start edge. Dot sits at the physical right of the Arabic chip text. CTA arrows sit physically before the Arabic labels.
- **Row order (VERIFIED):** AR Desktop CTA row is secondary then primary (physical left→right); primary sits on the inline-end (right) side in AR. This differs from Services hero — do not assume identical ordering.
- **Scrim direction (VERIFIED):** scrim gradient direction is **not** mirrored for AR; scrim 1 stays `to left` with the dark edge on the right, matching the copy side.
- **Scene image (VERIFIED):** mobile AR image box is anchored via `x=-188` so the same crop reads correctly; no separate mirrored asset.
- **Typography (defect):** AR Mobile title uses `Unbounded SemiBold` (no Arabic coverage) instead of Readex Pro — see §8 open item #1.
- No Arabic left-alignment defect was observed in Hero copy containers; all AR copy is anchored to the physical right edge. **VERIFIED.**

## 10. Open items and owner decisions

1. **AR Mobile title font defect (blocking).** `328:18445` assigns `Unbounded SemiBold 30/1.12` to Arabic `إتقان الكرة`, while AR Desktop uses `Readex Pro SemiBold 42/1.42` and AR mobile body uses Readex Pro. Unbounded has no Arabic coverage. **OWNER DECISION:** confirm intended Arabic mobile headline style (recommended: Readex Pro SemiBold at `30px`, tracking `-1%`, matching AR typographic scale). Do not ship Unbounded on Arabic.
2. **EN Mobile title size override.** Verified `30px` vs DS EN Mobile Display token `34/1.12`. **OWNER DECISION:** preserve captured `30px` or use the DS token; do not silently substitute.
3. **Stale button instance names.** Instances named `Button / Meet the trainers` / `Button / View Services` but visible labels are `Book a class` / `View timetable` (and Arabic equivalents). Visible labels are source of truth; instance names are a source defect, no implementation impact if labels drive content.
4. **Hero CTA destinations.** Prototype routes primary → Sign in and secondary → Timetable on all four hosts. **OWNER DECISION:** confirm these are the intended runtime destinations (or whether they should point to a trainers page / service timetable).
5. **Reduced motion.** Figma defines no reduced-motion variant for the ambient phase loop. **OWNER DECISION:** confirm loop freeze / cross-fade behavior under `prefers-reduced-motion`.
6. **Asset exports.** Scene photo, HUD ticks, chip dot, and CTA arrows still need durable local exports and `docs/design-system-assets.md` entries. **UNVERIFIED** until exported.
7. **Day ambient motion.** Day frames use a static placeholder; Night uses the animated component. **OWNER DECISION:** run same loop in Day (recommended) or keep static.

## 11. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Service Detail Hero. Any tablet layout is an engineering adaptation preserving the verified Desktop and Mobile endpoints.

- **Recommended range:** treat `768–1199px` as tablet; Desktop reference is `1344` content width with `64px` inline padding and a split media/copy composition; Mobile reference is `390` wide with `24px` padding and a single column.
- **Layout:** at landscape/wide tablet, keep the desktop split (image one side, right-aligned Arabic copy on the other), scaling the copy column fluidly (roughly `46–52%` of section width) and the headline to an intermediate size between `52` and `30` (for example `38–44px`) rather than shrinking the desktop scale. At portrait tablet, prefer the stacked Mobile composition with full-width copy and an intermediate headline size.
- **Scrims/HUD:** retain both desktop scrims at wide tablet; collapse to the single mobile scrim at portrait tablet. Keep HUD ticks; scale HUD inset between `28px` and `14px`.
- **CTAs:** inline row at landscape/tablet with `gap: 14`; stacked full-width at portrait tablet. Preserve AR row order (secondary then primary) and arrow-before-label ordering at every breakpoint.
- **RTL:** Arabic copy `text-align: start` at the physical right edge of its container; chip dot at physical right of Arabic text; verify every breakpoint for physical alignment. Use logical CSS properties.
- **Typography:** scale between verified endpoints (EN title `52 → 30` Unbounded SemiBold; AR title `42 → 30` Readex Pro SemiBold; body `19/17 → 16/15` EN/AR). The AR Mobile Unbounded title defect must be corrected before use at any breakpoint.
- These are engineering suggestions, not Figma-verified. Do not invent new content or branding.
