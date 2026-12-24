# Concept 2 About Us — Coaches — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, assets, reveal states, and prototype interactions for the About Us **Coaches** section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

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
| EN Desktop | `184:3856` (`1440×5120`) | `198:26945` at `(96, 3045)`, `1344×770` | `198:26944` — `C2 · EN Desktop · About Us · Coaches` | `State=Hidden` `198:26896`, `State=Shown` `198:26920` (each `1344×770`) |
| AR Desktop | `184:6654` (`1440×5116`) | `199:23547` at `(0, 3031)`, `1344×774` | `199:23546` — `C2 · AR Desktop · About Us · Coaches` | `State=Hidden` `199:23498`, `State=Shown` `199:23522` (each `1344×774`) |
| EN Mobile | `184:11787` (`390×5063`) | `199:28491` at `(0, 2576)`, `390×579` | `199:28490` — `C2 · EN Mobile · About Us · Coaches` | `State=Hidden` `199:28444`, `State=Shown` `199:28468` (each `390×579`) |
| AR Mobile | `184:13999` (`390×4863`) | `199:32357` at `(0, 2393)`, `390×565` | `199:32356` — `C2 · AR Mobile · About Us · Coaches` | `State=Hidden` `199:32310`, `State=Shown` `199:32334` (each `390×565`) |

- Final UI frames (Night / Day): EN Desktop `171:357` / `183:4221` (`1344×770`); AR Desktop `176:1091` / `183:5710` (`1344×774`); EN Mobile `180:233` / `183:7616` (`390×579`); AR Mobile `182:3028` / `183:9249` (`390×565`). **VERIFIED**.
- Section order on the About page: Hero → Core Values → Achievements → Training video → **Coaches** → Final whistle CTA → Footer. Coaches sits at `y=3045` (EN Desktop), `y=3031` (AR Desktop), `y=2576` (EN Mobile), `y=2393` (AR Mobile). **VERIFIED**.
- The section is a **static four-up grid** (one lime intro card + three coach photo cards) that reveals once from `State=Hidden` to `State=Shown`. There is **no carousel, no pagination, no per-card hover, and no profile modal**. **VERIFIED**.

## 1. Structure and layout — VERIFIED

### 1.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Root | `1344×770`; column, gap `40`, `items-start`; Hidden `pt-166 pb-54 px-64`, Shown `py-110 px-64` | `1344×774`; column, gap `40`, `items-end`; same padding values |
| Heading | `(64, Hidden 166 / Shown 110)` `1216×90`; row, `items-end`, `justify-between`; `opacity-0` in Hidden | `(64, Hidden 166 / Shown 110)` `1216×94`; row, `items-end`, `justify-between`; `opacity-0` in Hidden |
| Heading text block | `(0,0)` `583×90`; column, gap `16`, `items-start` | `(886,0)` `330×94`; column, gap `16`, `items-end`, right aligned |
| `Button / See more` | `(1067,36)` `149×54` (inline-end of heading) | `(0,40)` `165×54` (inline-start of heading) |
| Cards row | `(64, Hidden 296 / Shown 240)` `1216×420`; row, gap `24`; `opacity-0` in Hidden | `(64, Hidden 300 / Shown 244)` `1216×420`; row, gap `24`, `justify-end`; `opacity-0` in Hidden |
| Card order (visual left → right) | Intro `0`, Control Coach `268`, Fitness Coach `592`, Tactical Coach `916` | Tactical Coach `0`, Fitness Coach `324`, Control Coach `648`, Intro `972` |

- Card pitch is `324` (`300` card + `24` gap). The intro card is `244` wide and `flex: 1`, so the row totals `244 + 24 + 300 + 24 + 300 + 24 + 300 = 1216`. **VERIFIED / DERIVED**.
- In RTL the whole row is mirrored: the lime intro card moves to the inline-end (right edge) and the coach cards read Tactical → Fitness → Control from left to right. **VERIFIED**.
- The Hidden → Shown transition moves the entire block (heading and cards) up `56px` and fades the heading and cards from `opacity-0` to visible. The `See more` button is **not** inside the faded groups and stays visible in both states. **VERIFIED** (`opacity-0` appears on `Heading` and `Cards` only).

### 1.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Root | `390×579`; column, gap `16`, `items-start`; Hidden `pt-112 px-24`, Shown `py-56 px-24` | `390×565`; column, gap `16`, `items-end`; same padding values |
| Section label | `(24, Hidden 112 / Shown 56)` `107×17` | `(309, Hidden 112 / Shown 56)` `57×18` (right aligned) |
| Title | `(24, Hidden 145 / Shown 89)` `317×33` | `(170, Hidden 146 / Shown 90)` `196×36` |
| Intro card | `(24, Hidden 194 / Shown 138)` `342×119` | `(24, Hidden 198 / Shown 142)` `342×101` |
| Cards row | `(24, Hidden 329 / Shown 273)` `342×180`; row, gap `10` | `(24, Hidden 315 / Shown 259)` `342×180`; row, gap `10` |
| Card order (visual left → right) | Control `0`, Fitness `117.33`, Tactical `234.67` | Tactical `0`, Fitness `117.33`, Control `234.67` |
| `Button / See more` | `(24, Hidden 525 / Shown 469)` `149×54` | `(201, Hidden 511 / Shown 455)` `165×54` |

- Mobile cards are `flex: 1` at `107.33` wide with a `10` gap inside a `342` container (`3 × 107.33 + 2 × 10 = 342`). **VERIFIED / DERIVED**.
- On mobile the intro card stacks **above** the three coach cards, and `See more` is a full-width-positioned pill **below** the cards (unlike desktop where it sits in the heading). **VERIFIED**.
- Mobile Hidden → Shown also shifts the block up `56px` and fades the same groups; `See more` remains visible. **VERIFIED**.

## 2. Content and copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Section label | `OUR COACHES` | `مدربونا` |
| Title | `MEET THE EXPERT` | `تعرّف على الخبراء` |
| Intro title | `TRAIN WITH THE BEST` | `تدرّب مع الأفضل` |
| Intro body | `Meet all our coaches and choose the best fit for your goals.` | `تعرّف على جميع مدربينا واختر الأنسب لأهدافك.` |
| CTA label | `See more` | `عرض المزيد` |
| Coach 1 | `Control Coach` | `مدرب التحكم` |
| Coach 2 | `Fitness Coach` | `مدرب اللياقة البدنية` |
| Coach 3 | `Tactical Coach` | `مدرب التكتيك` |

- **Coach cards contain a role title only.** There are no personal names, no bios, no specialties, no experience lines, no social icons, and no per-card CTA anywhere in the inspected nodes. The "name" layer is literally the role label. **VERIFIED**.
- Coach images (Figma layer names) do not match the role titles: `Control Coach` → `Image / coach-strength`, `Fitness Coach` → `Image / coach-cardio`, `Tactical Coach` → `Image / coach-mobility`. The layer names appear to be reused asset names; the rendered photos are the authority. **VERIFIED (naming mismatch noted)**.
- Arabic coach copy is authored, not a literal translation (`مدرب التحكم` is "control coach", not "مدرب التحكّم" in a football sense). **VERIFIED**.

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent`; dot `8×8` radius `2` `accent/default`, gap `10`, dot inline-start | `12px` Readex Pro Medium, lh `1.5`, `text/accent`; label first, dot on the right, gap `10` |
| Title | `52px` Unbounded SemiBold, lh `1.1`, tracking `-1.5%`, `text/primary` | `42px` Readex Pro SemiBold, lh `1.42`, `text/primary`, right aligned |
| `See more` button | pill `1.5px` `border/strong`, radius `999`, height `54`, padding x `26`, gap `12`; label `15px` Space Grotesk Bold, `leading: none`, `text/primary`; arrow `15×14` inline-end | same shell, `165` wide; arrow inline-start then label `15px` Readex Pro SemiBold, lh `1.2` |
| Intro card | `bg/accent/default` (lime), radius `24`, padding `32`, gap `16`, `justify-end`, `items-start`, `text/accent/on`; `flex: 1` | same shell, `items-end`, `text-right` |
| Intro title | `36px` Unbounded Medium, lh `1.16`, tracking `-1%`, width `180` (wraps to 4 lines, `180×168`) | `30px` Readex Pro SemiBold, lh `1.46`, width `180` (2 lines, `180×88`) |
| Intro body | `16px` Space Grotesk Regular, lh `1.6`, width `180` (`180×78`) | `15px` Readex Pro Regular, lh `1.8`, width `180` (`180×54`) |
| Coach card | `bg/page`, radius `24`, `300×420`, `overflow: clip` | same |
| Coach image | full-bleed `300×420`, `object-fit: cover` | same |
| Coach overlay | `linear-gradient(to top, #060a12eb, #060a1233 45%, #060a1200)` over the full card | same |
| Coach label | `22px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, `left: 24`, `top: 367`, `whitespace-nowrap`, `text/primary` (`#eef3ff`) | `20px` Readex Pro Medium, lh `1.5`, `top: 367`, right aligned; right offsets `102` / `42` / `102` for Tactical / Fitness / Control |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent`; dot `8×8` radius `2` | `12px` Readex Pro Medium, lh `1.5`, `text/accent`; dot on the right |
| Title | `28px` Unbounded SemiBold, lh `1.18`, tracking `-0.8%`, `text/primary` | `25px` Readex Pro SemiBold, lh `1.45`, `text/primary`, right aligned |
| Intro card | radius `20`, padding `20`, gap `8`, `items-start`, `text/accent/on` | same shell, `items-end`, `text-right` |
| Intro title | `22px` Unbounded Medium, lh `1.24`, tracking `-0.5%` (`302×27`) | `20px` Readex Pro SemiBold, lh `1.5` (`302×30`) |
| Intro body | `14px` Space Grotesk Regular, lh `1.55` (`302×44`) | `13px` Readex Pro Regular, lh `1.75` (`302×23`) |
| Coach card | `bg/page`, radius `16`, `107.33×180`, `overflow: clip` | same |
| Coach overlay | `linear-gradient(to top, #060a12f2, #060a121a 50%, #060a1200)` | same |
| Coach label | `12px` Space Grotesk Regular, lh `1.55`, `left: 10`, `top: 151`, width `90`, `text/primary` | `12px` Space Grotesk Regular assigned to Arabic text — **font issue**, see open items; `right: 10`, `top: 151`, width `90`, right aligned |
| `See more` button | pill, height `54`, padding x `26`, gap `12`, radius `999`, `1.5px` `border/strong`; label `15px` Space Grotesk Bold + `15×14` arrow | same shell, `165` wide; arrow then `15px` Readex Pro SemiBold |

- Mobile `مدرب اللياقة البدنية` wraps to two lines (`90×38`) while `مدرب التكتيك` and `مدرب التحكم` stay single-line (`90×19`). Card heights are fixed at `180`, so the two-line label consumes the gradient's lower area — verify it does not clip. **VERIFIED**.
- Theme: Night uses `bg/page #060a12`, `text/primary #eef3ff`, `border/strong #2c3a58`; Day uses `text/primary #0a1220`, `border/strong #b3bfce`, `accent/default #c8ff2e`, `text/accent #3e7a00`, `accent/on #060a12`. The lime intro card and the coach photo cards with their dark gradient and light labels stay visually identical in both themes. **VERIFIED**.

## 4. Geometry details — VERIFIED

### 4.1 EN Desktop Hidden `198:26896` / Shown `198:26920`

- Heading `(64,166)` Hidden / `(64,110)` Shown `1216×90`: Left `(0,0)` `583×90` — Section label `(0,0)` `107×17` (Dot `(0,4.5)` `8×8`, Label `(18,0)` `89×17`), Title `(0,33)` `583×57`. `Button / See more` `(1067,36)` `149×54`.
- Cards `(64,296)` Hidden / `(64,240)` Shown `1216×420`:
  - Intro `(0,0)` `244×420`; title `(32,126)` `180×168`; body `(32,310)` `180×78`.
  - Control Coach `(268,0)` `300×420`; image `(0,0)` `300×420`; overlay `(0,0)` `300×420`; label `(24,367)` `194×29`.
  - Fitness Coach `(592,0)`; label `(24,367)` `193×29`.
  - Tactical Coach `(916,0)`; label `(24,367)` `201×29`.

### 4.2 AR Desktop Shown `199:23522`

- Heading `(64,110)` `1216×94`: `Button / See more` `(0,40)` `165×54`; Left `(886,0)` `330×94` — Section label `(273,0)` `57×18` (Label `(0,0)` `39×18`, Dot `(49,5)` `8×8`), Title `(0,34)` `330×60`.
- Cards `(64,240)` `1216×420`: Tactical `(0,0)` `300×420` (label right offset `102`, `123×30`), Fitness `(324,0)` (right offset `42`, `175×30`), Control `(648,0)` (right offset `102`, `116×30`), Intro `(972,0)` `244×420` — title `(32,230)` `180×88`, body `(32,334)` `180×54`.
- Hidden state is identical except everything sits `56px` lower (`Heading` `y=166`, `Cards` `y=300`).

### 4.3 EN Mobile Hidden `199:28444` / Shown `199:28468`

- Label `(24,112)` Hidden / `(24,56)` Shown `107×17`; Title `(24,145)` / `(24,89)` `317×33`.
- Intro `(24,194)` / `(24,138)` `342×119`; title `(20,20)` `302×27`; body `(20,55)` `302×44`.
- Cards `(24,329)` / `(24,273)` `342×180`: Control `0`, Fitness `117.33`, Tactical `234.67`, each `107.33×180`, label `(10,151)` `90×19`.
- `Button / See more` `(24,525)` / `(24,469)` `149×54`.

### 4.4 AR Mobile Hidden `199:32310` / Shown `199:32334`

- Label `(309,112)` / `(309,56)` `57×18`; Title `(170,146)` / `(170,90)` `196×36`.
- Intro `(24,198)` / `(24,142)` `342×101`; title `(20,20)` `302×30`; body `(20,58)` `302×23`.
- Cards `(24,315)` / `(24,259)` `342×180`: Tactical `0`, Fitness `117.33`, Control `234.67`; labels at `right: 10`, `(151)` top, width `90`; Fitness label is `90×38`.
- `Button / See more` `(201,511)` / `(201,455)` `165×54`.

## 5. Assets — VERIFIED source exports

| Asset (Figma layer) | Hash | Used by |
| --- | --- | --- |
| `Image / coach-strength` | `17266423a5e7ad64.png` | Control Coach card (desktop + mobile) |
| `Image / coach-cardio` | `dc1a91d8ea241fb8.png` | Fitness Coach card (desktop + mobile) |
| `Image / coach-mobility` | `f7cc77d581ee5756.png` | Tactical Coach card (desktop + mobile) |
| `Arrow` inside `Button / See more` | per-capture SVG (`159:45`) | CTA arrow, `15×14`, direction flips for RTL |

- The three coach photos are used at `300×420` on desktop and `107×180` on mobile from the same source asset (`object-fit: cover`); there are **no separate mobile crops**. **VERIFIED**.
- The arrow is a shared button-component sub-node, not a new asset; reuse the existing project arrow exports if their geometry matches the `15×14` Figma arrow. **VERIFIED / implementation check**.
- None of the three coach photos exist locally under `public/assets` yet. **VERIFIED gap**.
- Temporary Figma hashes above are research references only and must not be used at runtime.

## 6. Interactions and motion — VERIFIED

### 6.1 Reveal (Hidden → Shown)

All transitions are `SMART_ANIMATE` `0.9 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true`.

| Locale / viewport | Source | Trigger | Destination |
| --- | --- | --- | --- |
| EN Desktop | `198:26896` Hidden | `MOUSE_ENTER` (delay `0`) | `198:26920` Shown |
| EN Desktop | `198:26896` Hidden | `AFTER_DELAY` `4 s` | `198:26920` Shown |
| AR Desktop | `199:23521` Hidden | `MOUSE_ENTER` | `199:23522` Shown |
| AR Desktop | `199:23521` Hidden | `AFTER_DELAY` `4 s` | `199:23522` Shown |
| EN Mobile | `199:28444` Hidden | `AFTER_DELAY` `0.35 s` | `199:28468` Shown |
| AR Mobile | `199:32310` Hidden | `AFTER_DELAY` `0.35 s` | `199:32334` Shown |

- `State=Shown` has **no further interactions** in any locale/viewport: no mouse-leave/reverse, no per-card click, no carousel. **VERIFIED**.
- The reveal changes only the vertical offset (`-56px`) and opacity of the heading and cards. Card images, gradients, and the lime intro card do not animate independently. **VERIFIED**.

### 6.2 `Button / See more`

| Locale / viewport | Source node | Action | Destination | Transition |
| --- | --- | --- | --- | --- |
| EN Desktop | `198:26927` | `ON_CLICK` → `NAVIGATE_TO` | `184:5007` — `EN / Desktop / Trainers` | `PUSH` `LEFT`, `matchLayers`, `0.7 s`, `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true` |
| AR Desktop | `199:23524` | `ON_CLICK` → `NAVIGATE_TO` | `184:6984` — **`AR / Desktop / Services`** | `PUSH` `RIGHT`, same easing/duration |
| EN Mobile | `199:28489` | `ON_CLICK` → `NAVIGATE_TO` | `184:12665` — `EN / Mobile / Trainers` | `PUSH` `LEFT`, same |
| AR Mobile | `199:32355` | `ON_CLICK` → `NAVIGATE_TO` | `184:14267` — **`AR / Mobile / Services`** | `PUSH` `RIGHT`, same |

- **Prototype inconsistency (VERIFIED):** the EN buttons go to the **Trainers** screen, but both AR buttons point at the **Services** screen (`184:6984`, `184:14267`). The AR Trainers screens exist (`184:7805` Desktop, `184:14877` Mobile) and were not linked. This looks like a mis-wired prototype link, not a design intent. **OWNER DECISION** required before implementing the AR destination.
- `matchLayers: true` means the transition expects shared layer names between the About screen and the destination; confirm the Trainers screen contains matching `Coaches`/`Heading` layers before relying on a shared-element transition.

## 7. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| Arabic `See more` destination | **OWNER DECISION (blocking for AR CTA)** | AR Desktop/Mobile `See more` navigates to `/services` while EN navigates to `/trainers`. Confirm the intended AR destination (Trainers is the likely intent) so AR/EN behave identically. |
| Coach identities | **OWNER DECISION** | Cards show role titles only (`Control Coach`, `Fitness Coach`, `Tactical Coach` / `مدرب التحكم`, `مدرب اللياقة البدنية`, `مدرب التكتيك`). No personal names, bios, or photos' owners are documented. Confirm whether the production section keeps role-only labels or needs real coach names/photos (which would require new content and assets, not present in Figma). |
| Reveal trigger vs. project scroll rule | **OWNER DECISION** | Prototype uses `MOUSE_ENTER` + `AFTER_DELAY 4 s` (desktop) and `AFTER_DELAY 0.35 s` (mobile), with no reverse. Project rules require a scroll-triggered reveal, once per visit, with reduced-motion support. Confirm replacing the prototype timer with viewport entry and a reduced-motion final (Shown) state. |
| Hidden state hides the heading and cards | **VERIFIED / OWNER DECISION** | In `State=Hidden`, `Heading` and `Cards` are `opacity-0`; only `See more` is visible. If the reveal never fires, the section appears empty. Confirm initial-state handling for no-JS/reduced-motion. |
| No carousel / hover / profile view | **VERIFIED** | The section is a static 3-card grid with a `See more` route. The brief's request for carousel/nav/hover/profile interactions has **no counterpart in Concept 2**. Do not invent them. |
| Mobile card label font | **OWNER DECISION / implementation check** | AR mobile coach labels use `Space Grotesk Regular 12px` on Arabic text (`مدرب اللياقة البدنية`, …), and EN mobile uses `Space Grotesk Regular 12px` rather than the desktop `Unbounded Medium`. Confirm normalizing AR labels to Readex Pro (Medium/SemiBold) and deciding whether mobile EN labels stay Space Grotesk or follow the desktop Unbounded treatment. |
| AR intro card fonts | **VERIFIED / implementation check** | AR intro uses `Readex Pro SemiBold 30/20px` + `Readex Pro Regular 15/13px` (correct for Arabic), while EN uses `Unbounded Medium 36/22px` + `Space Grotesk 16/14px`. Keep per-locale families; do not assign Unbounded/Space Grotesk to Arabic. |
| Coach label vertical position | **VERIFIED / implementation check** | Labels are absolutely placed at `top: 367` (desktop) and `top: 151` (mobile) over the photo, not part of a flex stack. Ensure the gradient still covers the text when a label wraps to two lines (AR mobile Fitness). |
| Theme behavior | **VERIFIED** | Heading/label/border tokens switch for Day, but coach photos, their dark gradient, the light coach labels, and the lime intro card stay constant. Confirm that is intentional. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering must adapt the 4-up desktop row (244 + 3×300) and the 3-up mobile row. A sensible adaptation is keeping the intro card plus three coach cards but letting the intro card span the row above, or reducing to 2 coach columns — this is an engineering decision, not Figma-verified. |
| Asset export pending | **VERIFIED gap** | Export `coach-strength`, `coach-cardio`, `coach-mobility` as durable local assets and record provenance in `docs/design-system-assets.md`. |
