# Concept 2 Design System

## Research status and source

**VERIFIED from the Concept 2 Figma design system.** This is a research specification, not authorization to implement the design system. The source is LeaderAcademy, file key `a8Q68zhOmVIBh9Lx4Nqr0C`, on pages `153:3` (Design System), `153:4` (Desktop Final UI), and `153:5` (Mobile Final UI). The design-system boards inspected are Color `200:15892`, Typography `200:16046`, Space/Radius/Motion `200:16136`, and Components `200:16197`. Findings below are Concept 2 only.

Status labels: **VERIFIED** means directly present in Figma metadata, variable definitions, or design context; **DERIVED** is a direct conversion such as a percentage line height to a CSS multiplier; **UNVERIFIED** means the inspected source did not expose a reliable value; **OWNER DECISION** means a product or implementation choice is still needed.

## Color tokens

The color board explicitly names Night as the default match and Day as light mode. Values are exact Figma variable definitions; alpha values are preserved as 8-digit hex.

| Token | Night | Day | Status |
| --- | --- | --- | --- |
| `bg/page` | `#060A12` | `#EEF2F6` | VERIFIED |
| `bg/surface` | `#0C1322` | `#FFFFFF` | VERIFIED |
| `bg/raised` | `#121B2E` | `#E4EAF1` | VERIFIED |
| `bg/inverse` | `#EEF3FF` | `#0A1220` | VERIFIED |
| `text/primary` | `#EEF3FF` | `#0A1220` | VERIFIED |
| `text/muted` | `#8B97AE` | `#556175` | VERIFIED |
| `text/inverse` | `#060A12` | `#EEF3FF` | VERIFIED |
| `text/accent` | `#C8FF2E` | `#3E7A00` | VERIFIED |
| `border/default` | `#1C2740` | `#D3DBE5` | VERIFIED |
| `border/strong` | `#2C3A58` | `#B3BFCE` | VERIFIED |
| `accent/default` | `#C8FF2E` | `#C8FF2E` | VERIFIED |
| `accent/hover` | `#DAFF6B` | `#B6F01A` | VERIFIED |
| `accent/on` | `#060A12` | `#060A12` | VERIFIED |
| `accent/glow` | `#C8FF2E38` | `#C8FF2E73` | VERIFIED |
| `glass/fill` | `#0C13229E` | `#FFFFFFB8` | VERIFIED |
| `glass/stroke` | `#FFFFFF1A` | `#0A12201A` | VERIFIED |
| `status/live` | `#FF4D4D` | `#E0353B` | VERIFIED |
| `scrim/strong` | `#060A12E0` | `#060A12E0` | VERIFIED |

Implementation should preserve the Figma mode names, Night and Day, and the documented default of Night. Whether theme selection persists and which application setting controls it are **OWNER DECISION**; the prototype shows a theme control but does not specify persistence.

## Typography

Sizes are px. Line-height and letter-spacing are transcribed from the typography variables. Decimal line-height values are the exact Figma values rounded to two decimals for readability; percent labels are also shown on the board. Letter spacing is in px, except where the board uses percentage tracking (for example, the EN label uses 8%).

| Style | Font / weight | Size | Line height | Letter spacing | Status |
| --- | --- | ---: | ---: | ---: | --- |
| `C2/EN/Display` | Unbounded SemiBold / 600 | 72 | 1.04 (104%) | -2 | VERIFIED |
| `C2/EN/H1` | Unbounded SemiBold / 600 | 52 | 1.10 (110%) | -1.5 | VERIFIED |
| `C2/EN/H2` | Unbounded Medium / 500 | 36 | 1.16 (116%) | -1 | VERIFIED |
| `C2/EN/H3` | Unbounded Medium / 500 | 22 | 1.30 (130%) | -0.5 | VERIFIED |
| `C2/EN/Body-L` | Space Grotesk Regular / 400 | 19 | 1.60 (160%) | 0 | VERIFIED |
| `C2/EN/Body` | Space Grotesk Regular / 400 | 16 | 1.60 (160%) | 0 | VERIFIED |
| `C2/EN/Body-S` | Space Grotesk Regular / 400 | 14 | 1.55 (155%) | 0 | VERIFIED |
| `C2/EN/Label` | JetBrains Mono Medium / 500 | 12 | 1.40 (140%) | 8% on board | VERIFIED |
| `C2/EN/Button` | Space Grotesk Bold / 700 | 15 | 1.00 (100%) | 0 | VERIFIED |
| `C2/EN/Number` | Unbounded Medium / 500 | 44 | 1.00 (100%) | -1 | VERIFIED |
| `C2/EN/Mobile/Display` | Unbounded SemiBold / 600 | 34 | 1.12 (112%) | -1 | VERIFIED |
| `C2/EN/Mobile/H1` | Unbounded SemiBold / 600 | 28 | 1.18 (118%) | -0.8 | VERIFIED |
| `C2/EN/Mobile/H2` | Unbounded Medium / 500 | 22 | 1.24 (124%) | -0.5 | VERIFIED |
| `C2/AR/Display` | Readex Pro SemiBold / 600 | 58 | 1.38 (138%) | 0 | VERIFIED |
| `C2/AR/H1` | Readex Pro SemiBold / 600 | 42 | 1.42 (142%) | 0 | VERIFIED |
| `C2/AR/H2` | Readex Pro SemiBold / 600 | 30 | 1.46 (146%) | 0 | VERIFIED |
| `C2/AR/H3` | Readex Pro Medium / 500 | 20 | 1.50 (150%) | 0 | VERIFIED |
| `C2/AR/Body-L` | Readex Pro Regular / 400 | 17 | 1.80 (180%) | 0 | VERIFIED |
| `C2/AR/Body` | Readex Pro Regular / 400 | 15 | 1.80 (180%) | 0 | VERIFIED |
| `C2/AR/Body-S` | Readex Pro Regular / 400 | 13 | 1.75 (175%) | 0 | VERIFIED |
| `C2/AR/Label` | Readex Pro Medium / 500 | 12 | 1.50 (150%) | 0 | VERIFIED |
| `C2/AR/Button` | Readex Pro SemiBold / 600 | 15 | 1.20 (120%) | 0 | VERIFIED |
| `C2/AR/Number` | Unbounded Medium / 500 | 40 | 1.00 (100%) | -1 | VERIFIED |
| `C2/AR/Mobile/Display` | Readex Pro SemiBold / 600 | 30 | 1.42 (142%) | 0 | VERIFIED |
| `C2/AR/Mobile/H1` | Readex Pro SemiBold / 600 | 25 | 1.45 (145%) | 0 | VERIFIED |
| `C2/AR/Mobile/H2` | Readex Pro SemiBold / 600 | 20 | 1.50 (150%) | 0 | VERIFIED |

The board names the language font families as Unbounded, Space Grotesk, and JetBrains Mono for English, and Readex Pro for Arabic. The Saudi riyal sign is U+20C1 in Roboto; the board specifies EN placement before the number and AR placement after it (`200:16133`). **VERIFIED**.

## Spacing, radius, layout

- Spacing tokens (`200:16141`): `space/4`, `space/8`, `space/12`, `space/16`, `space/24`, `space/32`, `space/48`, `space/64`, `space/96`, `space/128`, with numeric values in px matching their names. **VERIFIED**.
- Radius token names (`200:16172`): `radius/xs`, `radius/sm`, `radius/md`, `radius/lg`, `radius/pill`. The precise numeric radius values were not exposed in the returned metadata or variable definitions. **UNVERIFIED**; do not assign guessed values.
- Final UI frames are 1440 px wide on desktop and 390 px wide on mobile. These are Figma frame widths, not verified application breakpoints. **VERIFIED** frame sizes; breakpoint is **UNVERIFIED**.
- Desktop home hero node `162:3` is 1440 × 900; mobile home hero node `178:3` is 390 × 780. **VERIFIED**.
- The EN desktop home outer frame `162:2` has a 96 px left inset in the returned design context. The mobile home uses 16 px horizontal padding for the scoreboard and 24 px hero content inset (`178:7`, `178:71`). These are screen-specific measurements, not a universal grid. **VERIFIED**.
- A reusable sitewide grid, max-width, column count, or breakpoint system was not found in the inspected design-system board. **UNVERIFIED**.

## Component inventory

### Buttons

`C2 / Button` component set `159:33` has properties `Type = Primary | Secondary | Ghost` and `State = Default | Hover`; variants are `159:15`, `159:18`, `159:21`, `159:24`, `159:27`, `159:30`. **VERIFIED**. Desktop EN variants: Primary default/hover 164×54 / 168×54; Secondary default/hover 167×54 / 171×54; Ghost default/hover 112×32 / 116×32.

Arabic set `C2 / Button AR` (`159:55`) carries the same variant dimensions and names, with narrower content-specific widths: Primary 130×54 / 134×54; Secondary 133×54 / 137×54; Ghost 78×32 / 82×32. **VERIFIED**. The design context shows pill radius, primary accent fill, secondary border, ghost text treatment, and a 15×14 px arrow asset. Hover treatment includes accent hover fill and a glow for primary; secondary gets accent border and glass fill; ghost text changes to accent. **VERIFIED** from design context for `159:33`.

### Fields

`C2 / Field` component set `159:81`: `Kind = Text | Password`, `State = Default | Focus`, each 420×79. `C2 / Field AR` `159:106` has the same properties and 420×80 variants. Text field examples include label “Email address” and value “you@example.com”; password variants include the `C2 / Icon / Eye` instance (`159:12`). **VERIFIED**. Validation, error, disabled, and success states are not present in these component sets. **UNVERIFIED** as product behavior.

### Navigation and supporting components

- `C2 / Zone Rail` (`160:1144`) has `Active = 01…09` and `Open = No | Yes`; its AR counterpart is `160:2297`. Each is a 96×900 variant. **VERIFIED**.
- `C2 / Scoreboard Nav` (`177:165`) and Arabic counterpart (`177:306`) provide `Page=01…09` variants, 390×108. **VERIFIED**.
- `C2 / Mobile Top Bar` (`177:25`) and Arabic `177:166` are 390×116. **VERIFIED**.
- iOS status bar `177:12` is 390×54 and home indicator `177:23` is 390×34. **VERIFIED**.
- Icon symbols: Facebook `159:2`, Instagram `159:4`, YouTube `159:8`, TikTok `159:10` (18×18); Eye `159:12` (20×20). **VERIFIED**.
- The component board also contains larger final-UI patterns, but their behavior is documented only where supported by the Prototype Map. Do not infer unlisted component states.

## Motion rules

Board `200:16189` explicitly states:

- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`, smooth with no bounce. **VERIFIED**.
- Navigation glider / hover: 0.25–0.32 s; page push: 0.7 s with matching layers. **VERIFIED**.
- Reveals: 0.9 s on desktop hover and on mobile load. **VERIFIED**.
- Colour pour: 0.8 s top-down; front/back flip: 0.22 s in and 0.32 s out. **VERIFIED**.
- Hero intro plays once (floodlights → headline → CTA) and stays. **VERIFIED**.
- Prices, tables, and forms do not move while being read. **VERIFIED**.

The prototype also has exact per-transition values and triggers in the Prototype Map. Use those when reproducing a specific flow; the board rules above do not justify adding motion to controls without corresponding evidence.

## Localization and direction

English and Arabic final UI and prototype variants are present. Arabic typography has dedicated Readex Pro styles, and Figma supplies distinct AR components and screen compositions. **VERIFIED**. Implement document `lang`/`dir` from the validated locale and use logical CSS properties per project rules. Exact application copy catalog and language-switch persistence are outside the Figma evidence. **UNVERIFIED**.

## Implementation constraints and open items

- Keep token names and values centralized as specified by the project. Do not invent theme names; Figma names are Night and Day, with Night marked default.
- Do not invent radius values, breakpoints, error states, or theme persistence.
- Asset exports in design-context responses are short-lived URLs. They are not durable runtime paths; retrieve owned Concept 2 assets from the source asset board when implementation is authorized.
- Research stage is complete for the requested design-system specification. Implementation remains a separate stage and requires its own authorization.
