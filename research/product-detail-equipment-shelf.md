# Concept 2 Product Detail — Equipment shelf — Verified Research Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, geometry, copy, typography, tokens, assets, states, prototype behavior, theme handling, and RTL behavior for the **Equipment shelf** section of the Product Detail page (the single “YOU MAY ALSO LIKE” shelf immediately after the Product section) in EN/AR Desktop and Mobile. It does not authorize UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop/Mobile Final UI pages `153:4`/`153:5`; Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Distinct from Shop Equipment Shelf:** this is the Product Detail shelf, a separate single-shelf composition with its own contents and behavior. See `research/shop-equipment-shelf.md` for the Shop page’s two-row six-product shelf; do not substitute Shop shelf content, reveal states, or item interactions here.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no Tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile; never describe it as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and image-fill hashes are source captures; runtime implementation must consume centralized CSS custom properties/tokens, existing local fonts, and durable local assets.

### Source frames and instances

| Locale / viewport | Final UI Night host | Equipment shelf Night | Equipment shelf Day (host) | Prototype host | Equipment shelf Prototype | Section size |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `326:12768` (`EN · Desktop · Night match (dark)`) | `326:12864` at host `(96,836)` | `326:13267` (host `326:13171`) | `331:65459` | `331:65490` at `(96,836)` | `1344×696` |
| AR Desktop | `326:13574` (`AR · Desktop · Night match (dark)`) | `326:13670` at host `(0,836)` | `326:14073` (host `326:13977`) | `331:67578` | `331:67609` at `(0,836)` | `1344×701` |
| EN Mobile | `328:16752` (`EN · Mobile · Night match (dark)`) | `328:16833` at host `(0,986)` | `328:17117` (host `328:17036`) | `331:66777` | `331:66803` at `(0,986)` | `390×478` |
| AR Mobile | `328:17320` (`AR · Mobile · Night match (dark)`) | `328:17401` at host `(0,918)` | `328:17685` (host `328:17604`) | `331:68896` | `331:68922` at `(0,918)` | `390×451` |

**VERIFIED / DERIVED:**
- The section immediately follows the Product section (`y=836` Desktop, `y=986` EN Mobile / `y=918` AR Mobile) and is followed by the CTA (`y=1532` EN Desktop, `1537` AR Desktop, `1464` EN Mobile, `1369` AR Mobile). CTA, Footer, Zone Rail, HUD, mobile top bar/scoreboard/nav spacer are shared page chrome outside this section and are researched separately.
- Final UI and Prototype sections are structurally and textually identical in all four locale/viewport combinations (zero node differences found).
- Prototype frames exist only in Night mode. Final UI provides Night and Day frames that are structurally identical (see §6).

## 1. Structure and layout — VERIFIED

### 1.1 Desktop

**EN Desktop root `326:12864`:** vertical auto layout, `gap: 40`, `padding: 110px 64px`, `align-items: flex-start`; width `1344`, height `696`, transparent over `bg/page`. Arithmetic: `110 + 90 (heading) + 40 + 346 (shelf) + 110 = 696`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Heading | `326:12865` | `(64,110)` `1216×90`; horizontal, `justify-content: space-between`, `align-items: flex-end`. |
| Heading left column | `326:12866` | `(0,0)` `636×90`; vertical, `gap: 16`, `align-items: flex-start`. Contains section label and title. |
| Section label | `326:12867` | `(0,0)` `132×17`; horizontal, `gap: 10`, `align-items: center`; dot `326:12868` `8×8`, radius `2`, `accent/default` at `x=0`; text `326:12869` at `x=18`. |
| Title | `326:12870` | `(0,33)` `636×57`; `YOU MAY ALSO LIKE`, one line. |
| Heading supporting copy | `326:12871` | `(856,46)` `360×44`; right-aligned; wraps to 2 lines; `x=856..1216` (physical right). Exact copy has double spaces around `·` (see §2). |
| Shelf 1 | `326:12872` | `(64,240)` `1216×346`; vertical, `gap: 0`, `align-items: flex-start`. Contains Items row `330` high, then plank and glow. |
| Items row | `326:12873` | `(0,0)` `1216×330`; horizontal, `gap: 24`, `padding: 0 24px`. Three items each `373.33×330` at `x=24`, `421.33`, `818.67`. |
| Item: Junior Goalkeeper Gloves | `326:12874` | `(24,0)` `373.33×330`; vertical, `gap: 14`, `align-items: center`. Physical order left→right: gloves, shin guards, socks (`326:12884`, `326:12894`). |
| Item: Youth Padded Shin Guards | `326:12884` | `(421.33,0)` `373.33×330`; same anatomy. |
| Item: Non-Slip Grip Socks | `326:12894` | `(818.67,0)` `373.33×330`; same anatomy. |
| Shelf plank | `326:12904` | `(0,330)` `1216×14`; radius `4`; linear gradient top→bottom `#33425C → #121A29`; drop shadow `(0,12)` radius `20` `#00000080`. |
| Shelf glow strip | `326:12905` | `(0,344)` `1216×2`; `accent/default`. |

**Desktop item anatomy (all items, VERIFIED):**
- Item column `gap: 14`, `align-items: center`.
- `Spot` frame `300×260` at local `(36.7,0)` (centered in the `373.33` item), `overflow: clip`/relative; no card background or border on Desktop.
- Inside Spot:
  - `Spot light` ellipse `300×160` at local `(0,−60)`, radial gradient centered (`transform [[1,0,0],[0,1,0]]`, stops `#C7FF2E2E` at `0` → `#C7FF2E00` at `1`); native gradient, no image fill.
  - Product image rectangle `220×220` at local `(40,30)`, radius `20`, image `FILL`; name nodes `Image / p-gk-gloves`, `Image / p-shin-guards`, `Image / p-grip-socks`.
- `Info` row `300×56` at local `(36.7,274)`; horizontal, `justify-content: space-between`, `align-items: flex-start`, `gap: 12`.
- `Name` stack `256` wide, vertical `gap: 4`, `align-items: flex-start`: product title `16/1.6` text/primary; price below.
- `Add` button `44×44` radius `22`, `accent/default` fill, `+` text centered in Unbounded Medium `22/1.3`, `-0.5%` tracking, `accent/on`; EN sits at `Info` local `x=256` (physical right). No separate interaction recorded.

**AR Desktop root `326:13670`:** vertical auto layout, `gap: 40`, `padding: 110px 64px`, `align-items: flex-end`; width `1344`, height `701`. Arithmetic: `110 + 94 (heading) + 40 + 347 (shelf) + 110 = 701`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Heading | `326:13671` | `(64,110)` `1216×94`; horizontal, `justify-content: space-between`, `align-items: flex-end`. Physical right title block; physical left supporting copy. |
| Heading supporting copy | `326:13672` | `(0,48)` `360×46`; Readex Pro Regular `13/1.75`, `text/muted`; **`textAlignHorizontal: LEFT` — source alignment defect** (§8.1). Physical left column. |
| Heading right/title block | `326:13673` | `(924,0)` `292×94`; vertical, `gap: 16`, `align-items: flex-end` (physical right). |
| Section label | `326:13674` | `(222,0)` `70×18`; horizontal, `justify-content: flex-end`, `gap: 10`, `align-items: center`; text `326:13675` at `x=0` `52×18` right-aligned; dot `326:13676` at `x=62` (physical right). |
| Title | `326:13677` | `(0,34)` `292×60`; `قد يعجبك أيضًا`, right-aligned, one line. |
| Shelf 1 | `326:13678` | `(64,244)` `1216×347`; vertical, `gap: 0`, `align-items: flex-end`. Items row `331` high at `y=0`; plank at `y=331`; glow at `y=345`. |
| Items row | `326:13679` | `(0,0)` `1216×331`; horizontal, `gap: 24`, `padding: 0 24px`, main-axis end. Three items `373.33×331` at physical `x=24`, `421.33`, `818.67`: physical left→right Non-Slip Grip Socks (`326:13680`), Youth Padded Shin Guards (`326:13690`), Junior Goalkeeper Gloves (`326:13700`). |
| Shelf plank | `326:13710` | `(0,331)` `1216×14`; radius `4`; linear gradient `#33425C → #121A29`; shadow `(0,12)` radius `20` `#00000080`. |
| Shelf glow strip | `326:13711` | `(0,345)` `1216×2`; `accent/default`. |

**AR Desktop item anatomy (VERIFIED):**
- Same item column (`373.33×331`, `gap: 14`, `align-items: center`); `Spot` `300×260` centered at `x=36.7`, with native spotlight `300×160` at `(0,−60)` and image `220×220` at `(40,30)` radius `20`. Same radial gradient transform/stops as EN (not shifted in source).
- `Info` row `300×57` at `y=274`; horizontal `justify-content: space-between`, `align-items: flex-start`, `gap: 12`. Physical left `Add` `44×44` at `x=0`; physical right `Name` stack at `x=44`, `256×57`, vertical `gap: 4`, `align-items: flex-end` (text right-aligned). Name titles Readex Pro Regular `15/1.8`; prices Roboto Bold `16/1.6`, right-aligned.
- Prices format amount then `⃁` (e.g. `96.00 ⃁`). No Special Price chip in AR Desktop shelf.

### 1.2 Mobile

**EN Mobile root `328:16833`:** vertical auto layout, `gap: 16`, `padding: 56px 24px`, `align-items: flex-start`; width `390`, height `478`, transparent over `bg/page`. Arithmetic: `56 + 17 (label) + 16 + 66 (title) + 16 + 251 (grid) + 56 = 478`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Section label | `328:16834` | `(24,56)` `132×17`; horizontal, `gap: 10`, `align-items: center`; dot `328:16835` `8×8`, radius `2`, `accent/default`; text `328:16836` at `x=18`. |
| Title | `328:16837` | `(24,89)` `342×66`; `YOU MAY ALSO LIKE`, 2 lines. |
| Grid | `328:16838` | `(24,171)` `342×251`; horizontal, `gap: 12`, `align-items: flex-start`. Two items `165` wide: Junior Goalkeeper Gloves `(0,0) 165×251` (`328:16839`); Youth Padded Shin Guards `(177,0) 165×251` (`328:16846`). |

- Supporting copy is omitted on Mobile. **VERIFIED** (absence).
- No spotlight, shelf plank, or glow strip on Mobile. **VERIFIED** (absence).
- Each item is a vertical column `gap: 8`, width `165`:
  - `Spot` `165×165`, `bg/surface` fill, `1px` `border/default` stroke, radius `16`, clips content. Product image fills `(0,0) 165×165` (`FILL`).
  - `Add` `36×36`, radius `18`, `accent/default` fill, absolute overlay at tile local `(119,119)` (physical bottom-right), `+` in Unbounded Medium `18/1.3`, `-0.5%`, `accent/on`.
  - Product name below tile (`y=173`), full `165` width: Space Grotesk Regular `14/1.55`, `text/primary`; 2 lines for both products (`h=44`).
  - Price below name (`y=225`): Space Grotesk Bold amount `16/1.6` with Roboto Bold `⃁` at `16/1.6`; `text/accent`.
  - Item heights: Gloves `251` (`165 + 8 + 44 + 8 + 26`); Shin Guards `251`.

**AR Mobile root `328:17401`:** vertical auto layout, `gap: 16`, `padding: 56px 24px`, `align-items: flex-end`; width `390`, height `451`. Arithmetic: `56 + 18 (label) + 16 + 36 (title) + 16 + 253 (grid) + 56 = 451`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Section label | `328:17402` | `(296,56)` `70×18`; horizontal, `justify-content: flex-end`, `gap: 10`, `align-items: center`; text `328:17403` `52×18` at `x=0` right-aligned; dot `328:17404` at `x=62` (physical right). |
| Title | `328:17405` | `(24,90)` `342×36`; `قد يعجبك أيضًا`, right-aligned, 1 line. |
| Grid | `328:17406` | `(24,142)` `342×253`; horizontal, `gap: 12`, `align-items: flex-end`; physical left→right: Precision Football Target Net `(0,0) 165×253` (`328:17407`); Portable Soccer Goal Net `(177,0) 165×230` (`328:17416`). |

- Supporting copy, spotlight, plank, and glow are absent on AR Mobile. **VERIFIED** (absence).
- Item anatomy mirrors RTL placement: column `gap: 8`, width `165`, `align-items: flex-end`; `Spot` `165×165`, `bg/surface`, `1px border/default`, radius `16`, clips content; image fills `165×165`; `Add` `36×36`, radius `18`, `accent/default`, overlays tile at local `(10,119)` → physical bottom-left; `+` Unbounded Medium `18/1.3`, tracking `-0.5%`, `accent/on`.
- Product names below tile at `y=173`, full `165` width, Readex Pro Regular `13/1.75`, `text/primary`, right-aligned: Target Net 2 lines `h=46`; Goal Net 1 line `h=23`.
- Prices right-aligned: Roboto Bold `16/1.6`, `text/accent`; Target Net at `(98,227)` `67×26` (`558.18 ⃁`), Goal Net at `(98,204)` `67×26` (`348.16 ⃁`).
- **Special Price chip on Target Net only:** `Chip` frame `328:17412` at tile-local `(73,8)` `84×34` (physical top-right of the `165` tile, `8px` inset from the tile’s right edge), radius `8`, `accent/default` fill and `1px` `accent/default` stroke, padding `7px 12px`; text `328:17413` `سعر خاص`, Readex Pro Medium `12/1.5`, `accent/on`, right-aligned. There is no chip on the Goal Net and no chip elsewhere in this section.
- Item heights: Target Net `253` (`165 + 8 + 46 + 8 + 26`); Goal Net `230` (`165 + 8 + 23 + 8 + 26`).

### 1.3 Product sets and order — VERIFIED (inconsistent across references)

| Locale / viewport | Visible products (physical order) | Geometry / flags |
| --- | --- | --- |
| EN Desktop | Junior Goalkeeper Gloves → Youth Padded Shin Guards → Non-Slip Grip Socks | 3 items at `x=24/421.33/818.67`, each `373.33×330`; all 3 complete |
| AR Desktop | Non-Slip Grip Socks → Youth Padded Shin Guards → Junior Goalkeeper Gloves | 3 items at `x=24/421.33/818.67`, each `373.33×331`; horizontal mirror of EN Desktop |
| EN Mobile | Junior Goalkeeper Gloves → Youth Padded Shin Guards | 2 items only; socks omitted; both `165×251` |
| AR Mobile | Precision Football Target Net → Portable Soccer Goal Net | 2 **different** products than Desktop/EN Mobile; Target Net has `سعر خاص` chip and is `165×253`; Goal Net `165×230` |

**VERIFIED:** the product list is not consistent across locale/viewport in the inspected frames: EN/AR Desktop show 3 accessories; EN Mobile shows 2 of those 3; AR Mobile shows 2 different training-net products with a Special Price chip. This is not a simple mirror or width-driven omission. See §8.2.

## 2. Content and copy — VERIFIED

### 2.1 Shared section copy

| Element | EN | AR |
| --- | --- | --- |
| Section label | `THE COLLECTION` | `المجموعة` |
| Title | `YOU MAY ALSO LIKE` | `قد يعجبك أيضًا` |
| Heading supporting copy (Desktop only) | `Protective & Goalkeeper Gear  ·  Home & Individual Training Equipment` (double spaces around `·`) | `معدات الحماية وحراسة المرمى  ·  معدات التدريب الفردي والمنزلي` (double spaces around `·`) |
| Special Price chip (AR Mobile Target Net only) | — | `سعر خاص` |

- Supporting copy is present on Desktop only and omitted on Mobile in both locales. **VERIFIED** (absence).
- Center dot separator is `·` (U+00B7) surrounded by two spaces in the source copy (`  ·  `); preserve exact catalog copy or confirm normalization during implementation. **VERIFIED.**

### 2.2 Product content and prices

| Logical product | EN name | AR name | Price EN | Price AR | Appears in |
| --- | --- | --- | --- | --- | --- |
| Junior goalkeeper gloves | `Junior Goalkeeper Gloves` | `قفازات حارس مرمى للصغار` | `⃁ 199.00` | `199.00 ⃁` | EN/AR Desktop; EN Mobile |
| Youth shin guards | `Youth Padded Shin Guards` | `واقيات ساق مبطنة للصغار` | `⃁ 65.00` | `65.00 ⃁` | EN/AR Desktop; EN Mobile |
| Grip socks | `Non-Slip Grip Socks` | `جوارب رياضية مانعة للانزلاق` | `⃁ 96.00` | `96.00 ⃁` | EN/AR Desktop only |
| Target net | `Precision Football Target Net` | `شبكة أهداف للتصويب الدقيق` | — | `558.18 ⃁` | AR Mobile only; `سعر خاص` chip |
| Portable goal net | `Portable Soccer Goal Net` | `مرمى كرة قدم محمول` | — | `348.16 ⃁` | AR Mobile only |

- Currency glyph is `⃁` U+20C1; EN places it before the amount, AR after the amount. **VERIFIED.**
- Prices use Western numerals in both locales. **VERIFIED.**

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, `UPPER`, `text/accent`, left | Readex Pro Medium `12 / 1.5`, `text/accent`, right-aligned |
| Title | Unbounded SemiBold `52 / 1.10`, tracking `-1.5%`, `text/primary`, one line | Readex Pro SemiBold `42 / 1.42`, `text/primary`, right-aligned, one line |
| Heading supporting copy | Space Grotesk Regular `14 / 1.55`, `text/muted`, `textAlign RIGHT`, width `360`, 2 lines | Readex Pro Regular `13 / 1.75`, `text/muted`, width `360`, 2 lines; **source `textAlign LEFT` — defect** |
| Product name | Space Grotesk Regular `16 / 1.6`, `text/primary`, left | Readex Pro Regular `15 / 1.8`, `text/primary`, right-aligned |
| Product price | Space Grotesk Bold `16 / 1.6` amount + Roboto Bold `16 / 1.6` `⃁`, `text/accent` | Roboto Bold `16 / 1.6`, `text/accent`, right-aligned, amount then `⃁` |
| Add button | `44×44` radius `22`, `accent/default`; `+` Unbounded Medium `22 / 1.3`, tracking `-0.5%`, `accent/on` | Same; sits at physical left of info row |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, `UPPER`, `text/accent` | Readex Pro Medium `12 / 1.5`, `text/accent`, right-aligned |
| Title | Unbounded SemiBold `28 / 1.18`, tracking `-0.8%`, `text/primary`, 2 lines | Readex Pro SemiBold `25 / 1.45`, `text/primary`, right-aligned, 1 line |
| Product name | Space Grotesk Regular `14 / 1.55`, `text/primary`, left | Readex Pro Regular `13 / 1.75`, `text/primary`, right-aligned |
| Product price | Space Grotesk Bold amount `16 / 1.6` + Roboto Bold `⃁` `16 / 1.6`, `text/accent` | Roboto Bold `16 / 1.6`, `text/accent`, right-aligned, amount then `⃁` |
| Special Price chip | — (not present) | Readex Pro Medium `12 / 1.5`, `accent/on`, right-aligned; shell radius `8`, padding `7×12`, `accent/default` fill + `1px` stroke |
| Add button | `36×36` radius `18`, `accent/default`; `+` Unbounded Medium `18 / 1.3`, tracking `-0.5%`, `accent/on`; overlays tile bottom-right | Same; overlays tile bottom-left |

- **Tokens consumed:** `bg/page`, `bg/surface` (`155:4`), `border/default` (`155:11`), `accent/default` (`155:13`), `accent/on` (`155:15`), `text/primary` (`155:7`), `text/muted` (`155:8`), `text/accent` (`155:10`). **VERIFIED.**
- **Raw/unbound Desktop effects and product images:** Spotlight radial gradient stops `#C7FF2E2E → #C7FF2E00`; plank linear gradient `#33425C → #121A29`; plank drop shadow `0 12px 20px #00000080`; product image fills. These are not bound to variables in the source (see §3.3 and §6). **VERIFIED.**
- **No card background/border around Desktop spots**; the rounded product image (`220×220`, radius `20`) and glow sit directly over the page background. Mobile uses bordered rounded tiles. **VERIFIED.**

### 3.3 Component styling details

- **Desktop pill/plus:** `+` text glyph, not an icon asset; button circle radius `22`; desktop Add is inline at the end of the Info row (`space-between`).
- **Mobile tile:** `bg/surface` fill, `1px` `border/default` stroke, radius `16`, clips content; image fills tile `165×165`. Add overlays inside tile at `(119,119)` EN / `(10,119)` AR.
- **Mobile chip (AR Target Net only):** `accent/default` fill and `1px` `accent/default` stroke, radius `8`, padding `7px 12px`, `84×34`; sits at tile-local `(73,8)` (physical top-right).
- No hover, focus, pressed, disabled, loading, or out-of-stock states exist for shelf items or Add buttons in the inspected data. **VERIFIED** (absence).

## 4. States and prototype interactions — VERIFIED

### 4.1 State inventory

- No Hidden/Shown, entrance-reveal, or section-level states/reactions were found for this Product Detail Equipment shelf; unlike the Shop Equipment Shelf, there are no component Hidden/Shown frames or reveal triggers recorded here. The section and items appear static in the prototype. **VERIFIED** (absence). See §8.5.
- Final UI and Prototype sections are identical structurally and in copy; the Prototype adds no item-level interactions. **VERIFIED.**

### 4.2 Recorded prototype reactions

- **None** on this section. In all four Product Detail prototype hosts, the only reactions are on the Product section’s action buttons; the Equipment shelf section root, product items, product names, images, prices, chips, and `+` Add buttons have **zero** recorded reactions. **VERIFIED** (absence).
- In particular, unlike `research/shop-equipment-shelf.md` where product items navigate to Product Detail, Product Detail shelf items are **not** linked to anything in the inspected prototype. Whether product items should navigate to another product detail or `+` should add to cart is **UNVERIFIED / OWNER DECISION** (§8.4).

## 5. Assets — VERIFIED source references

Temporary identifiers below are Figma image-fill hashes, not runtime URLs. Product images are not yet listed in `docs/design-system-assets.md`; export original bytes and record durable local paths/source IDs during implementation. Do not redraw or substitute artwork.

| Product image | Figma image-fill hash | Source nodes (Night; Day same fills) | Used in |
| --- | --- | --- | --- |
| Junior Goalkeeper Gloves | `3aeb125e849e1ff86064122e172c84093577e6a8` | `326:12877` EN Desktop; `326:13703` AR Desktop; `328:16841` EN Mobile | Desktop EN/AR; EN Mobile |
| Youth Padded Shin Guards | `98c9645ab2f574ae73d9a391f834bbdbd825cf1e` | `326:12887` EN Desktop; `326:13693` AR Desktop; `328:16848` EN Mobile | Desktop EN/AR; EN Mobile |
| Non-Slip Grip Socks | `2cab4bb6fe30df83997d1f498ca9a9c63f3ce2c2` | `326:12897` EN Desktop; `326:13683` AR Desktop | Desktop EN/AR only |
| Precision Football Target Net | `463ab63bd984baaef9ceb10c87bf8d927a39611d` | `328:17409` AR Mobile | AR Mobile only |
| Portable Soccer Goal Net | `0f86b6d157af7e301fe4a3f7e77444b0aa0bcc30` | `328:17418` AR Mobile | AR Mobile only |

- All product images use `scaleMode: FILL`, identity `imageTransform`, `scalingFactor: 0.5`; Desktop renders `220×220` radius `20` inside the `300×260` Spot; Mobile renders `165×165` filling the clipped `165×165` tile. **VERIFIED.**
- **Spotlight** is a native Figma radial-gradient ellipse (`300×160`, local `(0,−60)`) in Desktop nodes `326:12876`, `326:12886`, `326:12896` (EN) and `326:13682`, `326:13692`, `326:13702` (AR); it is not an image asset in this section. **VERIFIED.**
- **Shelf plank and glow** are native rectangles (`1216×14` radius `4`; `1216×2`), not image assets; gradient/shadow values captured in §1/§3. **VERIFIED.**
- **`+` controls and chip** are text glyphs/frames, not exported icons. **VERIFIED.**
- Existing Home Locker Room product assets (`product-jacket.png`, `product-hoodie.png`, `product-jersey.png`, etc.) are different products and must not be reused for this shelf. **VERIFIED / DERIVED.**
- Exact asset export provenance (original bytes, masks, high-resolution needs) must be verified when exporting during implementation, since only image fill hashes and source node IDs are available in this research. **VERIFIED** current evidence.

## 6. Theme behavior — VERIFIED structure / UNVERIFIED live parity

- Night and Day Equipment shelf sections are structurally and textually identical (`diffCount: 0`), with explicit variable modes: Night `VariableCollectionId:155:2 → 155:0`; Day → `155:1`. No child pins another mode. **VERIFIED.**
- Captured Night tokens: `bg/page #060A12`, `bg/surface #0C1322`, `border/default #1C2740`, `accent/default #C8FF2E`, `accent/on #060A12`, `text/primary #EEF3FF`, `text/muted #8B97AE`, `text/accent #C8FF2E`. **VERIFIED.**
- Captured Day tokens used by the same bindings: `bg/page #EEF2F6`, `bg/surface #FFFFFF`, `border/default #D3DBE5`, `accent/default #C8FF2E`, `accent/on #060A12`, `text/primary #0A1220`, `text/muted #556175`, `text/accent #3E7A00`. **VERIFIED.**
- Raw unbound values (spotlight gradient `#C7FF2E2E → #C7FF2E00`, plank gradient `#33425C → #121A29`, plank shadow `#00000080`) are identical in the Day frames because the composition has the same raw fills/effects with no mode-specific override; whether that dark plank and green glow remain the intended appearance on Day is **UNVERIFIED / OWNER DECISION** (§8.7). Product image tiles/photos are identical shared fills between Night and Day. **VERIFIED** identical fills; Day visual parity is **UNVERIFIED** by visual inspection in this research.
- Live theme transitions are **UNVERIFIED**.

## 7. Responsive and RTL behavior — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Root / spacing | `padding: 110px 64px`, `gap: 40`; heading + 1 shelf; height `696` EN / `701` AR | `padding: 56px 24px`, `gap: 16`; label → title → grid; height `478` EN / `451` AR |
| Heading supporting copy | Present, width `360`, 2 lines; EN physical right, AR physical left (alignment defect) | Omitted |
| Label/title | Label `12`; title EN `52/1.10` 1 line, AR `42/1.42` 1 line | Label `12`; title EN `28/1.18` 2 lines, AR `25/1.45` 1 line |
| Items | 3-column row, item width `373.33`, gap `24`; `Spot` `300×260` with spotlight + `220×220` radius `20` image; no tile border/background; Info row Add right/left | 2-column row of `165` tiles, gap `12`; `165×165` bordered `bg/surface` tile radius `16` with overlay Add; image fills tile; no spotlight/plank/glow |
| Add button | `44×44` radius `22`; `+` `22/1.3`; inline in Info row | `36×36` radius `18`; `+` `18/1.3`; overlay inside tile |
| Product name / price | EN `16/1.6` / `16` Bold; AR `15/1.8` / `16` Roboto Bold | EN `14/1.55` / `16` Bold + Roboto glyph; AR `13/1.75` / `16` Roboto Bold |
| Special Price chip | None in this section | Only AR Mobile Target Net, overlaid top-right of tile; none EN Mobile |
| Shelf plank / glow | Below row: plank `14` + glow `2` | Absent |
| Product set | Gloves, shin guards, socks | EN: gloves, shin guards; AR: target net, goal net |

### 7.2 RTL (AR) behavior

- **Desktop heading:** title block sits at physical right (`x=924`, `align-items: flex-end`), section label dot physically right of `المجموعة`; supporting copy sits in physical left column `x=0..360`. **VERIFIED.**
- **Source alignment defect:** AR Desktop heading supporting copy `326:13672` has `textAlignHorizontal: LEFT`, leaving Arabic copy left-aligned with the wrapped line starting at the physical left. Project RTL invariant requires Arabic copy to align at the physical right/inline-start edge (`text-align: start`), while retaining the physical-left column position and `360` width. Correct this in implementation; see §8.1. **VERIFIED / OWNER DECISION.**
- **Desktop shelf:** physical order mirrors EN: AR Row = socks (`x=24`), shin guards (`x=421.33`), gloves (`x=818.67`). Within each item, image spot remains centered; Add button moves to physical left of Info row (`x=0`); Name stack sits physical right (`x=44`, `256` wide) with right-aligned text and prices amount-then-`⃁`. **VERIFIED.**
- **Mobile heading:** label at physical right with dot right; title right-aligned. **VERIFIED.**
- **Mobile grid:** physical left→right AR = Precision Target Net (`x=0`), Portable Goal Net (`x=177`); each item `align-items: flex-end`; names/prices right-aligned; Add overlays physical bottom-left at tile local `(10,119)`; chip overlays physical top-right at tile local `(73,8)` with `8px` inset. **VERIFIED.**
- **Mobile chip placement:** AR chip sits at the physical top-right (inline-start in RTL) of the Target Net tile, while Add sits physical bottom-left; both are verified coordinates, not generic RTL assumptions. **VERIFIED.**
- **Arabic typography:** AR title/names/labels/chip use Readex Pro; prices use Roboto; `+` uses Unbounded Medium as a display glyph. No other AR font defect was verified in this section. **VERIFIED.**
- **Mixed direction:** keep price amount and `⃁` isolated so AR renders amount then glyph (`199.00 ⃁`) and EN renders glyph then amount (`⃁ 199.00`). **DERIVED.**
- **AR Mobile product-set mismatch:** AR Mobile shows different products from Desktop/EN Mobile; do not derive AR Mobile items by mirroring EN Mobile or Desktop (§8.2). **VERIFIED.**

## 8. Open items and owner decisions

1. **AR Desktop supporting-copy alignment defect (blocking RTL correction).** `326:13672` (and Day equivalent) renders Arabic `معدات الحماية وحراسة المرمى  ·  معدات التدريب الفردي والمنزلي` with `textAlignHorizontal: LEFT` inside its physical-left `360` column. Project RTL invariant requires Arabic text to begin/align at the physical right edge of its container (`text-align: start` under RTL). **OWNER DECISION / approved correction recommended:** right-align the copy within the same physical-left `360` column, keeping its two-line wrap behavior as closely as possible and verifying resulting height (`46` source). **UNVERIFIED** until approved.
2. **Product set differs across locale/viewport (blocking catalog decision).** EN/AR Desktop: gloves, shin guards, socks. EN Mobile: gloves, shin guards only (socks omitted). AR Mobile: Precision Football Target Net (`558.18 ⃁`, with `سعر خاص` chip) and Portable Soccer Goal Net (`348.16 ⃁`) — none of the Desktop products. **OWNER DECISION:** confirm the authoritative source of products (data-driven recommendation/related-product list vs static per-reference content), whether AR Mobile should show target/goal nets, and whether EN/AR Mobile/Desktop item sets should be aligned. Do not assume these differences are intentional or hard-code inconsistent catalogs without approval. **UNVERIFIED.**
3. **Special Price chip scope.** `سعر خاص` appears only on the AR Mobile Target Net. Desktop has no chip because target net is absent; EN Mobile has no chip and target net is absent. **OWNER DECISION:** confirm the sale badge source/data and whether it should appear wherever Target Net appears, and whether original/discount pricing exists (none is shown). Do not invent discount data or a struck-through price.
4. **Item and `+` button behavior in Product Detail shelf.** No reaction exists on shelf items, `+`, chip, or heading in any Product Detail prototype; the whole item does not navigate (unlike the Shop Equipment Shelf). **OWNER DECISION:** define whether item card/name/image navigates to another Product Detail screen, whether `+` adds to cart directly, both, or visual-only. Do not copy Shop item-navigation behavior without approval or invent cart/toast/persistence logic. **UNVERIFIED.**
5. **Reveal / entrance state.** This section has no Hidden/Shown frames or prototype reveal triggers. Project rules require section scroll-entry reveals once per visit honoring reduced-motion, while Shop’s shelf has a specific Shown transition. **OWNER DECISION:** confirm whether this Product Detail shelf should use the standard scroll-triggered reveal treatment or remain static, and define the hidden/initial state without creating a blank band if JS fails. **UNVERIFIED.**
6. **Mobile omission of supporting copy.** Supporting copy appears on Desktop only and is omitted on Mobile in both locales. **VERIFIED** behavior; confirm if intentional across production content (recommended: preserve verified omission unless content requirements change).
7. **Day-theme appearance of raw gradients/shadow.** Spotlight radial gradient, plank linear gradient, and plank drop shadow are raw unbound values identical in Night/Day frames. Exact appearance and contrast on the Day light background are **UNVERIFIED**, as is whether they should be theme-adapted rather than copied as raw values. **OWNER DECISION** if Day needs a different treatment; do not invent new colors/tokens silently.
8. **Interaction/accessibility states.** No hover, focus, pressed, disabled, loading, or out-of-stock states exist for shelf items/Add buttons/chips. **IMPLEMENTATION REQUIREMENT / OWNER DECISION:** implement semantic roles, keyboard activation, visible focus styling from existing DS tokens, touch-safe targets, and reduced-motion behavior. Visual hover/focus states are **UNVERIFIED.**
9. **Assets and export provenance.** Five product image fills (`3aeb125e…`, `98c9645a…`, `2cab4bb6…`, `463ab63b…`, `0f86b6d1…`) are not yet imported or listed in `docs/design-system-assets.md`. **ASSET TASK:** export original bytes, document source node IDs/durable local filenames, and verify exact responsive variants. Spotlight/plank are native gradients in this section (not SVG asset fills); confirm whether implementation uses CSS-native gradients matching the captured values or approved exported assets, never replacements. **VERIFIED** absence of local mapping.
10. **Copy spacing around separator.** Source supporting copy uses two spaces around `·` (`  ·  `). Confirm whether to preserve exact spacing or normalize to single spaces at implementation; no visual change expected beyond wrapping. **VERIFIED / minor.**
11. **Localized product names/prices source.** Arabic names/prices above are verified from the AR shelf nodes (`قفازات...`, `199.00 ⃁`, etc.) and match the same products in `research/shop-equipment-shelf.md`; AR Mobile Net prices (`558.18`, `348.16`) also match Shop. Confirm catalog ownership (static messages vs product data) before implementation; do not hard-code duplicate inconsistent lists.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No Tablet Figma design exists for the Product Detail Equipment shelf. Any tablet layout is an engineering adaptation preserving the Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; Desktop content is `1216` wide after `64px` inline padding with 3 items per row (`373.33` wide); Mobile content is `342` wide after `24px` inline padding with 2 items per row (`165` wide).
- **Layout:** preserve the section hierarchy label → title → (optional Desktop supporting copy) → product grid. At landscape tablet widths, use a 3-column row with the Desktop spotlight/plank/glow treatment scaled down and 3 items if the owner resolves the catalog to 3 (spotlight ellipse scaled proportionally, plank height `14`, glow `2`, rounded product images, Add `40–44px`). At portrait tablet widths, prefer the 2-column Mobile-style bordered `bg/surface` tiles with overlay Add (`36–44px`), or 3 tighter columns only if names remain readable. Do not stretch Mobile tiles or shrink Desktop type below readable sizes. These are engineering suggestions, not Figma-verified.
- **Catalog consistency:** wait for the owner’s catalog decision (§8.2); do not design tablet layouts against a guessed item set. If Target Net appears in any layout, attach the Special Price chip source/data per owner decision and ensure it never covers product details.
- **Typography:** scale titles fluidly between Mobile `28` EN / `25` AR and Desktop `52` EN / `42` AR using the verified font families/weights/tracking; keep product names between `14–16` EN / `13–15` AR and prices `16` Bold with `⃁` isolation. Use Readex Pro for Arabic body/labels. These are engineering suggestions, not Figma-verified.
- **RTL:** mirror desktop row order as verified; right-align Arabic title/names/prices and fix the AR Desktop supporting-copy left-alignment defect at all tablet widths (`text-align: start` within its column); place Add at inline-end/bottom-left on RTL portrait tiles; keep chip at verified inline-start/top-right for RTL if shown; keep `⃁` after amounts. Audit every breakpoint’s physical bounding boxes. These are engineering suggestions, not Figma-verified.
- **Motion:** no shelf-specific reveal exists in this reference. If the owner approves applying the project scroll-reveal rule (§8.5), use a scroll-triggered once-per-visit reveal with reduced-motion fallback; do not copy the Shop shelf’s hover/4s-delay triggers. These are engineering suggestions, not Figma-verified.
- **No invented controls or content:** do not add category tabs, ratings, wishlist icons, discount countdowns, extra products, or card hover overlays. These would be unverified additions.
