# Concept 2 Shop — Equipment Shelf — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, product grid, geometry, copy, typography, tokens, assets, Hidden/Shown reveal states, and prototype interactions for the **Shop Equipment Shelf** (two illuminated shelf rows of six training/goalkeeper products) in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop/Mobile Final UI pages `153:4`/`153:5`; component board frames below; Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma export hashes are source captures; runtime implementation must consume centralized CSS custom properties/tokens, existing local fonts, and durable local assets.

### Source frames and component states

| Locale / viewport | Component board | Hidden state | Shown state | Prototype Shop instance | Final UI section (Night / Day) |
| --- | --- | --- | --- | --- | --- |
| EN Desktop | `198:31498` | `198:31342` (`1344×1119`) | `198:31420` (`1344×1119`) | `198:31499` | `175:761` / `183:5064` at `(96,1106)` `1344×1119` |
| AR Desktop | `199:28076` | `199:27920` (`1344×1126`) | `199:27998` (`1344×1126`) | `199:28077` | `176:2756` / `183:6553` at `(0,1111)` `1344×1126` |
| EN Mobile | `199:31973` | `199:31873` (`390×1020`) | `199:31923` (`390×1020`) | `199:31974` | `182:755` / `183:8315` at `(0,897)` `390×1020` |
| AR Mobile | `199:35853` | `199:35753` (`390×951`) | `199:35803` (`390×951`) | `199:35854` | `182:4233` / `183:9948` at `(0,898)` `390×951` |

- **Prototype section order (VERIFIED):** Hero → Filter → Locker rail → Equipment shelf → CTA → Footer. The section starts immediately after the Locker rail (`EN Desktop y=1106`; `AR Desktop y=1111`; `EN Mobile y=897`; `AR Mobile y=898`).
- **Desktop RTL placement (DERIVED):** AR Desktop sections occupy `x=0…1344` inside the `1440` frame, mirroring EN's `x=96…1440`.

## 1. Structure and layout — VERIFIED

### 1.1 Desktop Shown state (`1344×1119` EN / `1344×1126` AR)

**EN Desktop root `198:31420`:** column, `gap: 40`, `align-items: flex-start`, `padding: 110px 64px`, width `1344`, transparent over `bg/page`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Heading | `198:31421` | `(64,110)` `1216×90`; row, `align-items: flex-end`, `justify-content: space-between` |
| Heading left column | `198:31422` | column, `gap: 16`, `align-items: flex-start` |
| Section label | `198:31425` + dot `198:31424` | dot `8×8` radius `2` `accent/default`, `gap: 10`; text `THE COLLECTION`; `text/accent` |
| Title | `198:31426` | `FIND YOUR NEXT FAVORITE`, `52/1.1`, tracking `-1.5%`, `text/primary`, one line |
| Heading right copy | `198:31427` | width `360`, `text-right`, Space Grotesk Regular `14/1.55`, `text/muted`; `Protective & Goalkeeper Gear · Home & Individual Training Equipment` (wraps to 2 lines) |
| Shelf 1 | `198:31428` | `(64,240)` `1216×346`; column; Items row `x:24`, `gap: 24`; 3 items each `373.33` wide at x `24 / 421.33 / 818.67`, height `330`; then Plank `14` + Glow `2` |
| Shelf 1 items | `198:31430`, `198:31440`, `198:31450` | junior goalkeeper gloves; youth padded shin guards; non-slip grip socks |
| Shelf 2 | `198:31462` | `(64,626)` `1216×383`; same row geometry; items height `330` except Target Net `367` (Special Price chip adds height below price); then Plank `14` + Glow `2` |
| Shelf 2 items | `198:31464`, `198:31474`, `198:31484` | agility ladder; portable soccer goal net; precision football target net |
| Plank | `198:31460` / `198:31478` region | full shelf width, height `14`, radius `4`, vertical gradient top `#33425c` → bottom `#121a29`, shadow `0 12px 20px #00000080` |
| Glow strip | `198:31461` / `198:31479` region | full shelf width, height `2`, fill `accent/default` |

- **Shelf vertical arithmetic (DERIVED):** Shelf 1 `330 + 14 + 2 = 346`; Shelf 2 `367 + 14 + 2 = 383`; total `110 + 90 + 40 + 346 + 40 + 383 + 110 = 1119`. The Target Net item is taller solely because its name stack includes the Special Price chip beneath the price; the other two items in Row 2 align to top at height `330`, leaving negative space under their info block while Row 2 height is driven by the tallest item (`367`). **VERIFIED / DERIVED.**
- **Desktop item anatomy (all six):**
  - Item column `gap: 14`, `align-items: center`.
  - Spot `300×260`, `overflow: clip`, relative.
  - Spotlight glow SVG `300×160` at local `left: 0; top: −60px` (Desktop only).
  - Product image `220×220` at local `left: 40; top: 30`, radius `20` (rounded tile).
  - Info row width `300`, `align-items: flex-start`, `justify-content: space-between`.
  - Name stack `flex: 1`, column `gap: 4`, `align-items: flex-start`: product name → price → optional `SPECIAL PRICE` chip.
  - Add button `44×44`, radius `22`, `accent/default` fill, `+` centered in Unbounded Medium `22 / 1.3`, tracking `-0.5%`, `accent/on` (positioned at inline-end of Info row).
- **Product tile styling (Desktop):** product image corners are rounded by the image radius `20`; the Spotlight glow is an exported SVG behind/above the image inside the clipped spot. There is no card background/border around desktop spots in the source; the rounded image sits directly on `bg/page` (screenshot shows square rounded tiles with soft green top glow). **VERIFIED.**
- **Special Price chip (EN Desktop):** `198:31492`, `bg accent/default`, `1px solid accent/default`, radius `8`, padding `12×7`, JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `accent/on`; text `SPECIAL PRICE`. Sits inside the Target Net name stack under the price (screenshot). **VERIFIED.**

**AR Desktop root `199:27998`:** column, `gap: 40`, `align-items: flex-end`, `padding: 110px 64px`, width `1344`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Heading | `199:27999` | `(64,110)` `1216×94`; row, `align-items: flex-end`, `justify-content: space-between`; left copy (physical left) and right title block (physical right) |
| Heading right/title column | `199:28001` | column, `gap: 16`, `align-items: flex-end` |
| Section label | `199:28002` / text `199:28003`, dot physically right | `المجموعة`, Readex Pro Medium `12/1.5`, `text/accent`, right-aligned, `HEXP 0`; dot `8×8` radius `2` `accent/default` physically at inline-start/right |
| Title | `199:28005` | `اعثر على منتجك المفضّل`, Readex Pro SemiBold `42/1.42`, `text/primary`, right-aligned, width `~473`, height `60` |
| Heading left copy | `199:27922` | physical left, width `360`, Readex Pro Regular `13/1.75`, `text/muted`, `HEXP 0`; copy `معدات الحماية وحراسة المرمى · معدات التدريب الفردي والمنزلي` (wraps 2 lines). **Source alignment defect:** rendered left-aligned in its `360` column despite being Arabic (§8.2). |
| Shelf 1 | `199:28006` | `(64,244)` `1216×347`; items `height 331`; 3 items at x `24 / 421.33 / 818.67`; physical left→right: `Non-Slip Grip Socks`, `Youth Padded Shin Guards`, `Junior Goalkeeper Gloves` |
| Shelf 2 | `199:28042` region | `height 369`; physical left→right: `Precision Football Target Net` (with chip), `Portable Soccer Goal Net`, `Speed & Footwork Agility Ladder` |
| Plank | `199:28038` | full width, height `14`, radius `4`, gradient `#33425c → #121a29`, shadow `0 12px 20px #00000080` |
| Glow strip | `199:28039` | full width, height `2`, `accent/default` |

- **AR Desktop physical mirror (VERIFIED):** EN Row 1 `gloves / shin guards / socks` mirrors to AR Row 1 `socks / shin guards / gloves`; EN Row 2 `ladder / goal net / target net` mirrors to AR Row 2 `target net / goal net / ladder`. **DERIVED.**
- **AR Desktop item details:** item column still `align-items: center`; Spot spotlight is anchored on its physical right side (`right-0`), image at local `right: 40; top: 30` `220×220` radius `20`; Info row remains `justify-content: space-between` under RTL so Add button lands on physical left and Name stack on physical right; per-item Name `align-items: flex-end` and text right-aligned. Names use Readex Pro Regular `15 / 1.8`; prices Roboto Bold `16/1.6`, format amount then `⃁`; Add button `44×44` radius `22` accent with `+` Unbounded Medium `22/1.3`. **VERIFIED.**
- **AR Special Price chip:** `199:28052`, `SPECIAL PRICE` → `سعر خاص`; alignment `items-end justify-end`, right-aligned, Readex Pro Medium `12/1.5`, `accent/on`, background/border/radius/padding same as EN. **VERIFIED.**

### 1.2 Mobile Shown state (`390×1020` EN / `390×951` AR)

**EN Mobile root `199:31923`:** column, `gap: 16`, `align-items: flex-start`, `padding: 56px 24px`, width `390`, transparent over `bg/page`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Section label | `199:31924` with dot `199:31925` | `(24,56)`; dot `8×8` radius `2` `accent/default`, `gap: 10`; `THE COLLECTION`, JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, `text/accent` |
| Title | `199:31927` | `(24,89)` `342×66`; Unbounded SemiBold `28/1.18`, tracking `-0.8%`, `text/primary`; wraps to 2 lines (`FIND YOUR NEXT` / `FAVORITE`) |
| Grid | `199:31928` | `(24,171)` `342×793`; `flex-wrap`, row-gap `20`, column-gap `12`, `align-items: flex-start`; 6 items `165` wide each |
| Item geometry | `199:31929` etc. | EN physical order: Row 1 gloves `(0,0)` + shin guards `(177,0)`; Row 2 socks `(0,271)` + agility ladder `(177,271)`; Row 3 portable goal net `(0,542)` + precision target net `(177,542)`; item heights `251`, `251`, `229`, `251`, `251`, `251` |
| Mobile spot | inside each item | `165×165`, `bg/surface`, `1px border/default`, radius `16`, `overflow: clip`; image absolute `left: −1px; top: −1px; 165×165` (`object-cover`); Add `36×36` radius `18` accent fill absolute `left: 118; top: 118` (bottom-right of tile), `+` Unbounded Medium `18/1.3`, tracking `-0.5%`, `accent/on` |
| Mobile info | below spot | name full `165` width, Space Grotesk Regular `14/1.55`, `text/primary`; price full width, Space Grotesk Bold `16/1.6`, `text/accent` with `⃁` Roboto Bold; column `gap: 8`; item heights vary with text wrap |
| Special Price chip | `199:31970` | on Target Net: absolute `left: 7px; top: 7px` inside image tile, `bg accent/default`, `1px accent/default`, radius `8`, padding `12×7`, JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, `accent/on`, text `SPECIAL PRICE`; overlays image top-left |
| Omitted desktop elements | — | **No** spotlight SVG, **no** shelf plank, **no** glow strip on Mobile; each product tile carries its own rounded surface/border instead. **VERIFIED** (absence). |

**AR Mobile root `199:35803`:** column, `gap: 16`, `align-items: flex-end`, `padding: 56px 24px`, width `390`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Section label | `199:35804` / text `199:35805`, dot `199:35806` | `(296,56)` `70×18`; `justify-content: flex-end`; text `المجموعة`, Readex Pro Medium `12/1.5`, `text/accent`, right-aligned, `HEXP 0`; dot physically right of text |
| Title | `199:35807` | `(24,90)` `342×36`; `اعثر على منتجك المفضّل`, Readex Pro SemiBold `25/1.45`, `text/primary`, right-aligned, `HEXP 0`, one line |
| Grid | `199:35808` | `(24,142)` `342×753`; flex-wrap, row-gap `20`, column-gap `12`, `align-items: flex-start`, `justify-content: flex-end`; items `165` wide, column `gap: 8`, `align-items: flex-end` |
| Physical order | `199:35809`, `199:35818`, `199:35825`, `199:35832`, `199:35839`, `199:35846` | DOM order: target net, portable goal net, agility ladder, socks, shin guards, gloves. Physical layout: Row 1 target net `(x=0,y=0)` left + portable goal net `(x=177,y=0)` right; Row 2 agility ladder left + socks right; Row 3 shin guards left + gloves right (visual 180° reversal of EN grid, matching reversed DOM order) |
| Mobile spot | inside each item | `165×165`, `bg/surface`, `1px border/default`, radius `16`, `overflow: clip`; image absolute `right: −1px; top: −1px; 165×165`; Add `36×36` radius `18` accent fill absolute `right: 118; top: 118` → visually bottom-**left** of tile, `+` Unbounded Medium `18/1.3`, `accent/on` |
| Mobile info | below spot | name Readex Pro Regular `13/1.75`, `text/primary`, right-aligned, full `165`; price Roboto Bold `16/1.6`, `text/accent`, right-aligned, amount then `⃁`; column `gap: 8`, `items-end` |
| Special Price chip | `199:35815` on target net | absolute `right: 7px; top: 7px` → visually top-left of tile; `bg accent/default`, `1px accent/default`, radius `8`, padding `12×7`, Readex Pro Medium `12/1.5`, right-aligned, `accent/on`, text `سعر خاص` |
| Omitted desktop elements | — | No spotlight SVG, no plank, no glow strip on Mobile AR either. **VERIFIED** (absence). |

- **AR Mobile grid mirroring caveat (VERIFIED metadata + screenshot):** AR mobile DOM order is the exact reverse of EN DOM (`target, goal, ladder, socks, shin, gloves`), and the visual grid places those at physical left/right columns as listed. Confirm intended spatial sequence during implementation using the screenshot; do not derive AR positions by naive flex RTL assumptions. **DERIVED.**

## 2. Content and copy — VERIFIED

### 2.1 Shared section copy

| Element | EN | AR |
| --- | --- | --- |
| Section label | `THE COLLECTION` | `المجموعة` |
| Title | `FIND YOUR NEXT FAVORITE` | `اعثر على منتجك المفضّل` |
| Heading supporting copy (Desktop only) | `Protective & Goalkeeper Gear · Home & Individual Training Equipment` | `معدات الحماية وحراسة المرمى · معدات التدريب الفردي والمنزلي` |
| Special price chip | `SPECIAL PRICE` | `سعر خاص` |

- Supporting copy is rendered only on Desktop; Mobile omits it. **VERIFIED** (absence).
- Center dot separator in supporting copy is `·` (U+00B7) with spaces. **VERIFIED.**

### 2.2 Product content and order

| Logical product | EN name | AR name | Price EN / AR | Flags |
| --- | --- | --- | --- | --- |
| Junior goalkeeper gloves | `Junior Goalkeeper Gloves` | `قفازات حارس مرمى للصغار` | `⃁ 199.00` / `199.00 ⃁` | — |
| Youth shin guards | `Youth Padded Shin Guards` | `واقيات ساق مبطنة للصغار` | `⃁ 65.00` / `65.00 ⃁` | — |
| Grip socks | `Non-Slip Grip Socks` | `جوارب رياضية مانعة للانزلاق` | `⃁ 96.00` / `96.00 ⃁` | — |
| Agility ladder | `Speed & Footwork Agility Ladder` | `سلّم السرعة ورشاقة القدمين` | `⃁ 146.06` / `146.06 ⃁` | — |
| Portable goal net | `Portable Soccer Goal Net` | `مرمى كرة قدم محمول` | `⃁ 348.16` / `348.16 ⃁` | — |
| Target net | `Precision Football Target Net` | `شبكة أهداف للتصويب الدقيق` | `⃁ 558.18` / `558.18 ⃁` | `SPECIAL PRICE` / `سعر خاص` |

- Currency glyph is `⃁` (U+20C1), rendered in Roboto Bold; EN places it before the amount, AR after the amount. **VERIFIED.**
- **Desktop order:** EN Shelf 1 = gloves → shin guards → socks, Shelf 2 = agility ladder → goal net → target net; AR Shelf 1 = socks → shin guards → gloves, Shelf 2 = target net → goal net → ladder. **VERIFIED.**
- **Mobile order:** EN physical rows = gloves + shin guards; socks + agility ladder; portable goal net + target net. AR physical rows = target net + portable goal net; agility ladder + socks; shin guards + gloves. **VERIFIED** (metadata + screenshot).
- Only the Target Net has the Special Price chip in both locales and both viewports. **VERIFIED.**

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12 / 1.5`, `text/accent`, right-aligned, `HEXP 0` |
| Title | Unbounded SemiBold `52 / 1.1`, tracking `-1.5%`, `text/primary` | Readex Pro SemiBold `42 / 1.42`, `text/primary`, right-aligned |
| Heading supporting copy | Space Grotesk Regular `14 / 1.55`, `text/muted`, `text-right`, width `360` | Readex Pro Regular `13 / 1.75`, `text/muted`, `HEXP 0`, width `360`; **assigned left alignment in source — defect** |
| Product name | Space Grotesk Regular `16 / 1.6`, `text/primary` | Readex Pro Regular `15 / 1.8`, `text/primary`, right-aligned, `HEXP 0` |
| Product price | Space Grotesk Bold `16`, line-height `1.6`, `text/accent`; glyph `⃁` in Roboto Bold (`wdth 100`) | Roboto Bold `16`, line-height `1.6`, `text/accent`, right-aligned; amount then `⃁` |
| Special Price chip | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `accent/on`; fill/border `accent/default`, radius `8`, padding `12×7` | Readex Pro Medium `12 / 1.5`, right-aligned, `accent/on`; same shell |
| Add button | `44×44` radius `22` accent fill; `+` Unbounded Medium `22 / 1.3`, tracking `-0.5%`, `accent/on` | same; button sits at physical left of info row |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12 / 1.5`, `text/accent`, right-aligned, `HEXP 0` |
| Title | Unbounded SemiBold `28 / 1.18`, tracking `-0.8%`, `text/primary`, 2 lines | Readex Pro SemiBold `25 / 1.45`, `text/primary`, right-aligned, 1 line |
| Product name | Space Grotesk Regular `14 / 1.55`, `text/primary` | Readex Pro Regular `13 / 1.75`, `text/primary`, right-aligned, `HEXP 0` |
| Product price | Space Grotesk Bold `16 / 1.6`, `text/accent`; glyph `⃁` Roboto Bold | Roboto Bold `16 / 1.6`, `text/accent`, right-aligned; amount then `⃁` |
| Special Price chip | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `accent/on`; accent fill/border, radius `8`, padding `12×7` | Readex Pro Medium `12 / 1.5`, right-aligned, `accent/on`; same shell |
| Add button | `36×36` radius `18`, accent fill; `+` Unbounded Medium `18 / 1.3`, tracking `-0.5%`, `accent/on`; overlays bottom-right of tile | same; overlays bottom-left of tile |

- Colors/tokens consumed: `bg/page`, `bg/surface`, `border/default`, `accent/default`, `accent/on`, `text/primary`, `text/muted`, `text/accent`; Desktop plank gradient uses raw source stops `#33425c → #121a29` and shadow `0 12px 20px #00000080`. No new named tokens should be invented beyond those captured in the design system/theme. **VERIFIED.**
- Unbounded is correctly used only for EN titles and the `+` glyphs; AR titles/names use Readex Pro. The `+` symbol is a display glyph, not Arabic copy. **VERIFIED.**
- **AR Mobile grid layout/alignment check:** titles, names, prices, chip text are right-aligned; item columns `items-end`; Add button and image anchored to the physical bottom-left/top-left via RTL logical `right` offsets, visually mirroring EN. **VERIFIED** (screenshot + metadata).

## 4. States, reveal motion, and prototype interactions — VERIFIED

### 4.1 Hidden vs Shown

| Locale / viewport | Hidden job | Hidden state | Shown state | State difference |
| --- | --- | --- | --- | --- |
| EN Desktop | `198:31342` | `pt: 166`, `px: 64`, `pb: 54`, column `gap: 40`, `items-start`; heading/shelves `opacity: 0` | `198:31420`: `py: 110`, `px: 64`, gap `40` | Entire content shifted **+56px down** and `opacity 0`; root height unchanged (`1119`) |
| AR Desktop | `199:27920` | `pt: 166`, `px: 64`, `pb: 54`, `items-end`; heading/shelves `opacity: 0` | `199:27998`: `py: 110`, `px: 64`, `items-end` | +56px down, `opacity 0`; height `1126` |
| EN Mobile | `199:31873` | `pt: 112`, `px: 24`, `pb: 0`, column `gap: 16`, `items-start`; label/title/grid `opacity: 0` | `199:31923`: `py: 56`, `px: 24`, gap `16` | +56px down, `opacity 0`; height `1020` |
| AR Mobile | `199:35753` | `pt: 112`, `px: 24`, `pb: 0`, column `gap: 16`, `items-end`/`justify-content: flex-end`; label/title/grid `opacity: 0` | `199:35803`: `py: 56`, `px: 24`, gap `16` | +56px down, `opacity 0`; height `951` |

- Hidden state reserves the same total section height by trading `56px` of bottom padding (Desktop) / no bottom padding (Mobile) for the `+56px` top offset; no layout collapse occurs when transitioning to Shown. **DERIVED from verified padding arithmetic.**
- Hidden states are opacity-zero placeholders, not separate content/coming-soon variants. **VERIFIED.**

### 4.2 Reveal transition and triggers

- **Transition:** `CHANGE_TO` Shown uses `SMART_ANIMATE`, duration `0.9 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true` (all four locale/viewport instances). **VERIFIED.**
- **Desktop trigger:** prototype instances `198:31499` (EN) and `199:28077` (AR): `MOUSE_ENTER` (delay `0`) **and** `AFTER_DELAY` `4 s` → `CHANGE_TO` Shown. **VERIFIED.**
- **Mobile trigger:** prototype instances `199:31974` (EN) and `199:35854` (AR): `AFTER_DELAY` `0.35 s` → `CHANGE_TO` Shown (no `MOUSE_ENTER`). **VERIFIED.**
- **Project rule conflict:** project instructions require section entrance animations to trigger when the user reaches the section during scrolling, once per page visit, honoring reduced motion. Figma's recorded triggers are hover / auto-delay rather than scroll-entry. See §8.1 for owner decision.

### 4.3 Product interactions

- Each product item has `ON_CLICK` → `NAVIGATE_TO` a separate product-detail destination: EN Desktop `331:65459`, AR Desktop `331:67578`, EN Mobile `331:66777`, AR Mobile `331:68896`. **VERIFIED.**
- No separate interaction is recorded on the `+` add button, price, Special Price chip, heading, or section root beyond Hidden→Shown. **VERIFIED** (absence).
- Adding a product to cart from the `+` control is **UNVERIFIED / OWNER DECISION** (§8.4).
- No hover, focus, pressed, active, out-of-stock, loading, or empty states are provided for product items in the inspected frames. **VERIFIED** (absence).

## 5. Assets — VERIFIED source exports

Temporary Figma export names below identify originals only; they are **not** runtime URLs. Shop-specific exports are not yet listed in `docs/design-system-assets.md`; durable local files and source mapping must be recorded when assets are exported during implementation. Do not redraw, recolor, or substitute original artwork.

| Export hash | Use / source |
| --- | --- |
| `5e35c98ec09f92bb.png` | Junior Goalkeeper Gloves product image (desktop/mobile, EN/AR) |
| `70b34cc13b8feb06.png` | Youth Padded Shin Guards product image |
| `ce0ccf40d5b88e10.png` | Non-Slip Grip Socks product image |
| `0991625c4dead437.png` | Speed & Footwork Agility Ladder product image |
| `2bec83d44b0e1378.png` | Portable Soccer Goal Net product image |
| `7d7a7ced68f0e56e.png` | Precision Football Target Net product image |
| `70a9ad8369875fcb.svg` | Desktop spotlight glow (used behind each desktop product tile; omitted on Mobile) |

- Product assets are shared across locales and across Hidden/Shown states; only one raster export per product is listed. Verify exact high-resolution/mask needs during asset export, since desktop images render `220×220` within a `300×260` spot and mobile images render `165×165`. **DERIVED.**
- The `+` control is a text glyph, not an exported icon asset. **VERIFIED.**
- Existing Home Locker Room product assets (`product-jacket.png`, `product-hoodie.png`, `product-jersey.png`, etc.) are different products and should not be reused for Equipment Shelf. **VERIFIED / DERIVED.**

## 6. Theme behaviour — VERIFIED for captured tokens / UNVERIFIED for live parity

- Night/Day final UI frames preserve the same shelf structure, item order, product images, and copy; differences are token-based. **VERIFIED.**
- Captured Night tokens relevant to Equipment Shelf: `bg/page #060a12`, `bg/surface #0c1322`, `border/default #1c2740`, `accent/default #c8ff2e`, `accent/on #060a12`, `text/primary #eef3ff`, `text/muted #8b97ae`, `text/accent #c8ff2e`. Product image tiles have their own baked photographic light-gray background; plank gradient/shadow are raw captures. **VERIFIED.**
- Captured Day tokens: `bg/page #eef2f6`, `text/primary #0a1220`, `text/muted #556175`, `text/accent #3e7a00`, `border/strength` falls back to Day border tokens; `accent/default #c8ff2e` remains unchanged. Figma's generated Day code may retain Night fallbacks; implement via theme variables. **VERIFIED / DERIVED.**
- Spotlight glow SVG (`70a9ad8369875fcb.svg`) is a green-tinted source graphic; whether it should remain identical on Day or rely on token blending is **UNVERIFIED** because only Night captured visual rendering is authoritative. Day frame structure is present; live theme transitions are **UNVERIFIED**. **VERIFIED** (no special variant).

## 7. Responsive and RTL behaviour — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Root padding / gap | `110px 64px`, gap `40`; heading + 2 shelves | `56px 24px`, gap `16`; label → title → grid; no heading supporting copy |
| Grid | 2 shelves, 3 columns each, item width `373.33`, x `24 / 421.33 / 818.67`, `gap 24`; item column gap `14` | Single 2-column flex-wrap grid, width `342`, gap `20px 12px`, item width `165`, item column gap `8` |
| Tile treatment | `300×260` spot with spotlight SVG + `220×220` rounded image; no tile border/background; shelf plank + glow strip below each row | `165×165` tile with `bg/surface`, `1px border/default`, radius `16`; image fills `165×165` clipped; no spotlight/plank/glow |
| Add button | `44×44` radius `22`, `+` `22/1.3`; inline at inline-end of info row | `36×36` radius `18`, `+` `18/1.3`; absolute bottom corner inside image tile |
| Title | EN `52/1.1` 1 line; AR `42/1.42` 1 line | EN `28/1.18` 2 lines; AR `25/1.45` 1 line |
| Product name / price | EN `16/1.6` / `16` Bold; AR `15/1.8` / `16` Roboto Bold | EN `14/1.55` / `16` Bold; AR `13/1.75` / `16` Roboto Bold |
| Special chip | Below price inside name stack; pushes Target Net item height to `367` and shelf 2 to `383` | Overlaid on image tile top-inline-start (`left/right: 7; top: 7`); no height push |
| Root height | EN `1119` / AR `1126` | EN `1020` / AR `951` |

### 7.2 RTL (AR) behaviour

- **Desktop heading:** title block anchors to physical right (`items-end`), section label dot physically right of `المجموعة`; supporting copy sits in physical left column width `360`. **VERIFIED.**
- **Source alignment defect:** AR Desktop heading supporting copy `199:27922` is left-aligned in its `360` column in Figma (the class block has no `text-right`; the two-line Arabic text wraps with the second line at physical left). Per the project RTL invariant, Arabic copy in this column must be **right-aligned** (`text-align: start` under RTL) while keeping the physical left column placement; see §8.2. **VERIFIED / OWNER DECISION.**
- **Desktop shelves:** entire shelf composition mirrors horizontally: AR Row 1 `socks / shin guards / gloves` vs EN `gloves / shin guards / socks`; AR Row 2 `target net / goal net / ladder` vs EN `ladder / goal net / target net`. Within each item, spot/image mirror to inline-start physical right, Add button mirrors to physical left of info row, names/prices right-aligned, price glyph follows amount (`558.18 ⃁`). **VERIFIED.**
- **Mobile heading:** label at physical right with dot at physical right; title right-aligned. **VERIFIED.**
- **Mobile grid:** AR items are mirrored to RTL; titles/names/prices right-aligned; Add button overlays physical bottom-left of tile and Special chip overlays physical top-left (mirror of EN right corners); name/price boxes full `165` width so alignment is genuine. **VERIFIED** (screenshot + metadata).
- **Arabic typography:** AR title/names/labels use Readex Pro; prices use Roboto. No AR font defect was found in Equipment Shelf (contrast with AR Hero/Filter defects). **VERIFIED.**
- **Mixed direction:** prices use Western numerals with `⃁`; keep amount/glyph in inline-flex/`<bdi>` isolation so the currency glyph stays after the amount in RTL. **DERIVED.**

## 8. Open items and owner decisions

1. **Reveal trigger conflict with scroll-entry rule.** Figma triggers Shown via `MOUSE_ENTER` or `AFTER_DELAY 4s` (Desktop) / `AFTER_DELAY 0.35s` (Mobile), not on scroll entry. Project rules require section entrance animations when the user reaches the section during scrolling, once per page visit, honoring `prefers-reduced-motion`. **OWNER DECISION:** confirm whether to adapt this exact Shown transition (`opacity 0→1` + `56px` upward shift, `0.9s cubic-bezier(0.22,1,0.36,1)`) to a scroll-triggered IntersectionObserver reveal (recommended to satisfy project rules) replacing hover/delay triggers, and confirm reduced-motion fallback (instant visible state). Also confirm whether the hidden placeholder should remain opacity 0 before reveal (which may create a blank band if JavaScript fails) or render visible without JS. **UNVERIFIED / OWNER DECISION.**
2. **AR Desktop heading copy left-alignment defect.** `199:27922` (`183:6457` Day equivalent) renders Arabic `معدات الحماية وحراسة المرمى · معدات التدريب الفردي والمنزلي` left-aligned in its `360` column, with the wrapped word at physical left. Project RTL invariant requires all Arabic copy to start at the physical right edge. **OWNER DECISION / RTL correction:** right-align the supporting copy inside its own physical-left column (keeping the column in the physical left position and its `360` width), using `text-align: start` under RTL. Confirm any line-wrap/height change. **UNVERIFIED** until confirmed.
3. **Special Price semantics/content.** Only Target Net has `SPECIAL PRICE` / `سعر خاص`; no original (struck-through) price, discount amount, or sale badge behavior is shown. **VERIFIED** (absence). Whether a live store/price model should drive this badge or it is static catalog content is **UNVERIFIED / OWNER DECISION**; do not invent discount data.
4. **`+` button behavior vs item navigation.** The product item has `ON_CLICK → NAVIGATE_TO` product detail, but the `+` control sits at the inline-end/bottom corner and implies add-to-cart; no separate interaction is recorded for `+`. **OWNER DECISION:** confirm whether the entire card/plus navigates to product detail (follow recorded prototype), whether `+` adds to cart directly, or whether `+` should only be a visual/decorative marker with the whole item clickable. Do not invent cart logic, toast, or cart state. **UNVERIFIED.**
5. **Product-detail destination.** Prototype navigates to separate product-detail targets (`331:65459` EN D, `331:67578` AR D, `331:66777` EN M, `331:68896` AR M) that are outside this research scope. **OWNER DECISION / routing task:** confirm actual routes/content and whether the Shop page implementation should link to them or defer until product-detail pages are implemented. **UNVERIFIED.**
6. **Locker rail / filter coupling.** Filter chip behavior is unspecified (`research/shop-filter.md`); whether Equipment Shelf filters by selected category or remains static is **UNVERIFIED / OWNER DECISION**. Product list must not be hard-coded into a filtering system until that is approved.
7. **Mobile AR grid spatial order.** Verified metadata/screenshot show AR mobile grid as the 180° reversal of EN (target top-left, gloves bottom-right, etc.). **OWNER DECISION only if not desired:** confirm reproducing this exact physical arrangement (recommended; matches verified frame) rather than a simple horizontal mirror preserving rows. **VERIFIED** layout; no change unless owner requests.
8. **Day-theme visual parity for spotlight/plank.** Day frames exist, but exact appearance of the dark plank gradient/shadow and green spotlight SVG against the lighter Day background is **UNVERIFIED** because captured rendering is Night-based; theme token usage for Day borders/surfaces should follow Design System. Live theme transitions are **UNVERIFIED**.
9. **Hover/focus/keyboard states.** No hover/focus/pressed states are recorded for item cards, `+` buttons, or chips. **OWNER DECISION / implementation requirement:** add accessible focus-visible styling from existing design-system tokens, semantic button/link roles, and keyboard activation without inventing new colors. **UNVERIFIED** visually.
10. **Assets.** All six product images and desktop spotlight are temporary Figma exports not yet imported/listed in `docs/design-system-assets.md`; export original bytes, record source node IDs and local paths, and verify exact local filenames before implementation. **VERIFIED** absence.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Shop Equipment Shelf. Any tablet layout is an engineering adaptation preserving the Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; Desktop content is `1216` wide after `64px` inline padding with 3 items per shelf (`373.33` wide); Mobile content is `342` wide after `24px` padding with 2 items per row (`165` wide).
- **Layout:** preserve the section hierarchy label → title → supporting copy (Desktop-only or optionally stacked under title at landscape tablet) → shelves/grid. At landscape tablet widths, use 3 columns per shelf with the Desktop spotlight/plank treatment scaled down (plank height `14`, glow `2`, rounded product images, Add `40–44px`); at portrait tablet widths, either use 2 columns with Mobile-style rounded bordered tiles (preferred so titles remain readable) or 3 tighter columns if titles don't wrap badly. Do not stretch Mobile tiles wide or shrink Desktop typography to unreadable sizes. These are engineering suggestions, not Figma-verified.
- **Special price chip:** keep the chip attached to Target Net in both layouts; on Desktop-like shelf place it below price; on Mobile-like tiles overlay top-inline-start. Ensure it never covers important product details in the image.
- **Typography:** scale titles fluidly between `28px` (EN mobile) and `52px` (EN desktop) with Unbounded SemiBold and negative tracking; AR title between `25px` and `42px` with Readex Pro SemiBold. Keep product names between `14px` and `16px` EN / `13px` and `15px` AR, prices `16px` Roboto/Space Grotesk Bold accent. These are engineering suggestions, not Figma-verified.
- **RTL:** mirror shelf rows at landscape tablet exactly as Desktop; right-align Arabic title/names/prices/copy; fix the AR desktop heading copy alignment defect at all tablet widths; `+` control aligns to inline-end (physical left in RTL for side info, bottom-left inside portrait tiles); chip top-inline-start; keep `⃁` after amount. These are engineering suggestions, not Figma-verified.
- **Reveal motion:** adapt the verified `56px` offset + opacity transition and `0.9s` easing to scroll-triggered once-per-visit reveal with reduced-motion fallback after owner approval (§8.1); do not rely on hover or raw 4s timers on tablet touch. These are engineering suggestions, not Figma-verified.
- **No invented controls or content:** do not add category tabs, sale countdowns, ratings, wishlist icons, or extra products. These choices are engineering judgement only and must not be described as Figma-verified.
