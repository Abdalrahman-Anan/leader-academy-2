# Concept 2 Shop — Locker Rail — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, scene/panel geometry, product states, typography, tokens, assets, prototype interactions, and motion for the **Shop Locker Rail** (hanging rail slider + product detail overlays) in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop/Mobile Final UI pages `153:4`/`153:5`; component board / state frames referenced below; Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma export hashes are source captures; runtime implementation must consume centralized CSS custom properties/tokens, existing local fonts, and durable local assets.

### Source frames and component states

| Locale / viewport | Component board | Rail states | Open detail states |
| --- | --- | --- | --- |
| EN Desktop | `189:9659` | Rail1 `189:7203`; Rail3 `189:7510` (`1344×760`) | Open jacket `189:7817`; hoodie `189:8124`; jersey `189:8431`; bag1 `189:8738`; bag2 `189:9045`; bag3 `189:9352` (all `1344×760`) |
| AR Desktop | `189:12158` | Rail1 `189:9702`; Rail3 `189:10009` (`1344×760`) | Open jacket `189:10316`; hoodie `189:10623`; jersey `189:10930`; bag1 `189:11237`; bag2 `189:11544`; bag3 `189:11851` (all `1344×760`) |
| EN Mobile | `189:15909` | Rail1 `189:12201`; Rail2 `189:12510`; Rail3 `189:12819`; Rail4 `189:13128`; Rail5 `189:13437`; Rail6 `189:13746` (`390×560`) | Open jacket `189:14055`; hoodie `189:14364`; jersey `189:14673`; bag1 `189:14982`; bag2 `189:15291`; bag3 `189:15600` (`390×920`) |
| AR Mobile | `189:19708` | Rail1 `189:16000`; Rail2 `189:16309`; Rail3 `189:16618`; Rail4 `189:16927`; Rail5 `189:17236`; Rail6 `189:17545` (`390×560`) | Open jacket `189:17854`; hoodie `189:18163`; jersey `189:18472`; bag1 `189:18781`; bag2 `189:19090`; bag3 `189:19399` (`390×920`) |

- **Prototype Shop instances (VERIFIED):** EN Desktop `189:22693`, AR Desktop `189:23000`, EN Mobile `189:23307`, AR Mobile `189:23616`. All initial instances show **Rail1**.
- **Final UI section frames (VERIFIED):** EN Desktop Night `175:693` / Day `183:4996` at `(96,346)` `1344×760`; AR Desktop Night `176:2688` / Day `183:6485` at `(0,351)` `1344×760`; EN Mobile Night `182:694` / Day `183:8254` at `(0,337)` `390×560`; AR Mobile Night `182:4172` / Day `183:9887` at `(0,338)` `390×560`.
- **Desktop RTL placement (DERIVED):** AR Desktop sections occupy `x=0…1344` inside the `1440` frame, mirroring EN's `x=96…1440`.

## 1. Structure and layout — VERIFIED

The section is a full-bleed cinematic locker-room scene (locker bank, hanging rail, floor reflections, dim scrim, floor fade) with six product hangers hanging from the rail. Each hanger carries a cutout product image and a product tag card. A glass hint chip and rail arrows (Desktop) or pagination dots (Mobile) sit over the bottom of the scene. Six hidden detail overlays (three garments, three bags) can cover the rail with a dark overlay and a centered detail shell.

### 1.1 Desktop scene shell (`1344×760`)

| Layer / element | Node (EN Rail1 example) | Geometry and styling |
| --- | --- | --- |
| Scene image | `189:7204` | full-bleed `1344×760`; source export `e3a57cd2f79ebc95.png` |
| Dim scrim | `189:7205` | `0,0 1344×760`, fill `#060a124d` |
| Floor fade | `189:7206` | `0,520 1344×240`, vertical gradient transparent → `#060a1280` → `#060a12e6` |
| Hanging rail | `189:7207` | `0,110 1344×10`, radius `5`, vertical gradient `#e0e5f0 → #59667a`, shadow `0 8px 14px #00000080` |
| Hangers | `189:7208`–`189:7258` (EN Rail1); AR `189:9707`–`189:9757` | six frames `288.13×524.33` at `y=84`; step `316px`; EN x = `48, 364, 680, 996, 1312, 1628`; AR Rail1 mirror x = `1016, 700, 384, 68, −248, −564` |
| Hook | `189:7823` inside hanger | local `(56, 20.12)`, `168×71.88`; source export `08afc327469c6afc.svg` |
| Product cutout | e.g. `189:7824` | local `(−10, 74)` for garments (`300×300`); local `(15, 90)` for bags (`250×250`) |
| Tag card | e.g. `189:7828` | local `(30, 410)`, width `220`; height `93` for one/two-line garment names and `115` for wrapping bag names; `bg/surface`, `1px solid border/strong`, radius `10`, padding `14×10`, column `gap: 3` |
| Hint chip | EN `189:7268`; AR `189:9767` | EN `(64, 671)` `311×33`; AR `(1038, 670)` `242×34`; `glass/fill`, `1px glass/stroke`, radius `8`, padding `12×7` |
| Rail arrows | EN `189:7270`; AR `189:9769` | `114×52` row, `gap: 10`; two `52×52` circular buttons. EN at `(1166, 652)` bottom-right; AR at `(64, 652)` bottom-left. Prev is the outlined/dark button; Next is the lime-accent button (screenshot). Separate EN/AR arrow exports are used. |
| HUD ticks | `189:7819` region / Open shells | inset `(24, 24)`, `1296×712`; source export `dde2e3320b0c933f.svg` |
| Hidden overlay | e.g. `189:7272` region | full-size `#060a12`, `opacity-0` in Rail states |
| Hidden detail panels | e.g. `189:7276` etc. | six `264×148.8` panels at `y=204`, radius `6.72`, `bg/surface`, `0.24px border/strong`, `opacity-0` (pre-built component instances, hidden in Rail states) |

### 1.2 Mobile scene shell (`390×560`, Open `390×920`)

| Layer / element | Node (EN Rail1 example) | Geometry and styling |
| --- | --- | --- |
| Scene image | `189:12202` (EN); AR `189:16001` | `995×560` at `x=−300` EN / `x=−395` AR, `y=0`; same scene export `e3a57cd2f79ebc95.png` |
| Dim scrim | `189:12203` | full `390×560`, fill `#060a124d` |
| Floor fade | `189:12204` | `0,320 390×240`, same transparent → `#060a1280` → `#060a12e6` gradient |
| Hanging rail | `189:12205` | `0,70 390×8`, gradient `#e0e5f0 → #59667a`, radius `4` |
| Hangers | `189:12206`–`189:12256` (EN Rail1) | six frames `292.88×444.44` at `y=48`, step `310px`; EN Rail1 x = `52, 362, 672, 982, 1292, 1602`; AR Rail1 x = `52, −258, −568, −878, −1188, −1498` |
| Product cutout | inside hanger | garments `290×290` at local `(−2, 60)`; bags `220×220` at local `(33, 80)` (Rail/Open hanger) |
| Tag card | inside hanger | same backing/border/radius/padding as Desktop; EN/AR tag sizes fit inside the `286` hanger width; text and price scale as captured (see §3) |
| Hint chip | EN `189:12266`; AR `189:16065` | EN `(24, 507)` `311×33`; AR `(124, 506)` `242×34`; glass tokens, radius `8`, padding `12×7` |
| Dots | EN `189:12268`; AR `189:16067` | `87×7` at `(279, 530)` EN / `(24, 530)` AR; 6 dots, `gap: 6`; active `22×7` pill radius `4` `accent/default`; inactive `7×7` radius `4` `border/strong` |
| Overlay / HUD | Open states | Open overlay `390×920`; HUD ticks `(14, 14)` `362×892` in Open states (`362×532` in Rail states) |
| Rail arrows | none | Mobile has **no** Prev/Next arrow buttons. **VERIFIED** (absence). |

- **Off-canvas hangers:** Desktop Rail1 shows products 1–4 with product 5 partly at the right edge and product 6 off-canvas; AR Desktop Rail1 mirrors this with bags partly at the left. Mobile Rail1 shows the centered first product with the next item peeking at the screen edge (EN shows a lime hoodie sliver at right; AR Rail1 places later items off physical left — see §8.4). **VERIFIED** (metadata + screenshots). **DERIVED.**
- **Layering:** scene → dim → floor fade → rail → hangers/tags → hint/arrows/dots → HUD ticks; Open states add full dark overlay and detail shell above them. **DERIVED.**
- **Open state background metadata caveat:** Open-state boards rebuild background hangers at slightly different reported bounds (`280×520` at `y=144` Desktop; `286×440` at `y=108` Mobile) versus Rail states (`288.13×524.33` at `y=84`; `292.88×444.44` at `y=48`). The visual rail/scene is intended to remain the same behind the dark overlay; verify alignment during implementation rather than baking the Open-board background bounds into the scene. **VERIFIED / DERIVED.**

### 1.3 Hint copy and styling

| Locale | Copy | Typography / styling |
| --- | --- | --- |
| EN | `DRAG THE RAIL ← → · TAP AN ITEM` (Desktop and Mobile) | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/primary`; `glass/fill #0c13229e` + `1px glass/stroke #ffffff1a`, radius `8`, padding `12×7` |
| AR | `اسحب الحبل → ← · اضغط على قطعة` (Desktop and Mobile) | Readex Pro Medium `12 / 1.5`, `text/primary`, right-aligned, `HEXP 0`; same glass shell |

## 2. Content and copy — VERIFIED

### 2.1 Product list, tags, and prices

| Slot | EN name | AR name | Price (EN `⃁` prefix / AR suffix) |
| --- | --- | --- | --- |
| No.01 — jacket | `Competition Training Jacket` | `سترة تدريب للمنافسات` | `⃁ 152.90` / `152.90 ⃁` |
| No.02 — hoodie | `2026 City Hoodie` | `هودي سيتي 2026` | `⃁ 484.32` / `484.32 ⃁` |
| No.03 — jersey set | `Custom Soccer Jersey Set` | `طقم قميص كرة قدم مخصص` | `⃁ 80.51` / `80.51 ⃁` |
| No.04 — backpack with ball holder | `Soccer Backpack with Ball Holder` | `حقيبة ظهر مع حامل كرة` | `⃁ 236.15` / `236.15 ⃁` |
| No.05 — multi-compartment backpack | `Multi-Compartment Sports Backpack` | `حقيبة رياضية متعددة الجيوب` | `⃁ 99.74` / `99.74 ⃁` |
| No.06 — boot bag | `Football Boot Bag` | `حقيبة حذاء كرة القدم` | `⃁ 74.12` / `74.12 ⃁` |

- Tags show `No.01` … `No.06` (rendered uppercase `NO.01` etc via source text/casing) above product name and price. **VERIFIED.**
- Currency glyph is `⃁` (U+20C1), rendered in Roboto Bold. EN puts the glyph first (`⃁ 152.90`); AR puts the glyph after (`152.90 ⃁`). **VERIFIED.**
- Bag names wrap to two lines on Desktop, producing taller tags (`115` vs `93`). **DERIVED.**

### 2.2 Detail overlay copy (EN / AR)

| Element | EN | AR |
| --- | --- | --- |
| Label (garments + bags) | `No.01 · OFFICIAL` … `No.06 · OFFICIAL` | `No.01 · منتج رسمي` … `No.06 · منتج رسمي` |
| Garment color label | `COLOR — Navy` (jacket initial), `COLOR — Lime` (hoodie initial), `COLOR — White` (jersey initial) | `اللون — كحلي`, `اللون — أخضر`, `اللون — أبيض` |
| Size label | `SIZE` | `المقاس` |
| Size options | `S`, `M`, `L` (default selected `M`) | `S`, `M`, `L` shown as Latin letters (default selected `M`) |
| View label | `VIEW` | `العرض` |
| View options | `Front` (selected), `Back` | `أمام` (selected), `خلف` |
| Add button | `Add to bag` + arrow after label | `أضف إلى السلة` + arrow before label (points left) |
| Bag category | `Bags & Carrying Storage` | `الحقائب ومستلزمات التخزين` |

- Garment detail states expose three color swatches: **Navy**, **Lime**, **White** (EN order physical left→right `Navy / Lime / White`; AR order mirrors to physical `White / Lime / Navy` with Navy selected at physical right). Initial selected colors: jacket Navy (`No.01`), hoodie Lime (`No.02`), jersey White (`No.03`). **VERIFIED.**
- Bag details omit color/size/view controls and show label → title → price → category → `Add to bag`. **VERIFIED.**
- `Add to bag` has **no recorded prototype interaction or destination** on any detail state. **VERIFIED** (absence).

## 3. Typography and styling — VERIFIED

### 3.1 Rail tags

| Element | EN | AR |
| --- | --- | --- |
| Tag shell | `bg/surface`, `1px border/strong`, radius `10`, padding `14×10`, column gap `3`; width `220` Desktop; right/top aligned card | same; content `align-items: flex-end`, right-aligned |
| `No.0N` | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` |
| Product name | Space Grotesk Regular `14 / 1.55`, `text/primary` | Readex Pro Regular `13 / 1.75`, `text/primary`, right-aligned, `HEXP 0` |
| Price | Space Grotesk Bold `16`, line-height `1.6`, `text/accent`; `⃁` in Roboto Bold (`wdth 100`) | Roboto Bold `16`, line-height `1.6`, `text/accent`, right-aligned; amount then `⃁` in Roboto Bold |

### 3.2 Desktop detail overlay

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Shell | `1100×620` at `(122,70)`, radius `28`, `bg/surface`, `1px border/strong`; `overflow-clip` | same, physically mirrored content |
| Stage | `520×572` at local `(23,23)`, radius `20`, `bg/raised`; garment cutout centered; label inside stage top-left (`No.0N · OFFICIAL`) | stage at local `(555,23)` (physical right); label inside stage top-right (`No.0N · منتج رسمي`) |
| Panel | local `(605,47)` `470×…`, column gap `18`; `items-start` (garments). Bags: local `(605,55)`, gap `16` | local `(23,47)` `470×…`, column gap `18`, `items-end` right-aligned; bags top `55` gap `16` |
| Close button | `48×48` at `(1198,46)` (outside shell, top-right) | `48×48` at `(98,46)` (top-left) |
| HUD ticks | `(24,24)` `1296×712` | `(24,24)` `1296×712` |
| Label (panel, bags) | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` | Readex Pro Medium `12 / 1.5`, `text/muted`, right-aligned, `HEXP 0` |
| Garment title | Unbounded Medium `36 / 1.16`, tracking `-1%`, `text/primary` | Readex Pro SemiBold `30 / 1.46`, `text/primary`, right-aligned |
| Price | Roboto Bold `34` (span) / `text/accent`; glyph first | Roboto Bold `34`, `text/accent`; amount then glyph |
| Divider | `1px` `border/default` full panel width | same |
| Color / size / view labels | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` | Readex Pro Medium `12 / 1.5`, `text/muted`, right-aligned, `HEXP 0` |
| Swatches | `44×44`, gap `12`; selected swatch shows accent ring | same; physical order mirrored (`White / Lime / Navy`) |
| Size picker | pill container `border/strong`, options `S/M/L`; selected `M` uses accent pill fill + `accent/on`; text Space Grotesk Bold `15` | same; physical `L / M / S`, selected `M` centered |
| View toggle | pill container, `Front` selected accent pill, `Back` `text/muted`; text Space Grotesk Bold `15` | `أمام` selected (physical right), `خلف` muted (physical left); Readex Pro SemiBold `15 / 1.2` |
| Add button | full-panel width, height `56`, radius `999`, `accent/default` fill, padding x `24`, gap `10`, Space Grotesk Bold `15`, `accent/on`; arrow `15×14` after text | same shell; Readex Pro SemiBold `15 / 1.2`, arrow before text |
| Bag title / price / category | Unbounded Medium `36 / 1.16`; price Roboto Bold `34`; category Space Grotesk Regular `16 / 1.6`, `text/muted`; same Add button | Readex Pro SemiBold title (right-aligned), price Roboto Bold `34` + amount then glyph, category Readex Pro Regular `... / 1.8`, `text/muted`, right-aligned; same Add button with left arrow |

### 3.3 Mobile detail overlay

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Garment shell | `342×880` at `(24,20)`, radius `24`, `bg/surface`, `1px border/strong` | same bounds/layout elements, right-aligned |
| Bag shell | `342×720` at `(24,20)`, radius `24`, same tokens | same |
| Stage | `310×372` at local `(15,15)`, radius `20`, `bg/raised`; garment cutout `300×300` at local `(5,56)` (jacket reference) | same geometry, right-aligned label (but see label overlap defect §8.3) |
| Panel | local `left:15, top:407`, width `310`; gap `14` garments / `16` bags; EN `items-start` | `items-end`, right-aligned |
| Close | `48×48` at `(310,28)` top-right | `48×48` at `(32,28)` top-left |
| HUD ticks | `(14,14)` `362×892` | `(14,14)` `362×892` |
| Label (garments) | inside stage top-left, JetBrains Mono Medium `12 / 1.4` tracking `8%` uppercase muted | inside stage top-left in source — overlaps Close (§8.3); Readex Pro Medium `12 / 1.5` |
| Label (bags) | panel first item `12px` mono | panel first item Readex Pro Medium `12 / 1.5`, right-aligned |
| Title | Unbounded Medium `22 / 1.24`, tracking `-0.5%`, `text/primary` | Readex Pro SemiBold, right-aligned (approx `20px` scale derived from detail component; exact mobile open size not independently exported — verify against `187:15523` component) |
| Price | Roboto Bold `28` (span), `text/accent`, glyph first | Roboto Bold `28`, amount then glyph, right-aligned |
| Bag category | Space Grotesk Regular `16 / 1.6`, `text/muted` | Readex Pro Regular, `text/muted`, right-aligned |
| Color/size/view labels | mono `12px` muted uppercase | Readex Pro Medium `12 / 1.5`, right-aligned |
| Swatches | `44×44` gap `12`; physical `Navy / Lime / White`, selected ring on active | physical `White / Lime / Navy` (Navy selected at physical right) |
| Size picker | pill background `bg/surface`/border, `S / M / L`, M selected center | physical `L / M / S`, M selected center |
| View toggle | `Front` selected (physical left), `Back` muted | `أمام` selected physical right, `خلف` muted physical left |
| Add button | width `310`, height `56`, radius `999`, accent fill, padding x `24`, gap `10`, Space Grotesk Bold `15`, arrow after | width `310`, same shell, Readex Pro SemiBold `15 / 1.2`, arrow before (left) |

- Garment inner stage uses a color-preview component (`Pour / lime`, garment cutout, swatches) with `Navy`/`Lime`/`White` variants; the open-state default preview corresponds to the initial selected color. **VERIFIED** (component structure / screenshot).
- Panel outer padding/height arithmetic holds: garment shell `15 + 372 + 20 = 407` top of Panel, shell height `880`; bag shell `720` with same stage/panel top. Desktop stage `23 + 572 + 25 = 620`; panel top `47`/`55`. **DERIVED.**

## 4. States, interactions, and motion — VERIFIED

### 4.1 Rail state positions

**Desktop (two positions):**

| State | EN hanger x (6 items) | AR hanger x (6 items) | Notes |
| --- | --- | --- | --- |
| Rail1 (initial) | `48, 364, 680, 996, 1312, 1628` | `1016, 700, 384, 68, −248, −564` | Shows items 1–4 plus partial 5; AR mirrored with item 1 at physical right |
| Rail3 | `−584, −268, 48, 364, 680, 996` | `1648, 1332, 1016, 700, 384, 68` | Shows items 3–6; AR mirrored |

**Mobile (six steps, 310px shift per drag):**

| State | EN centered item at `x=52` | EN hanger x pattern | AR centered item at `x=52` | AR hanger x pattern |
| --- | --- | --- | --- | --- |
| Rail1 `189:12201` / AR `189:16000` | jacket | `52, 362, 672, 982, 1292, 1602` | jacket | `52, −258, −568, −878, −1188, −1498` |
| Rail2 `189:12510` / AR `189:16309` | hoodie | `−258, 52, 362, 672, 982, 1292` | hoodie | `362, 52, −258, −568, −878, −1188` |
| Rail3 `189:12819` / AR `189:16618` | jersey | `−568, −258, 52, 362, 672, 982` | jersey | `672, 362, 52, −258, −568, −878` |
| Rail4 `189:13128` / AR `189:16927` | bag1 | `−878, −568, −258, 52, 362, 672` | bag1 | `982, 672, 362, 52, −258, −568` |
| Rail5 `189:13437` / AR `189:17236` | bag2 | `−1188, −878, −568, −258, 52, 362` | bag2 | `1292, 982, 672, 362, 52, −258` |
| Rail6 `189:13746` / AR `189:17545` | bag3 | `−1498, −1188, −878, −568, −258, 52` | bag3 | `1602, 1292, 982, 672, 362, 52` |

- Active pagination indicator is intended to track the current rail state (Dot N active at Rail N). **Source defect:** in the extracted DC, **Dot 1 remains active in every Rail2–Rail6 state in addition to Dot N** (e.g. Rail2 has Dot1 ACTIVE + Dot2 ACTIVE; Rail3 has Dot1 + Dot3; Rail6 has Dot1 + Dot6). See §8.2. **VERIFIED (DC) / OWNER DECISION.**
- In EN, the Dots container (`x=279…366, y=530…537`) overlaps the Hint chip (`x=24…335, y=507…540`) horizontally and vertically. AR places Dots at physical left (`24…111`) and Hint at physical right (`124…366`), so there is no overlap. **VERIFIED** (geometry).

### 4.2 Component-board interactions

- **Rail drag:** `Scene` and each hanger `ON_DRAG` changes state with `SMART_ANIMATE 0.6 s`, cubic-bezier `(0.22, 1, 0.36, 1)`:
  - Desktop Rail1 → Rail3 (`189:7203` → `189:7510`); Rail3 → Rail1. Prev/Next `ON_CLICK` also change to the other desktop rail state with the same transition. **VERIFIED.**
  - Mobile Rail1 → Rail2 → Rail3 → Rail4 → Rail5 → Rail6 → Rail1 on successive `ON_DRAG`; same `0.6 s` / `(0.22, 1, 0.36, 1)` Smart Animate. AR component board mirrors the same loop. **VERIFIED.**
- **Hanger click:** each hanger `ON_CLICK` changes to its matching Open detail state with `SMART_ANIMATE 0.6 s`, cubic-bezier `(0.22, 1, 0.36, 1)`: jacket→Open jacket, hoodie→Open hoodie, jersey→Open jersey, bag1→Open bag1, bag2→Open bag2, bag3→Open bag3 (EN/AR Desktop/Mobile IDs in source table). **VERIFIED.**
- **Close/overlay:** on Open detail states, both the full `Overlay` and the `Close` button have `ON_CLICK` returning to the originating Rail state with `SMART_ANIMATE 0.55 s`, cubic-bezier `(0.22, 1, 0.36, 1)` (e.g. EN Desktop garment→Rail1 `189:7203`, bag→Rail3 `189:7510`; EN Mobile bag1→Rail4 `189:13128`; same pattern in AR/Mobile). The exact originating Rail state must be restored (not always Rail1). **VERIFIED.**
- **Detail controls (within Open component boards):**
  - Color swatches `ON_CLICK` change to the matching color-variant component with `INSTANT` transition (no animation). Swatches for the non-selected colors are interactive; selected swatch shows ring. **VERIFIED.**
  - Size options `ON_CLICK` change the selected size with `SMART_ANIMATE 0.40 s`, cubic-bezier `(0.22, 1, 0.36, 1)`. **VERIFIED.**
  - View / back `ON_CLICK` switches front/back preview with `SMART_ANIMATE 0.22 s`, cubic-bezier `(0.55, 0, 0.9, 0.5)`. **VERIFIED.**
  - `Add to bag` has no interaction, destination, state change, cart feedback, or confirmation in any inspected Open state. **VERIFIED** (absence).
- **No other interactions recorded:** hint chip, dots, HUD ticks, tags themselves, and rail container have no separate click/focus/keyboard interactions in the component board beyond the hanger drag/click behavior. **VERIFIED** (absence).

### 4.3 Shop prototype vs component board (important conflict)

- In the actual **Shop prototype** screen instances:
  - Hanger `ON_CLICK` uses `NAVIGATE_TO` a separate product-detail destination rather than changing to the in-section Open overlay: EN Desktop `331:65459`, AR Desktop `331:67578`, EN Mobile `331:66777`, AR Mobile `331:68896`. **VERIFIED.**
  - Desktop `Scene`/hangers `ON_DRAG` → Rail3; `Prev`/`Next` → Rail3 state IDs. Mobile `Scene`/hangers `ON_DRAG` → Rail2 (first drag only recorded in the prototype instance). **VERIFIED.**
- The component-board Open overlays, close behavior, swatch/size/view variants, and Add-to-bag button are fully designed but **not wired to the Shop prototype hanger click**, which instead navigates away. **VERIFIED / OWNER DECISION** (§8.1).

## 5. Assets — VERIFIED source exports

Temporary Figma export names below identify originals only; they are **not** runtime URLs. Durable local files/source mapping must be recorded when assets are exported during implementation. Shop-specific exports are not yet listed in `docs/design-system-assets.md`; existing Home Locker Room assets (`docs/design-system-assets.md`, `research/home-locker-room.md`) may share the scene/hanger/product sources only after byte/visual verification.

| Export hash | Use / source state |
| --- | --- |
| `e3a57cd2f79ebc95.png` | Locker-room scene background (ED Rail1 `189:7204`, all rail states) |
| `08afc327469c6afc.svg` | Hanger hook (inside each hanger, e.g. `189:7823`) |
| `dde2e3320b0c933f.svg` | HUD corner ticks (`189:7819` / open shells) |
| `415d23bfa725cfe4.svg`, `32b47f8f7f1e367b.svg` | EN Prev / Next rail arrow icons |
| `b35a3d7369488371.svg`, `55e17be70a574227.svg` | AR Prev / Next rail arrow icons |
| `61452e0f15221bdd.svg` | EN Close icon |
| `061421e5cdc677f0.svg` | AR Mobile Close icon (other AR close variants use separate hashes; export per state) |
| `dd0e776832f1cee4.svg` / `ef8942a17189e735.svg`; `150d78fad9129035.svg` / `23b21e05b6d93174.svg`; `192ad6eea4d9f952.svg` | Button/add-to-bag arrow variants EN/AR/mobile (verify exact state mapping on export) |
| `59708d961848614e.svg`, `3fd74b564d8c70dc.svg`, `ab657ef7d22b3fc1.svg` | Swatch graphics Navy / Lime / White (plus mobile/AR variants) |
| `0ec40f9badf50d28.png` + `31beb31d192a7745.svg` | Jacket Navy front cutout/mask |
| `7e61c0a06d048ed4.png` + `7250239d9f1a3ce0.svg` | Jacket Lime front cutout/mask |
| `f359d230a0ba55ab.png` + `451b277fbe8c5023.svg` | Jacket White front cutout/mask |
| `972d118e7b8736b0.png` + `a9360b63ea8ec5d0.svg` | Jacket Navy back cutout/mask |
| `d0094558125d775c.png` + `b301d813f6b99427.svg` | Jacket Lime back cutout/mask |
| `d768679aad827b02.png` + `fbed08be6641d78a.svg` | Jacket White back cutout/mask |
| `7f4f465aba027f75.png` + `bbb6019c540b5cb5.svg` | Hoodie Lime front cutout/mask |
| `162b1b4ce61f67c9.png`, `8960af3158cd62d2.png` | Hoodie Navy front/back cutouts |
| `4898fce2af1cc21a.png`, `9242e21eb318a048.png` | Hoodie White front/back cutouts |
| `34741b05da56dd9b.png` | Hoodie Lime back cutout |
| `65be9959c3f2234d.png` + `25e0d5877c9befd5.svg` | Jersey White front cutout/mask |
| `483614a2f81e1ea8.png`, `2214a1f238947898.png` | Jersey Navy front/back cutouts |
| `726e2fdea1693f35.png`, `5fb561bc20c1d2e7.png` | Jersey Lime front/back cutouts |
| `c863713b58ffcb7b.png` | Jersey White back cutout |
| `aec18664b0c97f44.png` + `d40f7bb5d1815875.svg` | Bag1 (backpack with ball) cutout/mask |
| `59c9917344ba22f8.png` + `9cfe8d2e4d6d7abb.svg` | Bag2 (multi-compartment backpack) cutout/mask |
| `b6e971f6aa0811b9.png` + `e1cb68dd9bdb78fe.svg` | Bag3 (boot bag) cutout/mask |
| `a0532384c99d1f39.svg`, `aad27cbb7e121a33.svg`, `28bb4194653fc54c.svg` | Additional bag/detail mask variants (verify exact state on export) |

- Do not redraw, recolor, or substitute any scene, hanger, garment cutout, mask, swatch, arrow, close, or HUD asset. Use exact local exports with provenance recorded at implementation. **DERIVED / implementation rule.**

## 6. Theme behaviour — VERIFIED for captured tokens / UNVERIFIED for live parity

- Night captures dominate the scene design. Relevant tokens: `bg/page #060a12`, `bg/surface #0c1322`, `bg/raised #121b2e`, `border/strong #2c3a58`, `border/default #1c2740`, `text/primary #eef3ff`, `text/muted #8b97ae`, `text/accent #c8ff2e`, `accent/default #c8ff2e`, `accent/on #060a12`, `glass/fill #0c13229e`, `glass/stroke #ffffff1a`. Scene overlays use raw source scrims `#060a124d`, `#060a1280`, `#060a12e6`; rail gradient `#e0e5f0 → #59667a`; plank-like rail shadow `0 8px 14px #00000080`. **VERIFIED.**
- Day final UI frames exist for all four locale/viewport sections at the same geometry; structure/copy are preserved. Captured Day tokens include `bg/page #eef2f6`, `text/primary #0a1220`, `text/muted #556175`, `text/accent #3e7a00`, `border/strong #b3bfce`; `accent/default #c8ff2e` stays unchanged. **VERIFIED.**
- The scene is a dark cinematic image independent of theme, but Open shells/cards use surface/raised tokens; whether Day-theme surfaces/scrims are intended to invert over the dark scene and whether all six Open states were individually reviewed on Day are **UNVERIFIED / OWNER DECISION**. Do not add a separate theme variant. **VERIFIED** (no theme-specific open variant found).
- Live theme-switch transitions are **UNVERIFIED**; no theme animation is recorded. **VERIFIED** (absence).

## 7. Responsive and RTL behaviour — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Rail states | Two states (Rail1, Rail3) via drag / Prev–Next arrows | Six states (Rail1–Rail6) via repeated drag; no arrow buttons |
| Navigation controls | `52×52` circular Prev/Next pair at bottom-right EN / bottom-left AR | Six pagination dots (no arrows) |
| Scene geometry | `1344×760`; scene full-bleed; rail y=`110` h=`10`; hangers `288.13×524.33` step `316` y=`84` | `390×560` (Open `390×920`); scene `995×560` offset x=`−300` EN / `−395` AR; rail y=`70` h=`8`; hangers `292.88×444.44` step `310` y=`48` |
| Hanger image | garments `300×300` local `(−10,74)`; bags `250×250` local `(15,90)` | garments `290×290` local `(−2,60)`; bags `220×220` local `(33,80)` |
| Hint / dots | Hint only; no dots | Hint + dots at bottom; dots overlap hint EN geometry |
| Open detail | centered `1100×620` at `(122,70)`; radius `28`; stage `520×572` `(23,23)`; panel `470` side-by-side with stage | `342×880` garment / `342×720` bag at `(24,20)`; radius `24`; stage `310×372` `(15,15)`; panel stacked below at `top=407`, width `310` |
| Close button | `48×48` at `(1198,46)` EN / `(98,46)` AR, outside detail shell | `48×48` at `(310,28)` EN / `(32,28)` AR, overlapping top corner of shell/stage |
| Open typography | Title `36/1.16` EN / `30/1.46` AR; price `34` | Title `22/1.24` EN / Readex Pro SemiBold ~20 AR; price `28` |
| Open button | Full panel width `470`? height `56` radius `999` | Width `310`, height `56`, radius `999` |

### 7.2 RTL (AR) behaviour

- **Desktop rail:** physical mirror of EN. Hanger order reverses: jacket at physical right (`x=1016`), then hoodie, jersey, bag1, bag2, bag3 toward physical left (negative/offscreen). Hint moves to physical bottom-right (`(1038,670)`), rail arrows to physical bottom-left (`(64,652)`), close to physical top-left (`(98,46)`). Tag content right-aligned with name/price text-right; price puts amount then `⃁`. **VERIFIED.**
- **Desktop detail:** physical mirror: stage on physical right (`x=555`), panel on physical left (`x=23`, `items-end`), title/price/category right-aligned; color swatches physical `White / Lime / Navy` with selected Navy at physical right; size picker physical `L / M / S` with M centered; view toggle physical `خلف` left and `أمام` right selected; Add button arrow before text pointing left. **VERIFIED.**
- **Mobile rail:** AR state sequence mirrors EN in product order, moving items physically left→right as the rail advances: Rail1 places jacket at `x=52` with subsequent items at negative x; Rail6 places bag3 at `x=52` with earlier items at positive x. Hint sits physical bottom-right; dots sit physical bottom-left (`(24,530)`), avoiding EN's hint/dot overlap. **VERIFIED.**
- **Mobile detail:** stage/panel layout identical bounds; text right-aligned; swatches mirrored (`White / Lime / Navy`, Navy selected physical right); size picker `L / M / S` with M center; view `خلف / أمام` with أمام selected physical right; Add arrow before label pointing left. **VERIFIED.**
- **RTL source defects:** AR Mobile garment label is physically left-anchored inside the stage and collides with Close at top-left (screenshot; not mirrored to inline-start). Correct by placing the Arabic label at the physical right/inline-start inside the stage (or otherwise resolving the overlap) per project RTL invariant. **VERIFIED / OWNER DECISION.** Also AR tags assign Space Grotesk Bold to price glyph/symbol; numerals remain Latin/Roboto; keep `⃁` after amount with `<bdi>`/direction isolation. **VERIFIED.**

## 8. Open items and owner decisions

1. **Prototype route vs Open overlay conflict.** Component boards define rich in-section Open states with swatches, size/view toggles, and `Add to bag`; the Shop prototype wires every hanger click to `NAVIGATE_TO` a separate product-detail destination (`331:65459` EN D, `331:67578` AR D, `331:66777` EN M, `331:68896` AR M) instead of opening the overlay. **OWNER DECISION:** confirm whether hangers should (a) open the in-section detail overlay as designed in the component boards (recommended if implementing the Shop interactive experience shown in the board), or (b) navigate to separate product-detail pages as the prototype does, or (c) open overlay on desktop and navigate on mobile. Do not silently pick one. **UNVERIFIED** until confirmed.
2. **Mobile pagination active-dot defect.** DC for Rail2–Rail6 shows both `Dot 1` and `Dot N` as active `22×7` accent pills (e.g. `189:12510` has Dot1 ACTIVE + Dot2 ACTIVE; `189:13746` has Dot1 + Dot6). This is inconsistent with a single active step. **OWNER DECISION / implementation fix:** render only the current Rail N dot active (recommended); confirm intended mapping if drag step does not equal dot index. Also resolve EN dots overlapping hint geometry (`Dots (279,530)` vs Hint `(24,507) 311×33`) — recommend repositioning dots to a non-overlapping corner (matching AR's separated corners) rather than reproducing the overlap. **UNVERIFIED** until approved.
3. **AR Mobile garment label defect.** In AR Mobile Open states (`189:17854` etc.), the detail label inside the stage is left-anchored and sits under/overlaps the Close button at top-left; all Arabic copy must begin at physical right. **OWNER DECISION / RTL correction:** align the Arabic label to physical right inside the stage and ensure no overlap with Close (for example move label below/right of close or mirror EN's top-left placement to top-right). Confirm exact resulting position. **UNVERIFIED** until confirmed.
4. **AR Mobile Rail1 asymmetry.** EN Rail1 shows a next-item peek at physical right (hoodie sliver); AR Rail1 metadata places subsequent items fully to physical left (`hoodie x=−258`, frame width `292.88`, so a small sliver could theoretically appear at physical left) but the reference screenshot shows no visible next-item sliver at left. Confirm whether AR should show a left-edge peek (mirroring EN) or remain clean; verify drag direction affordance and initial Rail1 placement. **UNVERIFIED / OWNER DECISION.**
5. **`Add to bag` behavior.** No interaction/destination/cart feedback is recorded on the button in any Open state. **OWNER DECISION:** confirm desired behavior (open cart/drawer, inline confirmation, disabled state, etc.) and whether it is in scope; do not invent cart logic/feedback. **UNVERIFIED.**
6. **Detail control state coverage.** Color/size/view component variants exist and are wired in Open component boards; actual stock/availability, default color for each garment, whether all colors/back views are available for every size, and whether size selection updates price are not specified. **UNVERIFIED / OWNER DECISION** if needed beyond visual variants.
7. **Other inputs/accessibility.** No keyboard/focus/interaction mapping is recorded for drag/swipe rail, arrow controls, overlay dialog focus trap, Escape-to-close, or pagination dots. **OWNER DECISION / implementation requirement** using accessibility best practice and design-system focus styles, without inventing visuals. **UNVERIFIED.**
8. **Day theme over dark scene.** Day frames exist, but rail is built over a dark cinematic scene; confirm Day surface/scrim treatment across all Rail/Open states and whether any token inversion is intended. Live theme transition is **UNVERIFIED**.
9. **Scene asset reuse.** Shop assets are not yet listed/exported in `docs/design-system-assets.md`; existing `public/assets/figma/concept-2` has Home Locker Room assets (scene, hooks, jacket/hoodie/jersey PNG/masks) but their bytes/hash mapping must be verified before reuse. Do not substitute approximations. **VERIFIED** absence of Shop-specific asset records.
10. **`resetScrollPosition`/mount behavior.** Transition records include `resetScrollPosition: true` on rail-related prototype changes; whether the section should reset horizontal rail position on viewport change/theme switch is **UNVERIFIED** beyond recorded prototype values.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Shop Locker Rail. Any tablet layout is an engineering adaptation preserving the verified Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; Desktop is `1344×760` with 6 hangers step `316`; Mobile is `390×560` with 6 states step `310` and dots. Tablet should keep the same full-bleed locker scene, rail, hangers, and tag cards, scaling the scene cover/crop and hanger spacing fluidly rather than stretching the Mobile scene or shrinking the Desktop 6-hanger row into unreadable tags.
- **Rail navigation:** at tablet widths choose either a Desktop-like continuous rail with arrow controls (touch-friendly `48–52px` targets) or the Mobile-like step/snap rail with dots; show one consistent mechanism per breakpoint and support touch drag/trackpad plus keyboard. Because Figma has no tablet rail design, this is an engineering decision, not Figma-verified.
- **Hanger/tag sizing:** preserve the concept of cutout product + hook + bordered `bg/surface` tag; scale hanger/product image sizes between the `292.88×444.44` Mobile endpoint and `288.13×524.33` Desktop endpoint carefully (or keep ≈Desktop height at landscape tablet with adjusted step and 4 visible items). Keep product names readable (at least Mobile `14px` EN / `13px` AR) and prices aligned accent; do not clip wrapped bag names.
- **Open detail overlay:** adapt the Desktop side-by-side `1100×620` overlay at landscape tablet (reduce stage/panel widths proportionally while preserving 44px swatches, 56px primary button, 48px close), and the Mobile stacked `342×880` panel at portrait tablet if a 2-column detail layout cannot fit. Keep dark overlay, surface/raised tokens, radius, and focus trapping. This is engineering judgement only.
- **RTL:** mirror the rail positions and detail layout at tablet: jacket at physical right on initial desktop-like view; tags right-aligned; panel right-aligned on physical left in side-by-side detail; swatches/size/view physically mirrored as verified; Add arrow left in AR; ensure Arabic label starts at physical right and never overlaps Close. These are engineering suggestions, not Figma-verified.
- **No invented controls or styling:** do not add extra arrows/dots beyond the chosen mechanism, do not alter the dark scene, and do not invent badge colors or cart UI. These choices are engineering judgement only and must not be described as Figma-verified.
