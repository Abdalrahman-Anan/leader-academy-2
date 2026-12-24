# Concept 2 Service Detail — Overview — Verified Research Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, layout, copy, typography, tokens, assets, theme behavior, states, prototype interactions, and RTL behavior for the **Overview** section of the **Service Detail** page in EN/AR Desktop and Mobile. It does not authorize UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop/Mobile Final UI pages `153:4`/`153:5`; Prototype page `153:7`. All inspected nodes belong to Concept 2 Service Detail (`C2 · 04 Desktop — Final UI`, `C2 · 05 Mobile — Final UI`, `C2 · 07 Prototype ▶`).
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no Tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile; never describe it as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and image-fill hashes are source captures; runtime implementation must consume centralized CSS custom properties/tokens, existing local fonts, and durable local assets.

### Source frames and section instances

| Locale / viewport | Final UI Night host | Overview Night node | Overview Day node (host) | Prototype host | Overview Prototype node | Section size |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `326:14380` `1440×3799` at `(19800,200)` page `200:20451` | `326:14722` at host `(96,760)` | `326:15125` (host `326:14783`, page `200:20452`) | `331:65832` `1440×3799` | `331:65847` at `(96,760)` | `1344×804` |
| AR Desktop | `326:15186` `1440×3768` at `(19800,200)` page `200:20453` | `326:15534` at host `(0,760)` | `326:15937` (host `326:15589`, page `200:20454`) | `331:67951` `1440×3768` | `331:67966` at `(0,760)` | `1344×781` |
| EN Mobile | `328:17888` `390×4381` at `(6400,200)` page `200:23171` | `328:18111` at host `(0,640)` | `328:18385` (host `328:18162`, page `200:23172`) | `331:66994` `390×4381` | `331:67008` at `(0,640)` | `390×943` |
| AR Mobile | `328:18436` `390×4282` at `(6400,200)` page `200:23173` | `328:18661` at host `(0,640)` | `328:18935` (host `328:18710`, page `200:23174`) | `331:69115` `390×4282` | `331:69129` at `(0,640)` | `390×915` |

**VERIFIED / DERIVED:**
- The Overview section immediately follows the Hero section (`y=760` Desktop; `y=640` Mobile) and precedes Pathways. The CTA, Footer, and shared page chrome sit below it and are researched separately.
- Final UI and Prototype sections are structurally and textually identical in all four locale/viewport combinations (zero node differences found).
- Prototype frames exist only in Night mode. Final UI provides Night and Day frames that are structurally identical (see §6). Day frames use host mode `155:1`; Night `155:0`.
- AR Desktop mirrors the EN two-column composition: Info on the physical left, Image on the physical right. **VERIFIED.**

## 1. Structure and layout — VERIFIED

### 1.1 Desktop

**EN Desktop root `326:14722`:** horizontal auto layout, `gap: 56`, `padding: 96px 64px 32px 64px`, main-axis start, cross-axis start; width `1344`, height `804`, transparent over `bg/page`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Image | `326:14723` | `(64,96)` `540×600`; radius `24`; `FILL` image hash `91b63ceddd5305aa54174784947248cfc6aec50e`, scalingFactor `0.5`. No overlays or badges. |
| Info | `326:14724` | `(660,96)` `620×676`; vertical, `gap: 24`, `align-items: flex-start`. |

**AR Desktop root `326:15534`:** horizontal auto layout, `gap: 56`, `padding: 96px 64px 32px 64px`, `1344×781`, transparent. Mirrored composition: Info on the physical left at `(64,96)`, Image on the physical right at `(740,96)`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Info | `326:15536` | `(64,96)` `620×653`; vertical, `gap: 24`, `align-items: flex-end` (physical right edge of the Info column). |
| Image | `326:15535` | `(740,96)` `540×600`; radius `24`; same image hash as EN. |

### 1.1.1 EN Desktop Info content (`326:14724`, top → bottom)

| Element | Node | Geometry / layout / style |
| --- | --- | --- |
| Tags row | `326:14725` | `(0,0)` `620×33`; horizontal, `gap: 6`, `align-items` start. |
| Chip 1 — All Levels | `326:14726` | `107×33`; radius `8`; padding `7×12`; fill `accent/glow` (`#c8ff2e@VariableID:155:16`); stroke `1px` `accent/default` `155:13`; text `ALL LEVELS` JetBrains Mono Medium `12/1.4`, tracking `8%`, `UPPER`, `text/accent` `155:10`. |
| Chip 2 — Ages | `326:14728` | `115×33`; radius `8`; padding `7×12`; transparent fill; stroke `1px` `border/strong` `155:12`; text `Ages: 10–12` JetBrains Mono Medium `12/1.4`, tracking `8%`, `UPPER`, `text/primary` `155:7`. |
| Tagline | `326:14730` | `(0,57)` `620×116`; `Build confident control and technique`; Space Grotesk Regular `36/1.6`, `text/primary`, left, 2 lines. |
| Description | `326:14731` | `(0,197)` `620×52`; `Develop close control, passing, and first touch through progressive football coaching tailored to your experience.`; Space Grotesk Regular `17/1.55`, `text/muted` `155:8`, left, 2 lines. |
| Label | `326:14732` | `(0,273)` `154×17`; `WHAT YOU WILL LEARN`; JetBrains Mono Medium `12/1.4`, tracking `8%`, `UPPER`, `text/primary`, left. |
| Bullet 1 | `326:14733` | `(0,314)` `620×26`; `●  First touch and close control`; Space Grotesk Regular `17/1.55`, `text/muted`, left. |
| Bullet 2 | `326:14734` | `(0,364)` `620×26`; `●  Passing accuracy with both feet`; same style. |
| Bullet 3 | `326:14735` | `(0,414)` `620×26`; `●  Dribbling in tight spaces`; same style. |
| Bullet 4 | `326:14736` | `(0,464)` `620×26`; `●  Confidence on the ball under pressure`; same style. |
| Details row | `326:14737` | `(0,514)` `620×84`; horizontal, `gap: 12`. Four tiles `146×84` at x`0/158/316/474`; vertical gap `6`, padding `16`, radius `16`, fill `bg/surface` `#0c1322@VariableID:155:4`, stroke `1px` `accent/default` `155:13`. Label JetBrains Mono Medium `11/1.4`, tracking `8%`, `UPPER`, `text/primary`; value Space Grotesk Regular `19/1.55`, `text/muted`. Tiles: `SESSION` / `60 min` (`326:14738`); `WEEKLY` / `3 sessions` (`326:14741`); `AGES` / `10–12` (`326:14744`); `LEVEL` / `All levels` (`326:14747`). |
| Primary button | `326:14780` | `(0,622)` `170×54`; instance main `159:15` (`Type=Primary, State=Default`), instance name `Button / Get Started` (stale); radius `999`, padding `26`, gap `12`, fill `accent/default`; visible label `Book a class` Space Grotesk Bold `15/1.0` `accent/on`; arrow `I326:14780;159:17` after label. |

### 1.1.2 AR Desktop Info content (`326:15536`, align end, text right-aligned)

| Element | Node | Geometry / layout / style |
| --- | --- | --- |
| Tags row | `326:15537` | `(0,0)` `620×34`; horizontal, `gap: 6`, `align-items: flex-end` (right-aligned row). |
| Chip — Ages (physical left) | `326:15538` | `99×34`; transparent fill; stroke `1px` `border/strong` `155:12`; text `الأعمار: 10–12` Readex Pro Medium `12/1.5`, `text/primary`, right. |
| Chip — All Levels (physical right) | `326:15540` | `116×34`; fill `accent/glow` `155:16`; stroke `1px` `accent/default` `155:13`; text `جميع المستويات` Readex Pro Medium `12/1.5`, `text/accent`, right. |
| Tagline | `326:15542` | `(0,58)` `620×58`; `ابنِ تحكمًا واثقًا وتقنية ثابتة`; Readex Pro Regular `32/1.8`, `text/primary`, right. |
| Description | `326:15543` | `(0,140)` `620×30`; `طوّر التحكم القريب والتمرير واللمسة الأولى عبر تدريب متدرّج يناسب خبرتك.`; Readex Pro Regular `17/1.75`, `text/muted`, right. |
| Label | `326:15544` | `(556,194)` `64×18`; `ماذا ستتعلم`; Readex Pro Medium `12/1.5`, `text/primary`, right. |
| Bullet 1 | `326:15545` | `(0,236)` `620×30`; `اللمسة الأولى والتحكم القريب  ●`; Readex Pro Regular `17/1.75`, `text/muted`, right. |
| Bullet 2 | `326:15546` | `(0,290)` `620×30`; `دقة التمرير بالقدمين  ●`; same style. |
| Bullet 3 | `326:15547` | `(0,344)` `620×30`; `المراوغة في المساحات الضيقة  ●`; same style. |
| Bullet 4 | `326:15548` | `(0,398)` `620×30`; `الثقة بالكرة تحت الضغط  ●`; same style. |
| Details row | `326:15549` | `(0,452)` `620×123`; horizontal, `gap: 12`. Four tiles `146` wide at x`0/158/316/474`; padding `16`, radius `16`, gap `6`, fill `bg/surface`, stroke `1px` `accent/default`; labels `text/primary`, values `text/muted`. Physical order mirrors EN (level, ages, weekly, duration): `326:15550` `146×123` (`المستوى` / `جميع المستويات`, value wraps 3 lines → tile height `123` vs others `90`); `326:15553` `146×90` (`الأعمار` / `10–12`); `326:15556` `146×90` (`أسبوعيًا` / `3 حصص`); `326:15559` `146×90` (`مدة الحصة` / `60 دقيقة`). Row height `123` driven by the level tile. |
| Primary button | `326:15586` | `(454,599)` `166×54`; instance main `159:37`, instance name `Button / Get Started` (stale); arrow `I326:15586;159:39` physically left at x`26`; label `احجز حصتك` Readex Pro SemiBold `15/1.2` `accent/on` at x`53`. |

- **RTL bullet placement defect:** AR bullet strings place `●` at the end of the source (`...  ●`), which renders physically left in an RTL line (inline-end). Arabic bullets should begin at the inline-start / physical right edge. Record as a source defect / owner decision (§8.2).
- **AR tagline size/font:** Readex Pro Regular `32/1.8` (EN uses Space Grotesk Regular `36/1.6`). **VERIFIED** difference; record, do not normalize.
- **AR `المستوى` tile height:** value wraps 3 lines making tile height `123` vs others `90` and row height `123`. **VERIFIED**; owner decision on equalizing tile heights (§8.3).

### 1.2 Mobile

**EN Mobile root `328:18111`:** vertical auto layout, `gap: 16`, `padding: 48px 24px 24px 24px`, `align-items: flex-start`; width `390`, height `943`, transparent over `bg/page`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Image | `328:18112` | `(24,48)` `342×360`; radius `20`; same image hash `91b63ced…`, scalingFactor `0.5`. |
| Tagline | `328:18113` | `(24,424)` `342×74`; `Build confident control and technique`; Space Grotesk Regular `24/1.55`, `text/primary`, left, 2 lines. |
| Description | `328:18114` | `(24,514)` `342×69`; `Develop close control, passing, and first touch through progressive training suited to your level.`; Space Grotesk Regular `15/1.55`, **`text/primary`**, left. |
| Bullets 1–4 | `328:18115`–`328:18118` | y`599/638/677/716`, each `342×23`; same EN bullet strings; Space Grotesk Regular `15/1.55`, **`text/primary`**, left. |
| Details grid | `328:18119` | `(24,755)` `342×164`; horizontal, `gap: 10`, wraps into 2×2 grid (x`0/176`, y`0/87`); tiles `166×77`, vertical gap `4`, padding `14`, radius `14`, fill `bg/surface`, stroke `1px` `accent/default`; label Space Grotesk Regular `11/1.55` `text/primary` (not JetBrains Mono uppercase); value Space Grotesk Regular `17/1.55` **`text/primary`** (desktop value `text/muted`). Tiles: SESSION / 60 min; WEEKLY / 3 sessions; AGES / 10–12; LEVEL / All levels. |

- **Verified absences on EN Mobile Overview:** no tags/chips, no `WHAT YOU WILL LEARN` label, no Get Started button. **VERIFIED** (absence).
- Mobile description wording differs from desktop (`...suited to your level.` vs `...coaching tailored to your experience.`) and fill is `text/primary` vs desktop `text/muted`. Record as verified difference / owner decision (§8.1).

**AR Mobile root `328:18661`:** vertical auto layout, `gap: 16`, `padding: 48px 24px 24px 24px`, `align-items: flex-end` (content anchored to physical right); width `390`, height `915`, transparent.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Image | `328:18662` | `(24,48)` `342×360`; radius `20`; same hash. |
| Tagline | `328:18663` | `(24,424)` `342×39`; `ابنِ تحكمًا واثقًا وتقنية ثابتة`; Readex Pro Regular `22/1.75`, `text/primary`, right. |
| Description | `328:18664` | `(24,479)` `342×52`; `طوّر التحكم القريب والتمرير واللمسة الأولى عبر تدريب متدرّج يناسب مستواك.`; Readex Pro Regular `15/1.75`, `text/primary`, right (wording differs from desktop `...يناسب خبرتك.`; fill primary vs desktop muted). |
| Bullets 1–4 | `328:18665`–`328:18668` | y`547/589/631/673`, each `342×26`; same AR bullet strings with `  ●` at end of source; Readex Pro Regular `15/1.75`, `text/primary`, right. |
| Details grid | `328:18669` | `(24,715)` `342×176`; horizontal, `gap: 10`, 2×2 grid (x`0/176`, y`0/93`); tiles `166×83`, vertical gap `4`, padding `14`, radius `14`, fill `bg/surface`, stroke `1px` `accent/default`, `align-items: flex-end`; label Readex Pro Regular `11/1.75` `text/primary`; value Readex Pro Regular `17/1.75` `text/primary`. Physical row1: `مدة الحصة` / `60 دقيقة` then `أسبوعيًا` / `3 حصص`; row2: `الأعمار` / `10–12` then `المستوى` / `جميع المستويات` (logical order duration, weekly, ages, level). |

- **Verified absences on AR Mobile Overview:** no tags/chips, no `WHAT YOU WILL LEARN` label, no CTA button. **VERIFIED** (absence).

## 2. Copy and typography — VERIFIED

### 2.1 Copy (EN → AR)

| Element | EN | AR |
| --- | --- | --- |
| Chip 1 | `ALL LEVELS` | `جميع المستويات` |
| Chip 2 | `Ages: 10–12` | `الأعمار: 10–12` |
| Tagline | `Build confident control and technique` | `ابنِ تحكمًا واثقًا وتقنية ثابتة` |
| Description (Desktop) | `Develop close control, passing, and first touch through progressive football coaching tailored to your experience.` | `طوّر التحكم القريب والتمرير واللمسة الأولى عبر تدريب متدرّج يناسب خبرتك.` |
| Description (Mobile) | `Develop close control, passing, and first touch through progressive training suited to your level.` | `طوّر التحكم القريب والتمرير واللمسة الأولى عبر تدريب متدرّج يناسب مستواك.` |
| Label | `WHAT YOU WILL LEARN` | `ماذا ستتعلم` |
| Bullet 1 | `●  First touch and close control` | `اللمسة الأولى والتحكم القريب  ●` |
| Bullet 2 | `●  Passing accuracy with both feet` | `دقة التمرير بالقدمين  ●` |
| Bullet 3 | `●  Dribbling in tight spaces` | `المراوغة في المساحات الضيقة  ●` |
| Bullet 4 | `●  Confidence on the ball under pressure` | `الثقة بالكرة تحت الضغط  ●` |
| Details: SESSION / 60 min | — | المستوى / جميع المستويات |
| Details: WEEKLY / 3 sessions | — | الأعمار / 10–12 |
| Details: AGES / 10–12 | — | أسبوعيًا / 3 حصص |
| Details: LEVEL / All levels | — | مدة الحصة / 60 دقيقة |
| Primary CTA | `Book a class` | `احجز حصتك` |

- Details labels/values on Desktop use JetBrains Mono uppercase EN / Readex Pro AR; Mobile uses Space Grotesk / Readex Pro Regular `11` non-uppercase. **VERIFIED.**
- Mobile AR details physical grid order differs from Desktop mirror (duration, weekly, ages, level logical order). **DERIVED.**

### 2.2 Typography by locale / viewport

| Element | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Chip labels | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, `UPPER`, `text/accent` / `text/primary` | Readex Pro Medium `12 / 1.5`, `text/accent` / `text/primary`, right | absent | absent |
| Tagline | Space Grotesk Regular `36 / 1.6`, `text/primary`, left, 2 lines | Readex Pro Regular `32 / 1.8`, `text/primary`, right | Space Grotesk Regular `24 / 1.55`, `text/primary`, left | Readex Pro Regular `22 / 1.75`, `text/primary`, right |
| Description | Space Grotesk Regular `17 / 1.55`, `text/muted`, left | Readex Pro Regular `17 / 1.75`, `text/muted`, right | Space Grotesk Regular `15 / 1.55`, **`text/primary`**, left | Readex Pro Regular `15 / 1.75`, **`text/primary`**, right |
| Label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, `UPPER`, `text/primary` | Readex Pro Medium `12 / 1.5`, `text/primary`, right | Space Grotesk Regular `11 / 1.55`, `text/primary` | Readex Pro Regular `11 / 1.75`, `text/primary`, right |
| Bullets | Space Grotesk Regular `17 / 1.55`, `text/muted`, left | Readex Pro Regular `17 / 1.75`, `text/muted`, right | Space Grotesk Regular `15 / 1.55`, **`text/primary`**, left | Readex Pro Regular `15 / 1.75`, **`text/primary`**, right |
| Details label | JetBrains Mono Medium `11 / 1.4`, tracking `8%`, `UPPER`, `text/primary` | Readex Pro Medium `11 / 1.5`, `text/primary`, right | Space Grotesk Regular `11 / 1.55`, `text/primary` | Readex Pro Regular `11 / 1.75`, `text/primary`, right |
| Details value | Space Grotesk Regular `19 / 1.55`, `text/muted` | Readex Pro Regular `19 / 1.75`, `text/muted`, right | Space Grotesk Regular `17 / 1.55`, **`text/primary`** | Readex Pro Regular `17 / 1.75`, `text/primary`, right |
| Primary CTA | Space Grotesk Bold `15 / 1.0`, `accent/on` | Readex Pro SemiBold `15 / 1.2`, `accent/on` | absent | absent |

- Mobile fill differences: description/bullets/values use `text/primary` on Mobile vs `text/muted` on Desktop; labels use `text/primary` on both. **VERIFIED** differences; owner decision whether intentional (§8.1).

## 3. Tokens, colors, and effects — VERIFIED

- All solid fills and strokes in the Overview section are bound to Concept 2 variables except the image fill. **VERIFIED.**
- Consumed tokens and resolved values:

| Token | Night | Day | Used by |
| --- | --- | --- | --- |
| `bg/page` (`155:3`) | `#060A12` | `#EEF2F6` | Host background (section transparent) |
| `bg/surface` (`155:4`) | `#0C1322` | `#FFFFFF` | Details tile fill |
| `accent/glow` (`155:16`) | `#C8FF2E38` | `#C8FF2E73` | Active tag chip fill |
| `accent/default` (`155:13`) | `#C8FF2E` | `#C8FF2E` | Chip stroke, details tile stroke |
| `accent/on` (`155:15`) | `#060A12` | `#060A12` | Primary CTA label |
| `text/accent` (`155:10`) | `#C8FF2E` | `#3E7A00` | All Levels chip label |
| `text/primary` (`155:7`) | `#EEF3FF` | `#0A1220` | Tagline, labels, inactive chip label, CTA label |
| `text/muted` (`155:8`) | `#8B97AE` | `#556175` | Desktop description/bullets/details values |
| `border/strong` (`155:12`) | `#2C3A58` | `#B3BFCE` | Ages tag chip stroke |

- No raw unbound colors except the image fill. **VERIFIED.**

## 4. States, motion, and prototype interactions — VERIFIED

### 4.1 State inventory

- No Hidden/Shown or section-level entrance-reveal state exists for Overview in Final UI or Prototype. **VERIFIED** (absence).
- Details tiles and bullets are plain frames; no hover/press states recorded. **VERIFIED** (absence).
- Only the primary CTA button has recorded hover/click interactions. **VERIFIED.**

### 4.2 Recorded prototype reactions

All reactions use `SMART_ANIMATE`, custom cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true`; hover `0.25s`, click `0.6s`.

| Locale / viewport | Control (node) | Trigger | Action |
| --- | --- | --- | --- |
| EN Desktop | `Button / Get Started` `331:65875` | `ON_HOVER` | `CHANGE_TO` `159:18` (primary hover), `0.25s` |
| EN Desktop | `Button / Get Started` `331:65875` | `ON_CLICK` | `NAVIGATE` → `184:5746` (Sign in), `0.6s` |
| AR Desktop | `Button / Get Started` `331:67993` | `ON_HOVER` | `CHANGE_TO` `159:40` (primary hover), `0.25s` |
| AR Desktop | `Button / Get Started` `331:67993` | `ON_CLICK` | `NAVIGATE` → `184:8544` (AR Sign in), `0.6s` |

- No Overview reactions on Mobile; no reactions on tagline, description, bullets, details, or image in any host. **VERIFIED** (absence).
- CTA navigates to Sign in rather than a service-flow screen; **OWNER DECISION** whether intended (§8.4).

## 5. Assets — VERIFIED source references

| Asset | Figma source node(s) | Reference | Notes |
| --- | --- | --- | --- |
| Overview photo | `326:14723` (EN Desktop), `326:15535` (AR Desktop), `328:18112` (EN Mobile), `328:18662` (AR Mobile); Day equivalents share same fill | `91b63ceddd5305aa54174784947248cfc6aec50e` | `FILL`, scalingFactor `0.5`. Desktop `540×600` radius `24`; Mobile `342×360` radius `20`. Same hash across all four locales/viewports. |
| No other assets | — | — | No icons, chips are CSS-styled frames, no exported graphics. |

- The Overview image hash is **not** listed in `docs/design-system-assets.md`. Export original bytes and record a durable local path at implementation; do not assume it is the same file as any Services/Pathways photo even though `91b63ced…` also appears as a Services Pathways card photo source — different usage/crop, verify provenance. **UNVERIFIED** until exported.

## 6. Theme behavior — VERIFIED structure / UNVERIFIED live parity

- Night and Day Overview sections are structurally and textually identical (`diffCount: 0`), with explicit host variable modes: Night `155:0`; Day `155:1`. No child pins another mode. **VERIFIED.**
- All token-bound colors resolve through the theme; the section itself is transparent over `bg/page`. The only non-tokenized visual is the image fill, shared Night/Day. **VERIFIED.**
- Live theme transitions are **UNVERIFIED**; Day frames are static captures. Edge cases (`glass` tokens not used here, `accent/glow` tag chip, `text/muted` vs `text/primary` mobile differences) should be verified against the approved Day palette at implementation.

## 7. Responsive and RTL behavior — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Composition | Two columns: Image `540×600` + Info `620` wide, `gap: 56`, padding `96/64/32/64` | Stacked column, `gap: 16`, padding `48/24/24/24`; height `943` EN / `915` AR |
| Image | `540×600`, radius `24` | `342×360`, radius `20`; same image fill/crop mode |
| Tagline | EN `36/1.6` 2 lines; AR `32/1.8` | EN `24/1.55`; AR `22/1.75` |
| Description | Desktop body style, `text/muted` | Wording differs; `text/primary` on both locales |
| Bullets | `text/muted` | `text/primary` (verified difference) |
| Details | Row of 4 tiles, `146×84`/`90`, JetBrains Mono/Readex Pro labels uppercase, values `text/muted` | 2×2 grid, tiles `166×77`/`83`, Space Grotesk/Readex Pro Regular `11` non-uppercase labels, values `text/primary` |
| Tags / label / CTA | Present (tags, `WHAT YOU WILL LEARN`, Get Started button) | Absent (verified absence) |

### 7.2 RTL (AR) behavior

- **Desktop mirroring (VERIFIED):** AR Desktop places Info on the physical left at `x=64` and Image on the physical right at `x=740`; all copy inside Info is right-aligned within the `620`-wide column with `align-items: flex-end`. Labels, tagline, description, bullets, details, and button anchor to the column's physical right edge. No Arabic left-alignment defect observed. **VERIFIED.**
- **Mobile alignment (VERIFIED):** AR Mobile uses `align-items: flex-end`; tagline, description, bullets, and details grid anchor to the physical right content edge (`24px` from frame right). Text nodes are `textAlignHorizontal: RIGHT`; containers have full available width. At implementation use `text-align: start` under `dir="rtl"`. **VERIFIED.**
- **Bullet glyph placement (defect):** AR bullet strings end with `  ●`, rendering the bullet physically left (inline-end) in RTL. Should appear at inline-start / physical right. **OWNER DECISION** (§8.2).
- **Details value wrap:** AR desktop `المستوى` value wraps 3 lines → tile `123` high vs `90` for others, row height `123`. **VERIFIED**; owner decision on equalizing heights (§8.3).
- **Physical details grid order:** AR Mobile row1 = duration, weekly; row2 = ages, level (logical order duration → weekly → ages → level), differing from the Desktop physical mirror. **DERIVED.**
- **Mixed direction:** ages/durations use Western digits (`10–12`, `60 دقيقة`); keep digits isolated as LTR where they appear inside Arabic runs.

## 8. Open items and owner decisions

1. **Mobile vs Desktop copy/typography inconsistency.** Mobile description wording differs from Desktop (`...suited to your level.` / `...يناسب مستواك.` vs `...coaching tailored to your experience.` / `...يناسب خبرتك.`), and Mobile uses `text/primary` for description/bullets/details-values where Desktop uses `text/muted`. Mobile labels are Space Grotesk / Readex Pro Regular `11` non-uppercase vs Desktop JetBrains Mono `12` UPPER / Readex Pro Medium `12`. **OWNER DECISION:** confirm whether these Mobile differences are intentional or should be aligned with Desktop styles.
2. **AR bullet glyph placement.** Bullets end with `  ●` in source, rendering physically left in RTL lines. **OWNER DECISION:** move bullet to inline-start / physical right of Arabic lines (recommended) or keep as designed; do not silently reorder source strings.
3. **AR `المستوى` details tile height.** Value wraps 3 lines → tile `123` vs others `90`, row height `123`. **OWNER DECISION:** equalize tile heights to the tallest (recommended for stable layout) or keep content-height as designed.
4. **Overview CTA destination.** Prototype routes `Get Started` → Sign in (`184:5746` EN / `184:8544` AR). **OWNER DECISION:** confirm intended runtime destination.
5. **Mobile omissions.** No tags, no `WHAT YOU WILL LEARN` label, no Get Started button on Mobile (verified absence). **OWNER DECISION:** confirm Mobile intentionally omits these, or whether they should be added.
6. **Asset export.** Overview photo hash `91b63ced…` not in `docs/design-system-assets.md`; durable local export and provenance entry TBD. **UNVERIFIED** until exported.
7. **Day theme parity.** Structurally verified; live Day transitions and mobile `text/primary` contrast on light bg are **UNVERIFIED** at runtime.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Service Detail Overview. Any tablet layout is an engineering adaptation preserving the verified Desktop and Mobile endpoints.

- **Recommended range:** treat `768–1199px` as tablet; Desktop reference is `1344` content width with `64px` inline padding and a two-column split; Mobile reference is `390` wide with `24px` padding and a single column.
- **Layout:** at landscape/wide tablet, keep the two-column image + info composition, scaling image width fluidly and keeping the `56px` gap (or proportional reduction). At portrait tablet, prefer the stacked Mobile composition with a larger image (preserving the `342:360` crop ratio or slightly squarer) and full-width text so details remain readable. Do not stretch Mobile typography or shrink Desktop controls below usable touch size (`54px` button height is the source target).
- **Typography:** scale between verified endpoints (EN tagline `36 → 24` Space Grotesk; AR tagline `32 → 22` Readex Pro; body `17/15`; details labels `12/11`). Mobile `text/primary` vs Desktop `text/muted` differences remain subject to owner decision (§8.1).
- **RTL:** mirror the desktop column order (Image right, Info left with right-aligned Arabic within its column), keep Arabic text `text-align: start` at the physical right edge of its container, bullet at inline-start/right per owner decision, details labels/values right-aligned, use logical properties; verify every breakpoint for physical alignment.
- **Assets and motion:** use the approved local image export once provenance is confirmed; reuse existing local button arrow assets; add standard scroll-reveal only if the owner approves applying the project scroll-reveal rule to this section (no Figma reveal state exists here). Honor reduced-motion and keyboard focus.
- **No invented controls or content:** do not add tags, labels, buttons, or copy variants not present in the verified references.
- These are engineering suggestions, not Figma-verified.
