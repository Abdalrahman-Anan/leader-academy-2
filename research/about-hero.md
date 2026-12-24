# Concept 2 About Us — Hero (Clubhouse) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, assets, and prototype interactions for the About Us **Hero — Clubhouse** section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals and font names quoted below are Figma source captures; runtime implementation must consume centralized CSS custom properties/tokens and the existing local font setup.

### Source frames

| Locale / viewport | Prototype About screen | Hero section on About | Final UI Night | Final UI Day |
| --- | --- | --- | --- | --- |
| EN Desktop | `184:3856` (`1440×5120`) | `184:3857` at `(96, 0)`, `1344×866` | `171:212` → `171:213` (`1344×866`) | `183:4086` → `183:4087` (`1344×866`) |
| AR Desktop | `184:6654` (`1440×5116`) | `184:6655` at `(0, 0)`, `1344×866` | `176:956` → `176:957` (`1344×866`) | `183:5575` → `183:5576` (`1344×866`) |
| EN Mobile | `184:11787` (`390×5063`) | `184:11788` at `(0, 0)`, `390×1017` | `180:87` → `180:88` (`390×1017`) | `183:7507` → `183:7508` (`390×1017`) |
| AR Mobile | `184:13999` (`390×4863`) | `184:14000` at `(0, 0)`, `390×869` | `182:2919` → `182:2920` (`390×869`) | `183:9140` → `183:9141` (`390×869`) |

- The Hero is the first section of the About Us screen in all four flows and starts at `y=0`; Core Values follows immediately at `y=866` (Desktop) / `y=1017` EN, `y=869` AR (Mobile). **VERIFIED**.
- Final UI frames (`171:213` / `183:4087`, `176:957` / `183:5576`, `180:88` / `183:7508`, `182:2920` / `183:9141`) expose the same Hero structure and `1344×866` / `390×1017` / `390×869` dimensions in inspected metadata/design context; Day frames differ by theme token values. **VERIFIED for inspected nodes**.
- The page-level `Zone Rail` / `HUD top` (Desktop) and mobile top bar / scoreboard navigation are global chrome and are documented in `research/CONCEPT-2-NAVBAR-HERO.md`; they are not part of this section.

## 1. Structure and layout — VERIFIED

| Locale / viewport | Root | Copy block | Photo block |
| --- | --- | --- | --- |
| EN Desktop | `1344×866`; row flex, gap `64`, `items-center`, padding top `150`, bottom `96`, x `64` | `(64,196.5)`, `612×527`, column flex, gap `26`, `items-start` | `(740,150)`, `540×620`, radius `28`, `bg/page`, overflow clip |
| AR Desktop | `1344×866`; row flex, gap `64`, `items-center`, `justify-end`, same padding | `(668,308.5)`, `612×303`, column flex, gap `26`, `items-end` (right aligned) | `(64,150)`, `540×620`, radius `28` |
| EN Mobile | `390×1017`; column flex, gap `18`, `items-start`, padding top `136`, bottom `40`, x `24` | Stacked: label `(24,136)`, title `(24,171)`, body `(24,325)`, button `(24,525)` | `(24,597)`, `342×380`, radius `24` |
| AR Mobile | `390×869`; column flex, gap `18`, `items-end`, same padding | Stacked right-aligned: label `(264,136)`, title `(24,172)`, body `(24,224)`, button `(236,377)` | `(24,449)`, `342×380`, radius `24` |

- Desktop copy is vertically centered: `150 + (620 − 527) / 2 = 196.5` (EN) and `150 + (620 − 303) / 2 = 308.5` (AR). **DERIVED from verified padding/height**.
- Mobile stacking order is label → title → body → button → photo, with `18` px gaps and `136` px top padding (fixed chrome offset). **VERIFIED**.
- Desktop composition is image-inline-end (EN) / image-inline-start (AR), copy on the opposite side; no mirrored copy order beyond that. **VERIFIED**.

### 1.1 Photo block layers — VERIFIED

| Layer | EN/AR Desktop | EN/AR Mobile |
| --- | --- | --- |
| Base | `bg/page` container, radius `28`, overflow clip, `540×620` | `bg/page` container, radius `24`, `342×380` |
| Image | `Image / news-contract`, `540×620`, `object-fit: cover` | `342×380`, `object-fit: cover` |
| Scrim | `Rectangle`, `540×620`, vertical gradient to top: `#060a12e6` (top) → `#060a121a` at `55%` → `#060a1200` (bottom) | **Not present** in the mobile frame |
| HUD ticks | vector inset `20` (`500×580`) | **Not present** in the mobile frame |
| Chip | glass pill at `left:24` (EN) / `right:24` (AR), `top:558`, `295×38` (EN) / `279×39` (AR) | at `left:16` (EN) / `right:16` (AR), `top:326`, `295×38` (EN) / `279×39` (AR) |

- Mobile hero photos carry only the image and the chip; no scrim and no HUD ticks are captured in either mobile locale. **VERIFIED**.

## 2. Content and copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Section label | `ABOUT LEADER ACADEMY` | `عن ليدر أكاديمي` |
| Title | `EMPOWERING YOUR PROFESSIONAL JOURNEY` | `نُمكّن رحلتك نحو الاحتراف` |
| Body | `Leader Academy is designed to empower your professional journey by providing a supportive community, personalized training plans, and access to the best clubs in the Kingdom. Our mission is to help you achieve your goals and build a career that you're proud of.` | `صُممت ليدر أكاديمي لتعزيز مسيرتك المهنية من خلال توفير مجتمع داعم، وخطط تدريبية مخصصة، وإتاحة الوصول إلى أفضل الأندية في المملكة. تتمثل رسالتنا في مساعدتك على تحقيق أهدافك وبناء مسيرة مهنية تفخر بها.` |
| Button | `Start Now` | `ابدأ الآن` |
| Photo chip | `A three-year contract with Al‑Shabab` | `عقد احترافي لثلاث سنوات مع نادي الشباب` |

- The English chip text contains U+2011 non-breaking hyphen in `Al‑Shabab`; preserve the exact character. **VERIFIED**.
- The Arabic chip places the accent dot after the text (dot at the inline-start/right edge); the English chip places the dot before the text. **VERIFIED**.

## 3. Typography and styling — VERIFIED

| Element | EN Desktop | EN Mobile | AR Desktop | AR Mobile |
| --- | --- | --- | --- | --- |
| Section label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent`; dot `8×8`, radius `2`, `accent/default`, gap `10` | Same | `12px` Readex Pro Medium, lh `1.5`, `text/accent`, `fontVariationSettings: "HEXP" 0`; dot to the right, gap `10` | Same |
| Title | `52px` Unbounded SemiBold, lh `1.1`, tracking `-1.5%`, `text/primary` | `30px` Unbounded SemiBold, lh `1.12`, tracking `-1%`, `text/primary` | `42px` Readex Pro SemiBold, lh `1.42`, `text/primary`, right aligned | `30px` Unbounded SemiBold assigned in source, lh `1.12`, tracking `-1%`, right aligned — see open items |
| Body | `19px` Space Grotesk Regular, lh `1.6`, `text/muted` | `16px` Space Grotesk Regular, lh `1.6`, `text/muted` | `17px` Readex Pro Regular, lh `1.8`, `text/muted`, right aligned | `15px` Readex Pro Regular, lh `1.8`, right aligned |
| Button | `accent/default` fill, `accent/on` text, pill radius `999`, height `54`, padding x `26`, gap `12`; `15px` Space Grotesk Bold, lh `1`; arrow `15×14` after label | Same | Same shell; `15px` Readex Pro SemiBold, lh `1.2`; arrow `15×14` **before** label | Same as AR Desktop |
| Photo chip | `glass/fill` + `1px` `glass/stroke`, radius `8`, padding x `12`, y `7`, gap `8`; dot `6×6`; `14px` Space Grotesk Regular, lh `1.55`, `text/primary` | Same | Same shell; `13px` Readex Pro Regular, lh `1.75`, `text/primary`, right aligned | Same as AR Desktop |

### 3.1 Day theme token captures — VERIFIED

Day-theme design context returns Day token fallbacks for the same structure: `text/accent` `#3e7a00`, `text/primary` `#0a1220`, `text/muted` `#556175`, `bg/surface` `#ffffff`, `bg/page` `#eef2f6`, `bg/raised` `#e4eaf1`, `border/default` `#d3dbe5`; `accent/default` remains `#c8ff2e` and the button keeps `accent/on` `#060a12`. The photo scrim keeps its always-dark `#060a12xx` values. Use the approved theme tokens rather than these literals.

## 4. Geometry details — VERIFIED

### 4.1 EN Desktop (`184:3857`)

- Root `1344×866`; padding `150/96/64`.
- Section label `(0,0)` `181×17`; Dot `(0,4.5)` `8×8`; Label `(18,0)` `163×17`.
- Title `(0,43)` `612×228` (three lines at `52px`/`1.1`).
- Body `(0,297)` `612×150`.
- `Button / Start Now` `(0,473)` `152×54`.
- Photo `(740,150)` `540×620`; Image `(0,0)` `540×620`; Rectangle scrim `(0,0)` `540×620`; HUD ticks inset `20`; Chip `(24,558)` `295×38` with Dot `(13,16)` `6×6` and Chip text `(27,8)` `255×22`.

### 4.2 AR Desktop (`184:6655`)

- Root `1344×866`; padding `150/96/64`; `justify-end`.
- Photo `(64,150)` `540×620`; HUD ticks inset `20`; Chip `(237,558)` `279×39` with Chip text `(13,8)` `239×23` and Dot `(260,16.5)` `6×6`.
- Copy `(668,308.5)` `612×303`.
- Section label `(510,0)` `102×18`; Label `(0,0)` `84×18`; Dot `(94,5)` `8×8`.
- Title `(0,44)` `612×60`; Body `(0,130)` `612×93`; `Button / Start Now` `(482,249)` `130×54`.

### 4.3 EN Mobile (`184:11788`)

- Root `390×1017`; padding `136/40/24`; gap `18`.
- Section label `(24,136)` `181×17`; Dot `(0,4.5)` `8×8`; Label `(18,0)` `163×17`.
- Title `(24,171)` `342×136`; Body `(24,325)` `342×182`; `Button / Start Now` `(24,525)` `152×54`.
- Photo `(24,597)` `342×380`; Image `(0,0)` `342×380`; Chip `(16,326)` `295×38`; Chip Dot `(13,16)` `6×6`; Chip text `(27,8)` `255×22`.

### 4.4 AR Mobile (`184:14000`)

- Root `390×869`; padding `136/40/24`; gap `18`; `items-end`.
- Section label `(264,136)` `102×18`; Label `(0,0)` `84×18`; Dot `(94,5)` `8×8`.
- Title `(24,172)` `342×34`; Body `(24,224)` `342×135`; `Button / Start Now` `(236,377)` `130×54`.
- Photo `(24,449)` `342×380`; Chip `(47,326)` `279×39`; Chip text `(13,8)` `239×23`; Dot `(260,16.5)` `6×6`.

## 5. Assets — VERIFIED source exports

Temporary Figma export filenames identify the originals; they are not runtime URLs.

| Figma export file | Use | Source nodes |
| --- | --- | --- |
| `7eeb5d43c52920e7.png` | `Image / news-contract` hero photo (Desktop and Mobile) | `184:3866`, `184:6657`, `184:11796`, `184:14008` |
| `5e351de8172b4503.svg` | Photo HUD ticks, Desktop only (`500×580` at inset `20`) | `184:3868`, `184:6659` |
| `e1cd94147bb7da8e.svg` | Chip accent dot (`6×6`) | `184:3870`, `184:6662`, `184:11798`, `184:14011` |
| `dd0e776832f1cee4.svg` | EN button arrow (`15×14`) | `I184:3864;159:17`, `I184:11794;159:17` |
| `150d78fad9129035.svg` | AR button arrow (`15×14`) | `I184:6669;159:39`, `I184:14006;159:39` |

- The button arrows and chip dot correspond to assets already mapped locally (`arrow-en.svg` `159:17`, `arrow-ar.svg` `159:39`, `chip-dot.svg` `162:10`); verify byte identity before reuse rather than redrawing. **DERIVED / implementation check**.
- The hero photo and the About-specific HUD ticks are **not yet mapped** in `docs/design-system-assets.md`; local filenames and node provenance must be recorded when exported. **UNVERIFIED local mapping**.

## 6. Interactions and motion — VERIFIED

| Control | Locale / viewport | Trigger | Action | Destination | Transition |
| --- | --- | --- | --- | --- | --- |
| `Button / Start Now` | EN Desktop | `ON_CLICK` | `NAVIGATE_TO` | Sign in `184:5746` | `PUSH` `LEFT`, `0.70 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `matchLayers: true`, `resetScrollPosition: true` |
| Same | AR Desktop | `ON_CLICK` | `NAVIGATE_TO` | Sign in `184:8544` | `PUSH` `RIGHT`, same timing/easing/flags |
| Same | EN Mobile | `ON_CLICK` | `NAVIGATE_TO` | Sign in `184:13254` | `PUSH` `LEFT`, same timing/easing/flags |
| Same | AR Mobile | `ON_CLICK` | `NAVIGATE_TO` | Sign in `184:15466` | `PUSH` `RIGHT`, same timing/easing/flags |

- No hidden/shown state variants, no load/reveal animation, and no other interaction sources were found on the Hero root, copy, photo, or chip. The only recorded interaction is the button click. **VERIFIED absence in inspected records**.
- Prototype destinations are screen frames; production routing is defined by the project prototype map and owner decisions, not by these Figma IDs. **DERIVED**.

## 7. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| AR Mobile title font assignment | **OWNER DECISION / implementation check** | Source assigns `Unbounded SemiBold` `30px` to the Arabic title `نُمكّن رحلتك نحو الاحتراف`, while AR Desktop uses `Readex Pro SemiBold 42px`. Unbounded lacks Arabic glyphs; the project already resolved a similar case in favor of Readex Pro SemiBold. Confirm the Arabic mobile title family/size before implementation. |
| Hero reveal behavior | **OWNER DECISION** | No prototype reveal/entrance animation is recorded for this Hero. Project rules require section entrance reveals on scroll; confirm whether the About Hero should reveal (and in what form) or render statically. Do not invent a reveal that Figma does not specify. |
| Mobile scrim/HUD omission | **VERIFIED capture / implementation check** | Mobile hero photos have no scrim and no HUD ticks in the source. Do not add them by analogy with Desktop; confirm only if visual review requests it. |
| Photo crop/alt content | **UNVERIFIED** | The photo is a single captured asset; no alternate crops, focal points, or accessible descriptions exist in Figma. Provide meaningful localized alt text from project content. |
| Day theme | **VERIFIED token captures** | Day frames exist and expose Day token fallbacks; the photo scrim remains always-dark in both themes. Implement through theme tokens, not literal Night hex. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering must adapt the Desktop (`540` photo + `612` copy) and Mobile (stacked, `342` wide) endpoints intentionally; do not label Tablet as Figma-verified. |
| Local asset mapping | **UNVERIFIED / implementation pending** | Hero photo and About HUD ticks need local filenames and node provenance in `docs/design-system-assets.md` at the implementation stage. |
