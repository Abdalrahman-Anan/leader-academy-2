# Concept 2 Services — Hero — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, assets, ambient animation, and prototype interactions for the Services **Hero — Training ground** section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`, Motion Components page `153:8`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames and section instances

| Locale / viewport | Prototype Services screen | Hero section node on the screen | Size / placement |
| --- | --- | --- | --- |
| EN Desktop | `184:4186` (`1440×3221`) | `184:4187` — `Hero — Training ground` | `1344×760` at `(96, 0)` |
| AR Desktop | `184:6984` (`1440×3010`) | `184:6985` — `Hero — Training ground` | `1344×760` at `(0, 0)` |
| EN Mobile | `184:12055` (`390×3701`) | `184:12056` — `Hero — Training ground` | `390×640` at `(0, 0)` |
| AR Mobile | `184:14267` (`390×3560`) | `184:14268` — `Hero — Training ground` | `390×640` at `(0, 0)` |

- Final UI Day frames (page `153:4` / `153:5`): EN Desktop `183:4311` (hero `183:4312`); AR Desktop `183:5800` (hero `183:5801`); EN Mobile `183:7701` (hero `183:7702`); AR Mobile `183:9334`. **VERIFIED**.
- Night reference frames on the same pages: EN Desktop `172:303`, AR Desktop `176:1351`, EN Mobile `180:390`, AR Mobile `182:3215`. **VERIFIED**.
- Section order on the Services page: **Hero → Pathways — Floodlights → Final whistle — CTA → Footer**. Verified siblings inside `184:4186`: `184:4187` (hero, `y=0`), `198:27714` (Pathways, `y=760`), `198:27885` (Final whistle CTA, `y=1916`), `184:4293` (Footer, `y=2556`). **VERIFIED**.
- The hero is the first element in the page frame at `y=0`; the site header is not a child of the page frame, so header overlay behaviour is handled by the global layout, not this section. **VERIFIED** (structure) / header spacing **UNVERIFIED** here.

## 1. Structure and layout — VERIFIED

### 1.1 Desktop (`1344×760`, `bg/page`, `overflow: clip`)

| Element | Node | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `184:4187` / `184:6985` | `1344×760`, `bg/page #060a12`, `position: relative`, square corners | same |
| Ambient image | EN `206:27939` / AR instance | `(0,0)` `1344×760`, `object-fit: cover` | `(0,0)` `1344×760` |
| Scrim 1 | `184:4189` / `184:6992` | full inset; `linear-gradient(to left, #060a12f2, #060a1291 50%, #060a1200)` | same direction (`to left`, dark at the right edge) |
| Scrim 2 | `184:4190` / `184:6993` | `inset: 460px 0 0 0`; `linear-gradient(to top, #060a12e6, #060a128a 50%, #060a1200)` | same |
| HUD ticks | `184:4191` / `184:6994` | `inset: 28px` → `1288×704` vector overlay | `inset: 28px`, mirrored export |
| Copy | `184:4192` / `184:6990` | `left: 640px; top: 190px; width: 640px`; column, `gap: 26`, `align-items: flex-start` | `right: 64px; top: 190px; width: 640px`; column, `gap: 26`, `align-items: flex-end`, `text-align: right` |

- Desktop hero is a single full-bleed media band with no radius; both scrims and the HUD sit above the image, and the Copy column is the only text layer. **VERIFIED**.
- The Copy column occupies the inline-end half of the desktop hero (`x=640…1280` in EN, mirrored in AR), leaving the image readable on the opposite half. **VERIFIED**.
- Desktop hero copy block total height is `396` (EN: chip 33 + gap + title 171 + body 60 + CTAs 54 with 26 gaps); the AR block is shorter (`317` tall) because the Arabic headline wraps to two lines at `120` and the body to one line at `31`. **VERIFIED**.

### 1.2 Mobile (`390×640`)

| Element | Node | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Root | `184:12056` / `184:14268` | `390×640`, `overflow: clip`, square corners | same |
| Ambient image | `206:27969` / AR instance | `(-560, 0)` `1138×640` — over-wide scene crop | anchored with `right: -560px` (box `x=-188`) so the crop mirrors |
| Scrim | `184:12058` / `184:14270` | full inset; vertical `linear-gradient(to top, #060a12f7, #060a1294 50%, #060a1200)` | same vertical scrim |
| HUD ticks | `184:12059` / `184:14271` | `inset: 14px` → `362×612` | same, mirrored export |
| Copy | `184:12060` / `184:14272` | `(24, 213)` `342` wide; column, `gap: 16`, `align-items: flex-start` | `right: 24px; top: 213px; width: 342`; column, `gap: 16`, `align-items: flex-end`, `text-align: right` |

- Mobile drops the two desktop scrims in favour of one vertical bottom-up scrim, and replaces the `28px` HUD inset with `14px`. The HUD ticks are retained on mobile (unlike the About Training video banner). **VERIFIED**.
- Mobile copy is bottom-weighted: the block starts at `y=213` and ends at `y=600` (chip 33 → title 136 → body 52 → CTAs 118 with `16` gaps), leaving `40px` to the bottom edge. **VERIFIED**.
- Mobile CTAs stack vertically (see 4.2) and both buttons are full width (`342`), which is the main layout difference from desktop. **VERIFIED**.

## 2. Ambient scene component — VERIFIED

The hero image is the reusable component `C2 / Ambient / 0904bf9e` (`Image / scene-training`), with two phases that animate back and forth.

| Variant | Desktop node | Mobile node | Size |
| --- | --- | --- | --- |
| `Phase=A` | `206:27928` | `206:27958` | desktop `1344×760`; mobile `1138×640` |
| `Phase=B` | `206:27932` | `206:27962` | desktop `1344×760`; mobile `1138×640` |

Layers per variant (all absolute, `object-fit: cover`): `Photo`, `Floodlight glow` (`mix-blend-mode: screen`), `Pitch glow` (`mix-blend-mode: screen`).

| Layer | Desktop A | Desktop B | Mobile A | Mobile B |
| --- | --- | --- | --- | --- |
| Photo | `1370.88×775.2` at `(-17.44, -5.6)` | `1438.08×813.2` at `(-41.04, -32.6)` | `1160.76×652.8` at `(-15.38, -4.4)` | `1217.66×684.8` at `(-33.83, -28.4)` |
| Floodlight glow | `1209.6×725.76` at `left -302.4, top -266.11` | same box, `left 436.8`, different SVG | `1024.2×614.52` at `left -256.05, top -225.32` | same box, `left 369.85`, different SVG |
| Pitch glow | `1075.2×190` at `left 336, top 547.2` | same box, `left -67.2`, different SVG | `910.4×160` at `left 284.5, top 460.8` | same box, `left -56.9`, different SVG |

- Phase A → B: the photo scales up by ~4.9% and shifts up/left; the floodlight glow sweeps from the inline-start side to the inline-end side; the pitch glow sweeps the opposite way. Phase B swaps in different SVG exports for both glows rather than reusing the Phase A shapes. **VERIFIED**.
- On mobile the same choreography runs inside the `1138×640` over-wide box, so the sweep is proportionally identical. **VERIFIED**.
- The component is shared with other Concept 2 scenes; only the phase assets and the hero placement are documented here. **DERIVED**.

## 3. Content and copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Chip label | `LEADER ACADEMY — 2023` | `ليدر أكاديمي — 2023` |
| Title | `SPECIALIZED TRAINING FOR EVERY AGE GROUP` | `تدريبات متخصصة لكل الفئات العمرية` |
| Body | `Coaches, classes and programs designed around your goals, for every age.` | `مدربون وفئات وبرامج مصممة حول أهدافك، تناسب كل الأعمار.` |
| Primary CTA | `Meet the trainers` | `تعرّف على المدربين` |
| Secondary CTA | `View Services` | `عرض الخدمات` |

- The chip label is uppercase Latin in EN and mixed Arabic/Latin in AR (`2023` stays Latin digits). **VERIFIED**.
- `View Services` on the Services page itself is a non-navigating secondary button (see 5.2). **VERIFIED**.

## 4. Typography and styling — VERIFIED

### 4.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Chip container | `211×33`; `glass/fill #0c13229e`; `1px glass/stroke #ffffff1a`; radius `8`; padding `12×7`; gap `8`; `items-center` | `150×34`; same fill/stroke/radius/padding/gap; `flex-direction: row-reverse` (dot on the right, at `x=131`) |
| Chip dot | `6×6` ellipse, `accent/default #c8ff2e`, at `(13, 13.5)` | `6×6` at `(131, 14)` |
| Chip label | JetBrains Mono Medium `12px / 1.4`, tracking `8%`, uppercase, `text/primary #eef3ff` | Readex Pro Medium `12px / 1.5`, `text/primary` |
| Title | Unbounded SemiBold `52px / 1.1`, tracking `-1.5%`, `text/primary`; `640×171` (3 lines) | Readex Pro SemiBold `42px / 1.42`, `text/primary`; `640×120` (2 lines) |
| Body | Space Grotesk Regular `19px / 1.6`, `text/muted #8b97ae`; `640×60` (2 lines) | Readex Pro Regular `17px / 1.8`, `text/muted`; `640×31` (1 line) |
| Primary CTA | `206×54`; `accent/default` fill; radius `999`; padding `0 26`; gap `12`; label Space Grotesk Bold `15px`, `line-height: none`, `accent/on #060a12`; `15×14` arrow after the label | `210×54`; same fill/radius/padding/gap; label Readex Pro SemiBold `15px / 1.2`, `accent/on`; arrow **before** the label (RTL order) |
| Secondary CTA | `181×54`; transparent fill; `1.5px border/strong #2c3a58`; radius `999`; padding `0 26`; gap `12`; label Space Grotesk Bold `15px`, `text/primary`; arrow after the label | `182×54`; same styling; label `عرض الخدمات` Readex Pro SemiBold `15px / 1.2`; arrow first |
| CTA row | `401×54`, `flex`, `gap: 14`, `align-items: flex-start` | `406×54` at `x=234` (right-aligned), `justify-content: flex-end`, gap `14`; **secondary button comes first visually on the right** (`184:6997`), primary second |

### 4.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Chip | `211×33`, identical styling to desktop | `150×34`, dot on the right |
| Title | Unbounded SemiBold `30px / 1.12`, tracking `-1%`, `text/primary`; `342×136` (4 lines) | `342×68`, `Unbounded SemiBold 30px / 1.12` assigned to Arabic text — **font defect**, should be Readex Pro (see 8) |
| Body | Space Grotesk Regular `16px / 1.6`, `text/muted`; `342×52` | Readex Pro Regular `15px / 1.8`, `text/muted`; `342×54` |
| CTAs | column, `gap: 10`; each button `342×54` full width, content centred | column, `gap: 10`; each `342×54`; arrow leading (right) in both buttons |
| CTA order | `Meet the trainers` first, `View Services` second | `View Services` first, `Meet the trainers` second (matches desktop AR ordering) |

- All radii, borders, chip glass, and accent usage map to existing design-system tokens (`accent/default`, `accent/on`, `glass/fill`, `glass/stroke`, `border/strong`, `text/primary`, `text/muted`, `bg/page`). **VERIFIED**.
- Button vertical metrics differ from the About pages: hero CTAs use `padding: 0 26` with a fixed `54px` height and `line-height: none` on the label, not the `py`-based padding used elsewhere. **VERIFIED**.

## 5. Interactions, animation, and navigation — VERIFIED

### 5.1 Ambient phase loop (continuous, no scroll trigger)

| From | Trigger | Action | Timing |
| --- | --- | --- | --- |
| `Phase=A` desktop `206:27937` (interaction id) → target `206:27932` | `AFTER_DELAY` `0.05s` | `CHANGE_TO Phase=B`, `SMART_ANIMATE`, `EASE_IN_AND_OUT` | `3.4s` |
| `Phase=B` desktop `206:27938` → target `206:27928` | `AFTER_DELAY` `0.05s` | `CHANGE_TO Phase=A`, `SMART_ANIMATE`, `EASE_IN_AND_OUT` | `3.4s` |
| Mobile `206:27967` / `206:27968` | same | same A↔B | `3.4s` |

- The ambient loop is the hero's only motion: it starts automatically (no scroll or hover trigger) and alternates forever. **VERIFIED**.
- There is **no section-level `Hidden`/`Shown` reveal** in the hero, unlike the About Training video banner; the hero content is present from first paint. **VERIFIED**.
- Reduced-motion behaviour is not represented in Figma. **OWNER DECISION** for runtime (see 8).

### 5.2 Buttons

| Control | Trigger | Action |
| --- | --- | --- |
| `Button / Meet the trainers` (`184:4199`, AR `184:6998`) | `ON_CLICK` | `NAVIGATE_TO` Trainers — EN Desktop `184:5007`, AR Desktop `184:7805`, EN Mobile `184:12665`, AR Mobile `184:14877`; `PUSH` `LEFT` (EN) / `RIGHT` (AR); `matchLayers`; `0.7s`; `cubic-bezier(0.22, 1, 0.36, 1)`; `resetScrollPosition: true` |
| `Button / View Services` (`184:4200`, AR `184:6997`) | `ON_HOVER` only | `CHANGE_TO` `159:24` (EN) / `159:46` (AR) — shared `Button / Secondary, State=Hover` variants; `SMART_ANIMATE` `0.25s` |

- `View Services` has **no click action** because it points at the current page; its only recorded interaction is the hover state swap. **VERIFIED**.
- No hover state is recorded for the primary lime button on the hero. **VERIFIED** (absence) / hover styling for the primary button is defined by the shared button component, not by this section.
- No `NAVIGATE_TO` from the chip, title, body, or HUD; the HUD ticks are decorative. **VERIFIED**.

## 6. Theme behaviour — VERIFIED / UNVERIFIED

- The hero is dark in both themes: Night (`172:303`) and Day (`183:4311`) frames both use `bg/page #060a12`, `text/primary #eef3ff`, `text/muted #8b97ae`, the same scrims, the same chip glass, and the lime accent. **VERIFIED**.
- In the Day frames the image layer is a static `rounded-rectangle` placeholder named `Image / scene-training` (`183:4313`, mobile `183:7703`) rather than the ambient component instance used in the Night prototype frames (`206:27939`, mobile `206:27969`). **VERIFIED** (node types differ) / whether the Day theme animates at runtime is **UNVERIFIED**.
- The Day desktop AR hero copy block is `317` tall with the chip right-aligned at `x=490` and the title at `y=60`, matching the Night AR layout. **VERIFIED**.
- No Day-specific colour tokens are introduced by this section. **VERIFIED**.

## 7. Assets — VERIFIED (source hashes are temporary Figma exports)

| Asset | Figma node | Export hash |
| --- | --- | --- |
| Scene photo (all phases) | `206:27929`, `206:27933`, `206:27959`, `206:27963` | `c7d4864dfdf0664d.png` |
| Desktop floodlight glow — Phase A | `206:27930` | `69de8ced3fe89749.svg` |
| Desktop floodlight glow — Phase B | `206:27934` | `5b229d55d7a04884.svg` |
| Desktop pitch glow — Phase A | `206:27931` | `d2419b77b93b8446.svg` |
| Desktop pitch glow — Phase B | `206:27935` | `4771c4c8d2c7082e.svg` |
| Mobile floodlight glow — Phase A | `206:27960` | `806fc4bb2902ecda.svg` |
| Mobile floodlight glow — Phase B | `206:27964` | `3b0d9cc47ee1d663.svg` |
| Mobile pitch glow — Phase A | `206:27961` | `2c7c96ae7825fc02.svg` |
| Mobile pitch glow — Phase B | `206:27965` | `774a6f0c8671570a.svg` |
| HUD ticks overlay | `184:4191` / `184:6994` (mobile `184:12059` / `184:14271`) | `0637c248576dfd90.svg` |
| Chip dot | `184:4194` / `184:6995` (mobile equivalents) | `e1cd94147bb7da8e.svg` |
| Primary CTA arrow | `I184:4199;159:17` (AR `I184:6998;…`) | `dd0e776832f1cee4.svg` |
| Secondary CTA arrow | `I184:4200;159:23` (AR `I184:6997;…`) | `e15318fc1b5c5c45.svg` |

- Assets must be exported as durable local files and mapped in `docs/design-system-assets.md`; the hashes above are source references only, never runtime URLs. **DERIVED**.
- The HUD ticks, dot, and arrows are original Concept 2 vectors — do not redraw them. **VERIFIED** (source) / asset export still pending for Services-specific nodes. **UNVERIFIED**.

## 8. Responsive and RTL behaviour

### 8.1 Desktop → Mobile (VERIFIED differences)

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Section height | `760` | `640` |
| Image | `1344×760`, phase component `1344×760` | `1138×640` at `x=-560` (mirrored as `right: -560`) |
| Scrims | horizontal `to left` + bottom `460px` gradient | single vertical `to top` gradient |
| HUD inset | `28` | `14` |
| Copy x | `640` (EN) / `right: 64` (AR) | `24` / `right: 24` |
| Copy top | `190` | `213` |
| Copy gap | `26` | `16` |
| Title | `52px`, 3 lines | `30px`, 4 lines |
| Body | `19px / 1.6` | `16px / 1.6` (AR `15 / 1.8`) |
| CTAs | inline row, gap `14`, natural widths | stacked column, gap `10`, full width `342` |

- Mobile retains the chip on both locales; nothing is dropped from the desktop composition except the horizontal scrim and the inline CTA row. **VERIFIED**.

### 8.2 RTL (AR) behaviour — VERIFIED

- Copy column is right-anchored with `align-items: flex-end` and `text-align: right` on both desktop and mobile; EN uses `flex-start` / left. **VERIFIED**.
- The scrim gradient direction is **not** mirrored: AR keeps `to left` with the dark edge on the right, matching the copy side. **VERIFIED**.
- The scene image is mirrored on mobile AR via `right: -560` so the same crop content appears on the correct side. **VERIFIED**.
- Chip order reverses: dot sits at the inline-end (right) in AR, at the inline-start (left) in EN. **VERIFIED**.
- CTA arrow direction reverses: AR buttons place the arrow before the label; EN places it after. CTA row order also reverses so the primary button stays on the inline-start side of the row. **VERIFIED**.
- Arabic title and body use Readex Pro; the AR mobile title incorrectly keeps `Unbounded SemiBold`, which has no Arabic coverage. **VERIFIED (defect)** — flag for correction to the Readex Pro Arabic headline style before implementation.

## 9. Open items and owner decisions

1. **AR mobile title font defect** — `184:14276` uses `Unbounded SemiBold 30/1.12` on Arabic copy, while AR desktop uses `Readex Pro SemiBold 42/1.42` and AR mobile body uses Readex Pro. **OWNER DECISION:** confirm the intended Arabic mobile headline style (recommended: Readex Pro SemiBold at the same `30px` size, weight and tracking from the AR typographic scale).
2. **Day-theme ambient motion** — Day frames use a static image placeholder, Night prototype frames use the animated ambient component. **OWNER DECISION:** confirm whether the phase loop runs in the Day theme at runtime (recommended: yes, same loop, since the hero is visually identical in both themes).
3. **Reduced motion** — Figma defines no reduced-motion variant. **OWNER DECISION:** confirm that the ambient loop should freeze (or cross-fade without scale) under `prefers-reduced-motion`.
4. **`View Services` on the Services page** — recorded with hover only, no click target. **OWNER DECISION:** confirm the button should remain a no-op visual control, or whether it should scroll to the Pathways section instead. Current evidence supports no-op.
5. **Services-specific asset exports** — the hero photo, glow SVGs, HUD ticks, dot, and arrows still need durable local exports and provenance entries. **UNVERIFIED** until exported.
6. **Header overlap** — the hero starts at `y=0` and the site header is not part of the page frame; the header's transparent/overlay treatment over the hero is not documented here. **UNVERIFIED** (owned by global layout research).
7. **Primary button hover** — no hero-level hover record for `Meet the trainers`; the shared button component's hover variant must be used. **UNVERIFIED** at section level.

## 10. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for Services. Any tablet layout is an engineering adaptation that must preserve the verified desktop/mobile endpoints and Concept 2 identity.

- **Recommended range:** treat `768–1199px` as tablet; desktop layout is verified at `1344` content width and mobile at `390`.
- **Layout intent:** keep the desktop split (image on one side, right-aligned copy on the other) but reduce the copy column from `640` to roughly `46–52%` of the section width and lower the headline to an intermediate size between `52` and `30` (for example `38–44px`) rather than shrinking the desktop scale.
- **Media crop:** keep the ambient component's absolute geometry and scale it with the section box; the mobile over-wide crop (`1138` for a `390` viewport) should not be reused on tablet — prefer the desktop crop with `object-fit: cover`.
- **CTAs:** retain the inline row while both buttons fit; switch to the mobile stacked full-width pattern only below ~`600px`. Tablet should keep side-by-side buttons with `gap: 14`.
- **HUD:** keep the `28px` inset on tablet; the `14px` inset is a mobile-only value.
- **Spacing:** preserve `64px` inline padding on tablet landscape, reduce toward `24–32px` on portrait if the copy column would otherwise fall below ~`320px`.
- **RTL:** all of the above mirrors automatically with logical properties; verify the AR copy column stays right-anchored and the arrow-leading button order is preserved at every breakpoint.
- These choices are engineering judgement only and must not be described as Figma-verified.
