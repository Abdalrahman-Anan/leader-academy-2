# Concept 2 Home — Locker Room (Shop Preview) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, geometry, assets, states, motion, and prototype interactions for the Home Locker Room (Academy Shop preview) section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals and font names quoted below are Figma source captures; runtime implementation must consume centralized CSS custom properties/tokens and existing local font setup.

### Source frames and states

| Locale / viewport | Prototype Home | Locker Room instance on Home | Hidden state | Shown state | Final UI reference |
| --- | --- | --- | --- | --- | --- |
| EN Desktop | `184:3394` | `193:23150` at `(96, 5509)`, `1344×800` | `193:23053` (`1344×800`) | `193:23101` (`1344×800`) | `162:2` → `165:248` at `(96, 5559)`, `1344×800` |
| AR Desktop | `184:6192` | `196:26253` at `(0, 5465)`, `1344×800` | `196:26156` (`1344×800`) | `196:26204` (`1344×800`) | No AR final UI frame inspected; prototype is the reference |
| EN Mobile | `184:11344` | `196:29254` at `(0, 5878)`, `390×817` | `196:29191` (`390×817`) | `196:29222` (`390×817`) | `178:2` → `179:226` at `(0, 5878)`, `390×817` |
| AR Mobile | `184:13545` | `196:32236` at `(0, 5500)`, `390×826` | `196:32173` (`390×826`) | `196:32204` (`390×826`) | No AR final UI frame inspected; prototype is the reference |

The final UI Locker Room frames match the prototype Shown states in composition, content, and dimensions for the compared EN Desktop (`165:248` vs `193:23101`) and EN Mobile (`179:226` vs `196:29222`) pairs. **VERIFIED**.

## 1. Structure and layout — VERIFIED

The section is a full-bleed shop window scene with apparel hanging from a rail and overlaid copy/action controls.

| Locale / viewport | Root | Scene and rail | Copy block | Actions / drag chip |
| --- | --- | --- | --- | --- |
| EN Desktop | `1344×800`; left-to-right composition | Full-bleed scene image; dark scrim `760×800` at `(0,0)` gradient to the right from `#060a12f0` to transparent; rail at `(520,210)`, `790×8`, radius `4`, shadow `0 6px 12px #00000080`, gradient `#d9e0ed → #59667a`; three hangers/product tags right of copy | `(64,150)`, `470×474`, column flex, gap `22`, `items-start` | Shop button in copy column at local `(0,420)`, `207×54`; drag chip at `(1100,703)`, `180×33` |
| AR Desktop | `1344×800`; mirrored right-to-left composition | Full-bleed scene image; scrim `760×800` at `(584,0)` gradient to the left; rail at `(34,210)`, `790×8`; three hangers/product tags left of copy | `(810,150)`, `470×428`, column flex, `items-end`, gap `22`, right aligned | Shop button at local `(263,374)`, `207×54`; drag chip at `(111,703)`, `133×34` |
| EN Mobile | `390×817`; copy on top, scene below, actions at bottom | Copy `(0,0)`, `390×231`; Scene `(0,231)`, `390×460`: scene image at `(-214,0)`, `818×460`, solid overlay `#060a1259` `390×460`, rail `(0,70)`, `390×8`, gradient `#e0e5f0 → #59667a`; two hangers visible at x=`10` and `200`, `190×380` each; third off-canvas | `(0,0)`, `390×231`, padding x `24`, bottom `8`, top `56`, gap `16`, `items-start`: label `(24,56)`, title `(24,89)`, description `(24,171)` | Actions `(0,691)`, `390×126`, padding x `24`, top `16`, bottom `56`, `justify-between`; Shop button `(24,16)`, `207×54`; drag chip `(267,26.5)`, `99×33` |
| AR Mobile | `390×826`; copy on top, scene below, actions at bottom, right aligned | Copy `(0,0)`, `390×240`; Scene `(0,240)`, `390×460`; mirrored hangers at x=`190` and x=`0`, `190×380` each, y=`46` | `(0,0)`, `390×240`, padding x `24`, bottom `8`, top `56`, gap `16`, `items-end`, right aligned: label `(268,56)`, title `(24,90)`, description `(24,178)` | Actions `(0,700)`, `390×126`, padding x `24`, top `16`, bottom `56`; drag chip `(24,26)`, `100×34`; Shop button `(159,16)`, `207×54` |

- **Desktop HUD ticks:** vector inset `(28,28)`, `1288×744` in the `1344×800` section. **VERIFIED**.
- **Mobile category detail:** no category chips are rendered in either Mobile composition; only the first two hangers/products are visible in the inspected frame, while the third hanger/product is off-canvas. **VERIFIED**.
- **Desktop desktop hanger/product geometry (EN):**
  - Rail at `(520,210)`, `790×8`.
  - Jacket wrapper `(571.39,186)`, `253.53×526.10`, rotated `1.5deg`; tag at local `(25.5,360)`, `190.48×63.93`.
  - Hoodie wrapper `(835,181.81)`, `249.04×524.11`, rotated `-1deg`; tag at local `(57,360)`, `127.01×61.19`.
  - Jersey wrapper `(1075.92,186)`, `249.04×524.11`, rotated `1deg`; tag at local `(30,360)`, `181×62.13`.
  - **VERIFIED** positions and rotations from metadata.
- **Desktop hanger/product geometry (AR, reported bounds with rotations):**
  - Rail at `(34,210)`, `790×8`.
  - Jacket wrapper x≈`519`, y≈`179.72`, rotated `-1.5deg`.
  - Hoodie wrapper x≈`260`, y=`186`, rotated `1deg`.
  - Jersey wrapper x≈`19`, y≈`181.81`, rotated `-1deg`.
  - Tags are right-aligned at local `right` `25.5`, `57`, and `30`, all `top=360`; reported sizes `140.50×62.62`, `118.01×61.03`, `167×61.89` for jacket, hoodie, jersey respectively.
  - **VERIFIED** metadata bounds; x positions include rotated bounding-box reports.
- **Mobile hanger geometry:**
  - Each hanger frame is `190×380` at local `(10,46)` (EN first) and `(200,46)` (EN second), or mirrored `(190,46)` / `(0,46)` in AR.
  - Hook vector is `114×48.75` at local `(37,12)` on the hanger.
  - Product image area is `210×210`; reported placement within hanger: jacket left `-41.5`, top `38.76`; hoodie left `-36.25`, top `36.66` (EN capture).
  - Product tags: EN Mobile jacket `(9.5,300)`, `171×59`; hoodie `(38,300)`, `114×59`. AR Mobile jacket `(54.5,300)`, `126×59`; hoodie `(47,300)`, `105×59`.
  - **VERIFIED**.

## 2. Content and copy — VERIFIED

### 2.1 Shared section copy

| Element | EN | AR |
| --- | --- | --- |
| Section label | `ACADEMY SHOP` | `متجر الأكاديمية` |
| Title | `GEAR UP FOR YOUR NEXT SESSION` | `استعد لحصتك التدريبية القادمة` |
| Description | `Explore a few player favorites from our football apparel and training collection.` | `اكتشف بعض المنتجات المفضلة للاعبين من ملابس كرة القدم ومستلزمات التدريب.` |
| Shop button | `Shop all products` | `عرض كل المنتجات` |
| Drag chip (Desktop) | `DRAG THE RAIL  ←  →` | `اسحب الحبل  →  ←` |
| Drag chip (Mobile) | `DRAG ←  →` | `اسحب  →  ←` |

### 2.2 Category chips (Desktop only)

| Locale | Logical / DOM order | Captured chip geometry (EN Desktop / AR Desktop) |
| --- | --- | --- |
| EN Desktop | 1. `Apparel & Official Uniforms`; 2. `Protective & Goalkeeper Gear`; 3. `Home & Individual Training Equipment` | In `470×84` categories zone at local y=`314`: chip boxes `204×38` at `(0,0)`, `222×38` at `(212,0)`, `278×38` at `(0,46)`; flex-wrap gap `8` |
| AR Desktop | DOM order: `معدات التدريب الفردي والمنزلي`; `معدات الحماية وحراسة المرمى`; `الملابس والأطقم الرسمية` | In `470×86` categories zone at local y=`266`: reported boxes `204×39` at x=`55`, `203×39` at x=`267`, `169×39` at x=`301`, y=`47`; flex-wrap gap `8` |

- Mobile has no category chips. **VERIFIED**.

### 2.3 Products

| Product | EN name and price | AR name and price | Desktop | Mobile |
| --- | --- | --- | --- | --- |
| Jacket | `Competition Training Jacket` · `⃁ 152.90` | `سترة تدريب للمنافسات` · `152.90 ⃁` | Visible | Visible (first) |
| Hoodie | `2026 City Hoodie` · `⃁ 484.32` | `هودي سيتي 2026` · `484.32 ⃁` | Visible | Visible (second) |
| Jersey | `Custom Soccer Jersey Set` · `⃁ 80.51` | `طقم قميص كرة قدم مخصص` · `80.51 ⃁` | Visible | Off-canvas in inspected initial frame |

- Currency symbol is `⃁` (U+20C1). EN places the symbol before the amount; AR places it after the amount. **VERIFIED**.
- The currency glyph and numerals use Roboto in both locales (`Roboto Bold`/regular span depending on node); see typography notes for source inconsistencies.

## 3. Typography and component styling — VERIFIED

All quoted colors/fonts are Figma captures; use centralized tokens in implementation.

### 3.1 EN Desktop

| Element | Typography / styling |
| --- | --- |
| Section label | `ACADEMY SHOP`; `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent`; `8×8` dot `accent/default`, radius `2`, gap `8` |
| Title | `52px` Unbounded SemiBold, lh `1.1`, tracking `-1.5%`, `text/primary`; box `470×171` at local y=`39` |
| Description | `19px` Space Grotesk Regular, lh `1.6`, `text/muted`; box `470×60` |
| Category chip | `14px` Space Grotesk Regular, lh `1.55`, `text/primary`; `bg/surface` + `1px` `border/strong`; radius `8`; padding x `12`, y `7` |
| Shop button | `accent/default` fill, `accent/on` text; pill radius `999`, height `54`, padding x `26`, gap `12`; `15px` Space Grotesk Bold; arrow `15×14` after label |
| Drag chip | `12px` JetBrains Mono Medium, uppercase, tracking `8%`, `text/primary`; `glass/fill` + `glass/stroke`; radius `8`; padding x `12`, y `7` |
| Product tag shell | `bg/surface`, `1px` `border/strong`, radius `8`, padding x `12`, y `8`, gap `2` (Desktop Price tag) |
| Product name | `12px` Space Grotesk Regular, lh `1.55`, `text/primary` |
| Product price | `13px` Roboto Bold (amount/regular span in source), lh `1.55`, `text/accent`; symbol first |

### 3.2 AR Desktop

| Element | Typography / styling |
| --- | --- |
| Section label | `متجر الأكاديمية`; `12px` Readex Pro Medium, lh `1.5`, `text/accent`; accent dot on the right; `fontVariationSettings: "HEXP" 0` in source |
| Title | `42px` Readex Pro SemiBold, lh `1.42`, `text/primary`, right aligned; box `470×120` at local y=`40` |
| Description | `17px` Readex Pro Regular, lh `1.8`, `text/muted`, right aligned; box `470×62` |
| Category chip | `13px` Readex Pro Regular, lh `1.75`, `text/primary`; same shell/border/radius/padding pattern as EN; right-aligned content |
| Shop button | `15px` Readex Pro SemiBold, lh `1.2`; arrow `15×14` **before** label; `207×54`, pill radius `999`, padding x `26`, gap `12`, accent fill/on text |
| Drag chip | `12px` Readex Pro Medium, `text/primary`; `glass/fill` + `glass/stroke`, radius `8` |
| Product tag shell | Same surface/border/radius; captured AR tag sizes `140.50×62.62` / `118.01×61.03` / `167×61.89`; right-aligned |
| Product name | `12px` Space Grotesk Regular assigned in source to Arabic product names; lh `1.55`, `text/primary` |
| Product price | `13px` Roboto Bold, `text/accent`; amount followed by `⃁` |

### 3.3 EN Mobile

| Element | Typography / styling |
| --- | --- |
| Section label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, accent; dot `8×8` radius `2` |
| Title | `28px` Unbounded SemiBold, lh `1.18`, tracking `-0.8%`, primary; box `342×66` at `(24,89)` |
| Description | `16px` Space Grotesk Regular, lh `1.6`, muted; box `342×52` at `(24,171)` |
| Shop button | Same primary pill: height `54`, padding x `26`, gap `12`, `accent/default`/`accent/on`; `15px` Space Grotesk Bold; arrow `15×14` after label |
| Drag chip | `12px` JetBrains Mono Medium; glass tokens, radius `8` |
| Product tag | Mobile Tag padding x `10`, y `8`, gap `2`; shell `bg/surface`, `1px` `border/strong`, radius `8`; name `11px` Space Grotesk Regular lh `1.55` primary; price `14px` Roboto Bold accent with `⃁` first |

### 3.4 AR Mobile

| Element | Typography / styling |
| --- | --- |
| Section label | `12px` Readex Pro Medium (`HEXP 0`), `text/accent`, dot on right |
| Title | `25px` Readex Pro SemiBold, lh `1.45`, `text/primary`; box `342×72` at `(24,90)` in the right-aligned Copy block |
| Description | `15px` Readex Pro Regular, lh `1.8`, muted; box `342×54` at `(24,178)` |
| Shop button | Pill height `54`, padding x `26`, gap `12`, accent fill/on text; `15px` Readex Pro SemiBold lh `1.2`; arrow before label; button right-aligned in actions |
| Drag chip | `12px` Readex Pro Medium; glass tokens, radius `8` |
| Product tag | Mobile Tag padding x `10`, y `8`, gap `2`; name `11px` Space Grotesk Regular assigned in source; price `14px` Roboto Bold accent with amount before `⃁` |

## 4. Assets — VERIFIED source exports

These are temporary Figma export file names used to identify originals. They are **not** runtime URLs. Local file names and source node mapping must be recorded when assets are exported during implementation.

| Figma export file | Use |
| --- | --- |
| `e3a57cd2f79ebc95.png` | Locker Room scene image |
| `0ec40f9badf50d28.png` | Jacket product cutout image |
| `7f4f465aba027f75.png` | Hoodie product cutout image |
| `65be9959c3f2234d.png` | Jersey product cutout image |
| `23032166150aef18.svg` | Desktop product tag string/mask source |
| `7d58df3aa7ceffd5.svg` | Desktop hanger |
| `3a080e0c1825b189.svg` | Desktop product mask — jacket |
| `b3f85d855f163c2d.svg` | Desktop product mask — hoodie |
| `9e1f01b5846d558f.svg` | Desktop product mask — jersey |
| `7c77f228867a6752.svg` | Mobile hanger hook vector |
| `dd9ac3afb191f540.svg`, `2507e8942d293a66.svg` | EN Mobile product masks (jacket, hoodie) |
| `dd0e776832f1cee4.svg` | EN button arrow (`15×14`); AR source uses separate mirrored arrow asset |
| `d53025d674a71dea.svg` | Locker Room HUD ticks |

- Reuse existing Concept 2 local arrow/scene assets only after verifying the exported bytes match; do not recolor or redraw original icons/masks. **DERIVED / implementation check**.

## 5. States and motion — VERIFIED

### 5.1 Hidden vs Shown

- **Desktop Hidden:** hangers and overlay copy sit `48px` lower than Shown and hangers are `opacity-0`; Shop copy top is `198` (vs `150`), bottom drag chip top is `751` (vs `703`), hanger tops are `234` vs `186` (jacket) and `229.81` vs `181.81` (hoodie), etc. EN Desktop capture; the AR Desktop mirror has the same state structure. **VERIFIED / DERIVED mirror**.
- **Mobile Hidden:** Copy, Scene, and Actions are all `opacity-0`; no positional shift is recorded. **VERIFIED**.

### 5.2 Reveal transition

- **EN Desktop / AR Desktop root:** `MOUSE_ENTER` and `AFTER_DELAY` `4 s` both trigger `CHANGE_TO` the Shown state; Smart Animate `0.90 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true`. **VERIFIED**.
- **EN Mobile / AR Mobile root:** `AFTER_DELAY` `0.35 s` triggers `CHANGE_TO` the Shown state; Smart Animate `0.90 s`, same cubic-bezier and `resetScrollPosition: true`; no `MOUSE_ENTER` trigger is present. **VERIFIED**.

## 6. Interactions — VERIFIED

| Control | Locale / viewport | Action | Destination | Transition |
| --- | --- | --- | --- | --- |
| Button / `Shop all products` / `عرض كل المنتجات` | EN Desktop | `ON_CLICK` → `NAVIGATE_TO` | Shop `184:5209` | `PUSH` `LEFT`, `0.70 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `matchLayers: true`, `resetScrollPosition: true` |
| Same | AR Desktop | Same | Shop `184:8007` | `PUSH` `RIGHT`, same timing/easing/flags |
| Same | EN Mobile | Same | Shop `184:12830` | `PUSH` `LEFT`, same timing/easing/flags |
| Same | AR Mobile | Same | Shop `184:15042` | `PUSH` `RIGHT`, same timing/easing/flags |
| Drag chip | All four | No `ON_DRAG`, `ON_CLICK`, carousel, or scroll interaction record found on the Locker Room root, rail, hangers, or drag chip | — | — |

- The drag chip is a visual affordance only in the inspected prototype data. No `ON_DRAG` interaction, scroll-bind, snap, active-product state, or keyboard behavior is recorded. **UNVERIFIED**.
- The third desktop hanger/product is visible on Desktop; on Mobile only two are visible and the third lies off-canvas. Whether Mobile is horizontally scrollable/draggable, and how the rail responds if it is, is **UNVERIFIED**.
- The prototype button destination is the Shop screen frame; production route behavior beyond the prototype is **UNVERIFIED** (see prototype map).

## 7. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| Reveal trigger vs project scroll-entry rule | **OWNER DECISION** | Figma uses Desktop `MOUSE_ENTER` plus `4 s` timer, and Mobile `0.35 s` after load. Project rules require section entrance animations to trigger when scrolling reaches the section, once per visit, honoring reduced-motion. Recommended implementation: scroll-entry once per visit with reduced-motion final state, consistent with existing Home reveals; confirm before coding. |
| Rail drag/carousel behavior | **OWNER DECISION / UNVERIFIED** | Drag chip says `DRAG THE RAIL` / `اسحب الحبل`, but no prototype drag/click/scroll interaction exists. Decide native horizontal scroll, snap/drag rail, product focus, and keyboard support. Do not assume the third product must be reachable by drag without approval. |
| Mobile third product visibility | **OWNER DECISION** | Source places two hangers in view and the third off-canvas. Confirm whether the intended mobile experience is a horizontally scrollable rail or a two-product preview only. |
| Source font assignments for Arabic tag names | **OWNER DECISION / implementation check** | AR Desktop and AR Mobile product names are assigned `Space Grotesk Regular`, which is an English-first family; AR Desktop label/price use Readex Pro and Roboto. Decide whether to preserve source assignment or normalize Arabic tag typography to Readex Pro after visual review. |
| AR price glyph/source typography | **VERIFIED source / implementation check** | AR captures use Roboto Bold for the `⃁` glyph and amounts; symbol appears after the amount. Verify U+20C1 rendering with the project's font subset. |
| Card/tag variant names | **VERIFIED source** | Desktop tag shell captured as `Price tag` (padding x `12`, y `8`); Mobile tag captured as `Tag` (padding x `10`, y `8`). Keep the responsive difference. |
| Day theme values | **UNVERIFIED** | Inspected Locker Room frames are Night/default media captures (always-dark scene). Day-theme token overrides are not separately inspected; map through approved design-system tokens. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering must adapt Desktop and Mobile intentionally; do not label Tablet as Figma-verified. |
| Local asset mapping | **UNVERIFIED / implementation pending** | Temporary Figma export identifiers are recorded above. Exact local file names, source node IDs, and responsive asset variants must be documented when exporting during implementation. |
