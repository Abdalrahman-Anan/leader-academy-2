# Concept 2 About Us — Training Video — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, assets, reveal states, and prototype interactions for the About Us **Training video** section in EN/AR Desktop and Mobile. It does not authorize website UI implementation or the addition of a video player beyond what the owner approves.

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
| EN Desktop | `184:3856` (`1440×5120`) | `198:26882` at `(96, 2425)`, `1344×620` | `198:26881` — `C2 · EN Desktop · About Us · Training video` | `State=Hidden` `198:26859`, `State=Shown` `198:26870` (each `1344×620`) |
| AR Desktop | `184:6654` (`1440×5116`) | `199:23484` at `(0, 2411)`, `1344×620` | `199:23483` — `C2 · AR Desktop · About Us · Training video` | `State=Hidden` `199:23461`, `State=Shown` `199:23472` (each `1344×620`) |
| EN Mobile | `184:11787` (`390×5063`) | `199:28434` at `(0, 2116)`, `390×460` | `199:28433` — `C2 · EN Mobile · About Us · Training video` | `State=Hidden` `199:28417`, `State=Shown` `199:28425` (each `390×460`) |
| AR Mobile | `184:13999` (`390×4863`) | `199:32300` at `(0, 1933)`, `390×460` | `199:32299` — `C2 · AR Mobile · About Us · Training video` | `State=Hidden` `199:32283`, `State=Shown` `199:32291` (each `390×460`) |

- Final UI frames (Night / Day): EN Desktop `171:346` / `183:4210` (`1344×620`); AR Desktop `176:1080` / `183:5699` (`1344×620`); EN Mobile `180:225` / `183:7608` (`390×460`); AR Mobile `182:3020` / `183:9241` (`390×460`). **VERIFIED**.
- Section order on the About page: Hero → Core Values → Achievements → **Training video** → Coaches → Final whistle CTA → Footer. Training video sits at `y=2425` (EN Desktop), `y=2411` (AR Desktop), `y=2116` (EN Mobile), `y=1933` (AR Mobile). **VERIFIED**.
- **Presentation model:** this is not a modal or a dedicated video player page. It is a full-width `1344×620` (desktop) / `390×460` (mobile) media banner whose only Figma states are `State=Hidden` and `State=Shown`; the transition between them is a reveal animation. **VERIFIED**.

## 1. Structure and layout — VERIFIED

### 1.1 Desktop (`1344×620`, `bg/page`, `overflow: clip`)

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Root | `1344×620`, `bg/page`, `overflow: clip`, radius none (square banner) | `1344×620`, same |
| Image layer | `(0,0)` `1344×620`, `object-fit: cover` | `(0,0)` `1344×620`, `object-fit: cover` |
| Scrim | `(0,0)` `900×620` — `linear-gradient(to right, #060a12e6, #060a128a 50%, #060a1200)` | `(444,0)` `900×620` — mirrored `linear-gradient(to left, #060a12e6, #060a128a 50%, #060a1200)` (anchored to the right edge) |
| Copy block | `(64, Shown 190 / Hidden 238)` `560` wide; column, gap `22`, `items-start`; `opacity-0` in Hidden | `(720, Shown 190 / Hidden 238)` `560` wide; column, gap `22`, `items-end`, `text-right`; `opacity-0` in Hidden |
| Play button | `(900, Shown 250 / Hidden 298)` `120×120` | `(324, Shown 250 / Hidden 298)` `120×120` |
| Chip | `(918.5, Shown 390 / Hidden 438)` `83×33` | `(343.5, Shown 390 / Hidden 438)` `82×34` |
| HUD ticks | `(28,28)` `1288×564` vector overlay | `(28,28)` `1288×564` — mirrored export |

- The desktop banner is dark in both themes: the image and `bg/page` `#060a12` container are unchanged in Day frames; scrims and HUD remain the same. **VERIFIED** (Day capture `183:4210` returns identical `bg/page`, `text/primary #eef3ff`, `text/muted #8b97ae`, `glass` tokens).
- The scrim is a horizontal left-to-right fade covering the inline-start 900 px, leaving the right 444 px of the image unscrimmed. **VERIFIED**.
- The Copy block is vertically anchored so its travel from Hidden to Shown is `48px` upward (`top 238 → 190`); Play and Chip move by the same `48px` (`298 → 250`, `438 → 390`). Hidden adds `opacity-0` to the Copy and Chip; Play is visible in both states. **VERIFIED**.
- The Play button sits inside the scrim fade, to the right of the Copy column (`x=900`, `64px` gap to the copy's right edge at `x=624`), not overlapping the headline. **VERIFIED**.

### 1.2 Mobile (`390×460`)

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Root | `390×460`, `overflow: clip` | `390×460`, same |
| Image layer | `(-150,0)` `690×460` `object-fit: cover` (over-wide crop) | `(-150,0)` `690×460` — same box, anchored by `right: -150` so the crop mirrors |
| Scrim | `(0,0)` `390×460` — vertical `linear-gradient(to top, #060a12f2, #060a1291 50%, #060a1200)` | `(0,0)` `390×460` — same vertical scrim |
| Copy block | `(24, Shown 265 / Hidden 313)` `342` wide; column, gap `12`, `items-start`; `opacity-0` in Hidden | `(24, Shown 265 / Hidden 313)` `342` wide; column, gap `12`, `items-end`, `text-right`; `opacity-0` in Hidden |
| Play button | `(153, Shown 110 / Hidden 158)` `84×84` | `(153, Shown 110 / Hidden 158)` `84×84` |
| Chip | **not present** | **not present** |
| HUD ticks | **not present** | **not present** |

- Mobile swaps the horizontal scrim for a vertical bottom-up scrim and drops both the chip and the HUD ticks. **VERIFIED**.
- Mobile copy Travel is also `48px` (`313 → 265`, `158 → 110`). **VERIFIED**.
- Mobile title/body block heights: EN `99` + `52` with `12` gap (`163`); AR `36` + `54` with `12` gap (`102`). **VERIFIED**.
- Because the copy is bottom-anchored, the Play button (`top 110`) sits above the copy block (`top 265`), centered horizontally (`153 + 84/2 = 195`). **VERIFIED**.

## 2. Content and copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Title | `TRAINING THAT MOVES YOU FORWARD` | `تدريب يدفعك للأمام` |
| Body | `Discover the energy of training, guidance and community inside Leader Academy.` | `اكتشف حيوية التدريب والتوجيه والمجتمع داخل ليدر أكاديمي.` |
| Chip label | `▶  PLAY` (`whitespace: pre`, two spaces after the glyph) | `▶  تشغيل` |
| Play control | Unlabeled icon button (`Play` frame containing the `30×30` triangle at `(75,45)`) | Same icon |

- The chip label is decorative/supporting; there is no separate CTA copy beyond `PLAY` / `تشغيل`. **VERIFIED**.
- The triangle glyph in the chip is a text character `▶` inside the chip label, not a separate icon node; the large Play button uses an SVG asset. **VERIFIED**.

## 3. Typography and styling — VERIFIED

| Element | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Title | `52px` Unbounded SemiBold, lh `1.1`, tracking `-1.5%`, `text/primary` | `42px` Readex Pro SemiBold, lh `1.42`, `text/primary`, right aligned | `28px` Unbounded SemiBold, lh `1.18`, tracking `-0.8%`, `text/primary` | `25px` Readex Pro SemiBold, lh `1.45`, `text/primary`, right aligned |
| Body | `19px` Space Grotesk Regular, lh `1.6`, `text/muted` | `17px` Readex Pro Regular, lh `1.8`, `text/muted` | `16px` Space Grotesk Regular, lh `1.6`, `text/muted` | `15px` Readex Pro Regular, lh `1.8`, `text/muted` |
| Chip label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/primary`, `whitespace: pre` | `12px` Readex Pro Medium, lh `1.5`, `text/primary` | n/a | n/a |

- Chip shell: `glass/fill` `#0c13229e`, `glass/stroke` `#ffffff1a`, radius `8`, padding `12` horizontal / `7` vertical; Hidden state `opacity-0`. **VERIFIED**.
- Play button: `120×120` desktop / `84×84` mobile exported SVG (circle shell + lime triangle), distinct assets for Hidden and Shown states. **VERIFIED** (see §5).

## 4. Geometry details — VERIFIED

### 4.1 EN Desktop Hidden `198:26859` / Shown `198:26870`

- Image `(0,0)` `1344×620`; Scrim `(0,0)` `900×620`.
- Copy `(64, 238)` Hidden / `(64, 190)` Shown, `560` wide: Title `(0,0)` `560×171`, Body `(0,193)` `560×60` (gap `22`).
- Play `(900, 298)` Hidden / `(900, 250)` Shown, `120×120`; triangle SVG renders at `(75,45)` inside the `30×30` frame area.
- Chip `(918.5, 438)` Hidden / `(918.5, 390)` Shown, `83×33`; label `(13,8)` `57×17`.
- HUD ticks `(28,28)` `1288×564`.

### 4.2 AR Desktop Hidden `199:23461` / Shown `199:23472`

- Image `(0,0)` `1344×620`; Scrim `(444,0)` `900×620` (mirrored).
- Copy `(720, 238)` Hidden / `(720, 190)` Shown, `560` wide: Title `(0,0)` `560×60`, Body `(0,82)` `560×31` (gap `22`).
- Play `(324, 298)` Hidden / `(324, 250)` Shown, `120×120`.
- Chip `(343.5, 438)` Hidden / `(343.5, 390)` Shown, `82×34`; label `(13,8)` `56×18`.
- HUD ticks `(28,28)` `1288×564`.

### 4.3 EN Mobile Hidden `199:28417` / Shown `199:28425`

- Image `(-150,0)` `690×460`; Scrim `(0,0)` `390×460`.
- Copy `(24, 313)` Hidden / `(24, 265)` Shown, `342` wide: Title `(0,0)` `342×99`, Body `(0,111)` `342×52`.
- Play `(153, 158)` Hidden / `(153, 110)` Shown, `84×84`.

### 4.4 AR Mobile Hidden `199:32283` / Shown `199:32291`

- Image `(-150,0)` `690×460`; Scrim `(0,0)` `390×460`.
- Copy `(24, 313)` Hidden / `(24, 265)` Shown, `342` wide: Title `(0,0)` `342×36`, Body `(0,48)` `342×54`.
- Play `(153, 158)` Hidden / `(153, 110)` Shown, `84×84`.

## 5. Assets — VERIFIED source exports

| Asset (Figma layer) | Hash | Used by |
| --- | --- | --- |
| `Image / training-drills` | `6011cba2294a1bde.png` | Desktop + mobile background image (same photo as Archive card `No.05` in the Achievements section) |
| `Play` — desktop Hidden | `81893f016537fb31.svg` | `198:26865` (EN), `199:23467` (AR) |
| `Play` — desktop Shown | `0f471df5ea7e284c.svg` | `198:26876` (EN), `199:23478` (AR) |
| `Play` — mobile Hidden | `0cc1df02ec9f31e6.svg` | `199:28423` (EN), `199:32289` (AR) |
| `Play` — mobile Shown | `59eb03fb5bf51d0d.svg` | `199:28431` (EN), `199:32297` (AR) |
| `HUD ticks` | `f259389f45fd5108.svg` | Desktop corner brackets (`198:26869`, `198:26880`, `199:23471`, `199:23482`) |

- Desktop Hidden/Shown use two different `Play` SVGs (different rendered artwork per state), and mobile uses a third pair at `84×84`; the same SVG is reused across EN and AR. **VERIFIED**.
- The desktop `Play` frame also contains a `30×30` regular-polygon node (`198:26866`) at `(75,45)`; the exported SVG already bakes in the circular shell, so the polygon node is the source geometry of the artwork rather than a separate overlay. **VERIFIED**.

- **No video asset exists in the inspected data:** there is no `video` layer, no poster object, no duration/timecode, and no player controls anywhere in the section. The only media is the static `training-drills` PNG. **VERIFIED absence**.
- The `training-drills` photo is **not yet exported locally** under `public/assets`; the HUD ticks overlay is not the same asset as the Hero `about-hero-ticks.svg` and needs its own export. **VERIFIED gap**.
- Temporary Figma hashes above are research references only and must not be used at runtime.

## 6. Interactions and motion — VERIFIED

All transitions are `SMART_ANIMATE` `0.9 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true`.

| Locale / viewport | Source | Trigger | Destination |
| --- | --- | --- | --- |
| EN Desktop | `198:26859` Hidden | `MOUSE_ENTER` (delay `0`) | `198:26870` Shown |
| EN Desktop | `198:26859` Hidden | `AFTER_DELAY` `4 s` | `198:26870` Shown |
| AR Desktop | `199:23461` Hidden | `MOUSE_ENTER` | `199:23472` Shown |
| AR Desktop | `199:23461` Hidden | `AFTER_DELAY` `4 s` | `199:23472` Shown |
| EN Mobile | `199:28417` Hidden | `AFTER_DELAY` `0.35 s` | `199:28425` Shown |
| AR Mobile | `199:32283` Hidden | `AFTER_DELAY` `0.35 s` | `199:32291` Shown |

- `State=Shown` has **zero recorded interactions** in every locale/viewport: there is no mouse-leave/reverse transition, no click handler on Play or Chip, no modal, and no playback action. **VERIFIED**.
- The Play button and Chip are not interactive nodes in Figma (their interaction context returns `0` sources). **VERIFIED**.
- The reveal animates Copy/Chip from `opacity-0` to visible and slides Copy, Play, and Chip up `48px`; the background image and scrim do not move. **VERIFIED** from geometry.
- The desktop timer begins on load in the prototype and reveals after `4 s` regardless of viewport; mobile reveals after `0.35 s`. This is a prototype timer, not a scroll trigger. **VERIFIED**.
- There is **no aspect-ratio lock layer**; the desktop banner is `1344×620` (≈ `2.17:1`) and mobile is `390×460` (≈ `0.85:1`, near-portrait), so any real video must define its own crop strategy. **DERIVED**.

## 7. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| Real video source / playback | **OWNER DECISION** | Figma contains only a static image (`training-drills`), a decorative Play icon, and a chip label; there is no video file, poster, controls, duration, or modal. Decide: (a) keep the static banner and make Play a non-functional/decorative element, (b) link Play to an approved external URL (e.g. YouTube/Vimeo embed or new-tab), or (c) implement an inline/modal player with owner-supplied video, poster, captions, and controls. This must be decided before any Play button behavior is implemented. |
| Play button hit target | **OWNER DECISION** | No click interaction is recorded on the `120×120` / `84×84` Play SVG or the chip. If playback is added, confirm whether the whole banner, the Play control only, or both are activatable, and the accessible label (`Play training video` / localized). |
| Reveal trigger vs. project scroll rule | **OWNER DECISION** | Prototype uses `MOUSE_ENTER` + `AFTER_DELAY 4 s` (desktop) and `AFTER_DELAY 0.35 s` (mobile), with no reverse transition. Project rules require scroll-triggered entrance, once per visit, with reduced-motion support. Confirm replacing the prototype timer with a viewport-entry trigger and a reduced-motion final (Shown) state. |
| Hidden state visibility | **VERIFIED / OWNER DECISION** | In `State=Hidden`, Copy and Chip are `opacity-0` (`Play` is visible). If the reveal is not triggered, the text would remain invisible. Confirm the initial state before the trigger and that no content is permanently hidden when JS/reduced-motion applies. |
| Mobile has no chip or HUD ticks | **VERIFIED** | Confirm this omission is intentional for mobile and carried into implementation. |
| Mobile image crop | **VERIFIED capture** | Mobile uses a `690×460` image offset `-150px` horizontally to simulate a cover crop. Confirm CSS `object-fit: cover` with an appropriate focal point reproduces the framing; no separate mobile crop asset exists. |
| Titles in Arabic still fit | **VERIFIED** | AR title `تدريب يدفعك للأمام` is a single line (`560×60` desktop, `342×36` mobile); body wraps to two lines on mobile (`342×54`). Sizes in §3 must be honored. |
| Theme behavior | **VERIFIED** | Section remains dark (`bg/page #060a12`, light text) in both Night and Day; no light-theme variant exists. Confirm it is intentionally theme-invariant. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering must adapt the `1344×620` banner and scrim/copy/play composition to tablet widths (e.g. keep the horizontal scrim and side-by-side copy + Play, scaling the copy column) and label it as an engineering adaptation. |
| Asset export pending | **VERIFIED gap** | Export `training-drills`, both Play states, and the HUD ticks as durable local assets with provenance in `docs/design-system-assets.md`. |
