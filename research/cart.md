# Concept 2 Cart (open) — Verified Research Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, layout, copy, typography, tokens, assets, theme behavior, states, prototype interactions, and RTL behavior for the **Cart (open)** screen/overlay in EN/AR Desktop and Mobile. It does not authorize UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Prototype page `153:7` (`C2 · 07 Prototype ▶`). All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no Tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile; never describe it as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and image-fill hashes are source captures; runtime implementation must consume centralized CSS custom properties/tokens, existing local fonts, and durable local assets.

### Source frames and cart overlay nodes

| Locale / viewport | Cart open frame node | Size / placement | Page-behind node | Prototype page |
| --- | --- | --- | --- | --- |
| EN Desktop | `331:66305` `EN / Desktop / Cart (open) / Night` | `1440×900` at `(19800,200)` | `331:66306` `1440×2837` | `200:32513` (`EN · Desktop · Night match (dark)`) |
| AR Desktop | `331:68424` `AR / Desktop / Cart (open) / Night` | `1440×900` at `(19800,200)` | `331:68425` `1440×2848` | `200:32515` (`AR · Desktop · Night match (dark)`) |
| EN Mobile | `331:67294` `EN / Mobile / Cart (open) / Night` | `390×844` at `(6480,200)` | `331:67295` `390×3372` | `200:32514` (`EN · Mobile · Night match (dark)`) |
| AR Mobile | `331:69415` `AR / Mobile / Cart (open) / Night` | `390×844` at `(6480,200)` | `331:69416` `390×3274` | `200:32516` (`AR · Mobile · Night match (dark)`) |

**VERIFIED / DERIVED:**
- The Cart (open) frame is a full-screen overlay (`1440×900` desktop / `390×844` mobile) filled with `bg/page`. It contains: (a) a "Page behind" frame holding the full page the cart overlays (Product + Equipment shelf + Final whistle CTA + Footer + HUD top + Zone Rail), and (b) the cart panel itself (drawer on desktop, bottom sheet on mobile) plus a full-frame scrim.
- Prototype frames exist only in Night mode. Day frames for the cart were not located; cart Day behavior is **UNVERIFIED**.
- Each cart frame hosts ~195–274 nodes because it embeds the entire page-behind subtree. This section documents the cart panel/scrim/controls; the page-behind composition mirrors the Product Detail page researched separately.

## 1. Structure and layout — VERIFIED

### 1.1 Desktop — cart drawer (side panel)

| Element | Node | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Scrim | `331:66448` / `331:68567` | Full `1440×900`, fill `S#050a12@0.65` | Same fill, full frame |
| Cart drawer | `331:66449` / `331:68568` | `(980,0)` `460×900`, anchored to **right** edge | `(0,0)` `460×900`, anchored to **left** edge |
| Drawer fill/stroke | — | `bg/page` `#060a12@155:3`; stroke `S#ffffff@0.10` glass; drop shadow `#00000066` offset `(-16,0)` radius `48` | Same tokens; shadow offset `(16,0)` |
| Header | `331:66450` / `331:68569` | `(1,1)` `458×103`, H space-between | Same geometry |
| Header title | `331:66451` / `331:68573` | `(28,36)` `YOUR CART (2)` left `265×44` | `(208,36)` `سلة المشتريات (2)` right `222×44` |
| Close | `331:66452` / `331:68570` | `(386,36)` `44×44` radius `22`, stroke glass, arrow inside | `(28,36)` `44×44` radius `22`, stroke glass, arrow inside |
| Items | `331:66455` / `331:68574` | `(1,104)` `458×528`, V gap `18`, padding `22/28/22/28` | Same geometry |
| Summary | `331:66484` / `331:68603` | `(1,633)` `458×267`, V gap `14`, padding `22/28/34/28` | `(1,632)` `458×267`, same |

- Desktop cart is a **right-anchored drawer** in EN and a **left-anchored drawer** in AR — a full horizontal mirror of the overlay position. This is an **RTL observation / owner decision** (§7.2): the drawer anchors to the physical right edge in EN but to the physical left edge in AR, i.e. it does not anchor to the RTL start edge. Confirm intended cart anchor side for AR.
- Cart item stroke is `S#ffffff@0.10` with a `Symbol(figma.mixed)` strokeAlign token reference — resolved value captured as `0.10` alpha white stroke. **DERIVED.**

### 1.2 Mobile — cart sheet (bottom sheet)

| Element | Node | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Scrim | `331:67403` / `331:69526` | Full `390×844`, fill `S#050a12@0.65` | Same |
| Cart sheet | `331:67404` / `331:69527` | `(0,244)` `390×600`, bottom sheet | `(0,244)` `390×600`, bottom sheet |
| Sheet fill/stroke/radius | — | `bg/page`; stroke `S#ffffff@0.10`; radius `Symbol(figma.mixed)` | Same |
| Grabber | `331:67405` / `331:69528` | `(1,1)` `388×19`, center-aligned; pill `40×5` radius `3`, `accent/on` | Same |
| Header | `331:67407` / `331:69530` | `(1,20)` `388×65`, H space-between | Same geometry |
| Header title | `331:67408` / `331:69534` | `(24,10)` `YOUR CART (2)` left `196×40` | `(176,10)` `سلة المشتريات (2)` right `188×40` |
| Close | `331:67409` / `331:69531` | `(324,10)` `40×40` radius `20`, stroke glass | `(24,10)` `40×40` radius `20`, stroke glass |
| Items | `331:67412` / `331:69535` | `(1,85)` `388×362`, V gap `16`, padding `16/24/16/24` | Same geometry |
| Summary | `331:67441` / `331:69564` | `(1,447)` `388×152`, V gap `12`, padding `16/24/34/24` | Same geometry |

- Mobile cart is a **bottom sheet** sliding up from `y=244`, height `600`, identical in both locales (only internal copy/alignment is mirrored).
- Desktop drawer height `900` (full screen) vs mobile sheet height `600` starting at `y=244`. **VERIFIED.**

### 1.3 Cart item anatomy (all locales/viewports)

**Desktop cart item** (`402×119`, H gap `16`, padding `0/0/18/0`, stroke glass):

| Sublayer | EN Desktop | AR Desktop |
| --- | --- | --- |
| Thumb | `331:66457` `(0,0)` `92×100` r`14` left; jersey image `49e84dcf…` | `331:68588` `(310,0)` `92×100` r`14` **right**; jersey image |
| Details | `331:66458` `(108,5.9)` `294×88.2` V gap `6` left | `331:68576` `(0,3.4)` `294×93.2` V gap `6` **align end** right |
| Product name | `Custom Soccer Jersey Set` `text/muted` `155:8` h`23` | `طقم قميص كرة قدم مخصص` `text/muted` `155:8` h`26` right |
| Size/Qty label | `Size: M` `text/accent` `155:10` | `المقاس: M` `text/accent` `155:10` right |
| Row | Qty stepper + Price | Price + Qty stepper (mirrored) |
| Price | `⃁ 80.51` `text/accent` `155:10` h`29` | `80.51 ⃁` `text/accent` `155:10` h`29` right |

**Mobile cart item** (`340×105`, H gap `14`, padding `0/0/16/0`, stroke glass):

| Sublayer | EN Mobile | AR Mobile |
| --- | --- | --- |
| Thumb | `331:67414` `(0,0)` `80×88` r`12` left; jersey image | `331:69549` `(260,0)` `80×88` r`12` **right**; jersey image |
| Details | `331:67415` `(94,5.3)` `246×77.5` V gap `6` left | `331:69537` `(0,5.3)` `246×77.5` V gap `6` **align end** right |
| Product name | `Custom Soccer Jersey Set` `text/primary` `155:15` h`18` | `طقم قميص كرة قدم مخصص` `text/primary` `155:15` h`18` right |
| Size/Qty label | `Size: M` h`16` opacity `0.70` | `المقاس: M` h`16` opacity `0.70` right |
| Row | Qty stepper + Price | Price + Qty stepper (mirrored) |
| Price | `⃁ 80.51` `text/accent` h`27` | `80.51 ⃁` `text/accent` h`27` right |

- Desktop item thumb uses `bg/page` fill with image `FILL` sf`1`; mobile thumb uses image `FILL` sf`0.5`. Both have glass stroke `S#ffffff@0.10` inside.
- Mobile size/qty stepper pills are radius `749.25` (pill), stroke `border/strong` `0.75`; desktop stepper radius `999`, stroke `1.0`.
- Item name fill differs: desktop `text/muted`, mobile `text/primary`. **VERIFIED difference.**

## 2. Copy and typography — VERIFIED

### 2.1 Copy (EN → AR)

| Element | EN | AR |
| --- | --- | --- |
| Header title | `YOUR CART (2)` | `سلة المشتريات (2)` |
| Cart item 1 name | `Custom Soccer Jersey Set` | `طقم قميص كرة قدم مخصص` |
| Cart item 1 size label | `Size: M` | `المقاس: M` |
| Cart item 1 price | `⃁ 80.51` | `80.51 ⃁` |
| Cart item 2 name | `Junior Goalkeeper Gloves` | **Desktop:** `جوارب رياضية مانعة للانزلاق` (grip socks); **Mobile:** `سعر خاص` (source anomaly — see §8) |
| Cart item 2 label | `Qty: 1` | `الكمية: 1` |
| Cart item 2 price | `⃁ 199.00` | **Desktop:** `96.00 ⃁`; **Mobile:** `558.18 ⃁` |
| Subtotal label | `Subtotal` | `المجموع الفرعي` |
| Subtotal price | `⃁ 279.51` | **Desktop:** `176.51 ⃁`; **Mobile:** `638.69 ⃁` |
| Shipping note | `Shipping calculated at checkout` | `تُحسب رسوم الشحن عند إتمام الطلب` |
| Primary CTA | `Checkout` | `إتمام الطلب` |
| Secondary CTA | `Continue shopping` | `متابعة التسوق` |

- **Cart contents are illustrative/demo data and differ across locale/viewport:** EN Desktop & Mobile show jersey `80.51` + gloves `199.00` = subtotal `279.51`. AR Desktop shows jersey `80.51` + grip socks `96.00` = `176.51`. AR Mobile shows jersey `80.51` + `سعر خاص` `558.18` = `638.69`. **VERIFIED** (data is source-captured; not production cart logic).
- Currency: Saudi riyal sign `⃁` U+20C1, placed **before** amount in EN (`⃁ 80.51`) and **after** amount in AR (`80.51 ⃁`). **VERIFIED** — matches design-system spec §36.
- **AR Mobile item 2 name anomaly:** product name node reads `سعر خاص` ("Special Price") which is a shop-shelf chip label, not a product name; thumb is the target-net image. Recorded as a source anomaly / owner decision (§8.1).

### 2.2 Typography by locale / viewport

| Element | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Header title | Space Grotesk Bold `15 / 1.0`, `text/primary`, left | Readex Pro SemiBold `15 / 1.2`, `text/primary`, right | Space Grotesk Bold `15 / 1.0`, `text/primary`, left | Readex Pro SemiBold `15 / 1.2`, `text/primary`, right |
| Item name | Space Grotesk Regular `15 / 1.55`? (h`23`), `text/muted` | Readex Pro Regular `15 / 1.75`? (h`26`), `text/muted`, right | Space Grotesk Regular `15 / 1.55`? h`18`, `text/primary` | Readex Pro Regular `15 / 1.75`? h`18`, `text/primary`, right |
| Size / qty label | JetBrains Mono/Mono `12 / 1.4`? `text/accent` | Readex Pro `12 / 1.5`? `text/accent`, right | Mono `12`? `text/accent` op`0.70` | Readex `12`? `text/accent` op`0.70`, right |
| Price | Space Grotesk / Roboto Bold `19 / 1.6`? `text/accent` h`29` | Readex Pro? `text/accent` h`29`, right | Space Grotesk? h`27`, `text/accent` | Readex? h`27`, `text/accent`, right |
| Subtotal label | Space Grotesk `15 / 1.55`? `text/muted` | Readex Pro `15 / 1.75`? `text/muted`, right | Space Grotesk `15 / 1.55`? `text/primary` h`35` | Readex Pro `15 / 1.75`? `text/primary` h`35`, right |
| Subtotal price | Space Grotesk `19 / 1.6`? `text/accent` h`42` | Readex `text/accent` h`42`, right | Space Grotesk `text/accent` h`35` | Readex `text/accent` h`35`, right |
| CTA label | Space Grotesk Bold `15 / 1.0`, `accent/on` | Readex Pro SemiBold `15 / 1.2`, `accent/on` | Space Grotesk Bold `15 / 1.0`, `accent/on` | Readex Pro SemiBold `15 / 1.2`, `accent/on` |

- Exact font-size/run splits for item name/price/subtotal could not be fully resolved from captured segments; segment-level typography recorded where available. Treat multi-run prices (riyal glyph + amount) per design-system spec §36. **OWNER DECISION** if exact runs need pinning.

## 3. CTA buttons — VERIFIED

| Control | Node (EN D / EN M / AR D / AR M) | Size | Variant | Label | Interaction |
| --- | --- | --- | --- | --- | --- |
| Checkout (primary) | `331:66489` / `331:67445` / `331:68608` / `331:69568` | `402×54` D / `340×54` M | Primary `159:15`/`159:37` | `Checkout` / `إتمام الطلب` | `ON_CLICK` → Sign in `0.6s` |
| Continue shopping (secondary) | `331:66490` / — / `331:68609` / — | `402×54` D | Secondary `159:21`/`159:43` | `Continue shopping` / `متابعة التسوق` | `ON_CLICK` → BACK (dismiss cart) |
| HUD Get Started | `331:66693` / — / `331:68806` / — | `164×54` D | Primary | `Get Started` / `ابدأ الآن` | `ON_HOVER` hover variant only (no click recorded) |
| Close | `331:66452` / `331:67409` / `331:68570` / `331:69531` | `44×44` D / `40×40` M | — | × icon | `ON_CLICK` → BACK |
| Back (HUD) | `331:66687` / — / `331:68810` / — | `91×46` D | — | `Back` / `رجوع` | `ON_CLICK` → BACK |

- Both cart CTAs: radius `999`, horizontal padding `26`, content gap `12`, height `54`. Primary fill `accent/default`, label `accent/on`; secondary transparent with `1.5px` `border/strong` stroke, label `text/primary`.
- **Mobile has no secondary "Continue shopping" button** — only the primary Checkout button in the summary. **VERIFIED** (absence).
- HUD top `Get Started` button has hover → hover variant (`159:18` EN / `159:40` AR) but **no ON_CLICK** recorded in the cart frame. **VERIFIED** (absence).
- Checkout navigates to Sign in (`184:5746` EN D, `184:13254` EN M, `184:8544` AR D, `184:15466` AR M). Route/purchase behavior is **OWNER DECISION** (§8.2).
- Cart item rows, thumbnails, and quantity steppers have **no recorded interactions**. **VERIFIED** (absence).

## 4. Tokens, colors, and effects — VERIFIED

- All cart fills/strokes are bound to Concept 2 variables except the scrim raw alpha and item thumbnail image fills. **VERIFIED.**
- Consumed tokens and resolved values:

| Token | Night | Day | Used by |
| --- | --- | --- | --- |
| `bg/page` (`155:3`) | `#060A12` | `#EEF2F6` | Cart drawer/sheet fill |
| `glass/fill` (`155:17`) | `#0C13229E` | `#FFFFFFB8` | — |
| `glass/stroke` (`155:18`) | `#FFFFFF1A` | `#0A12201A` | Item stroke, Close stroke |
| `accent/default` (`155:13`) | `#C8FF2E` | `#C8FF2E` | Primary CTA fill |
| `accent/on` (`155:15`) | `#060A12` | `#060A12` | Primary CTA label, grabber pill |
| `text/primary` (`155:7`) | `#EEF3FF` | `#0A1220` | Header title, item name (mobile) |
| `text/muted` (`155:8`) | `#8B97AE` | `#556175` | Item name (desktop) |
| `text/accent` (`155:10`) | `#C8FF2E` | `#3E7A00` | Price, size/qty label |
| `border/strong` (`155:12`) | `#2C3A58` | `#B3BFCE` | Secondary CTA stroke, stepper stroke |
| `scrim/strong` (`155:?`) | `#060A12E0` | — | Cart scrim is `S#050a12@0.65` (raw, close to scrim/strong) |

- Cart scrim raw hex `#050A12` at `0.65` alpha (≈ `#060A12E0` scrim/strong). **DERIVED.**
- Drop shadow on drawer: `#00000066`, offset `(-16,0)` EN / `(16,0)` AR, radius `48`. **VERIFIED.**
- Item thumbnail images: jersey `49e84dcf7499d8d60d4ce9e2e69bd2e1fefc6573`, gloves `3aeb125e849e1ff86064122e172c84093577e6a8`, grip socks `2cab4bb6fe30df83997d1f498ca9a9c63f3ce2c2`, target net `463ab63bd984baaef9ceb10c87bf8d927a39611d`, goal net `0f86b6d157af7e301fe4a3f7e77444b0aa0bcc30`. **VERIFIED** source hashes.

## 5. Assets — VERIFIED source references

| Asset | Figma source node(s) | Reference | Notes |
| --- | --- | --- | --- |
| Cart thumbnail — jersey | `331:66457`/`331:67414`/`331:68588`/`331:69549` | `49e84dcf7499d8d60d4ce9e2e69bd2e1fefc6573` | Same as Product Detail gallery image. `FILL`. Desktop sf`1` r`14`; Mobile sf`0.5` r`12`. |
| Cart thumbnail — gloves | `331:67414` (EN M item1 thumb is jersey; gloves thumb `331:66457` D) | `3aeb125e849e1ff86064122e172c84093577e6a8` | `FILL` sf`0.5`. |
| Cart thumbnail — grip socks | `331:68602` (AR D item2) | `2cab4bb6fe30df83997d1f498ca9a9c63f3ce2c2` | `FILL` sf`0.5`. |
| Cart thumbnail — target net | `331:69563` (AR M item2) | `463ab63bd984baaef9ceb10c87bf8d927a39611d` | `FILL` sf`0.5`. |
| Cart icon (desktop HUD) | `368:69`, `368:90` | `cart.svg` | Already in `docs/design-system-assets.md` line 27. |
| Cart icon (mobile top bar) | `319:11300`, `319:11305` | `cart-mobile.svg` | Already in `docs/design-system-assets.md` line 45. |

- Cart thumbnail hashes are temporary Figma exports; export durable local assets and add `docs/design-system-assets.md` entries at implementation. **UNVERIFIED** until exported.
- The jersey thumbnail reuses the Product Detail gallery hash `49e84dcf…`; confirm intended reuse vs separate cart artwork. **OWNER DECISION** (§8.3).

## 6. States, motion, and prototype interactions — VERIFIED

### 4.1 State inventory

- No Hidden/Shown or entrance-reveal state for the cart panel itself; the cart overlay appears as a complete frame (the prototype navigates TO it). **VERIFIED** (absence).
- No focus/hover/pressed/disabled states on quantity steppers or item rows. **VERIFIED** (absence).
- Only Close/Back/Scrim (dismiss), Checkout (navigate), Continue shopping (dismiss), and HUD Get Started (hover) have recorded reactions. **VERIFIED.**

### 4.2 Recorded prototype reactions

All transitions use `SMART_ANIMATE`, custom cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition: true`; dismiss `BACK` is immediate; checkout `NAVIGATE` `0.6s`.

| Locale / viewport | Control | Trigger | Action |
| --- | --- | --- | --- |
| EN Desktop | Close `331:66452` | `ON_CLICK` | `BACK` (dismiss cart) |
| EN Desktop | Back (HUD) `331:66687` | `ON_CLICK` | `BACK` |
| EN Desktop | Scrim `331:66448`? | `ON_CLICK` | `BACK` (scrim `331:66381` recorded on CTA; cart scrim `331:66448` click not separately recorded — see §8) |
| EN Desktop | Checkout `331:66489` | `ON_CLICK` | `NAVIGATE` → `184:5746` Sign in, `0.6s` |
| EN Desktop | Continue shopping `331:66490` | `ON_CLICK` | `BACK`; `ON_HOVER` → `159:24` |
| EN Mobile | Close `331:67409` | `ON_CLICK` | `BACK` |
| EN Mobile | Checkout `331:67445` | `ON_CLICK` | `NAVIGATE` → `184:13254` Sign in, `0.6s` |
| AR Desktop | Close `331:68570` | `ON_CLICK` | `BACK` |
| AR Desktop | Back (HUD) `331:68810` | `ON_CLICK` | `BACK` |
| AR Desktop | Checkout `331:68608` | `ON_CLICK` | `NAVIGATE` → `184:8544` Sign in, `0.6s` |
| AR Desktop | Continue shopping `331:68609` | `ON_CLICK` | `BACK`; `ON_HOVER` → `159:46` |
| AR Mobile | Close `331:69531` | `ON_CLICK` | `BACK` |
| AR Mobile | Checkout `331:69568` | `ON_CLICK` | `NAVIGATE` → `184:15466` Sign in, `0.6s` |

- **Cart scrim dismiss:** EN Desktop scrim node `331:66448` did **not** return a separate click reaction; the `331:66381` Scrim reaction belongs to the page-behind Final-whistle CTA scrim. Whether the cart scrim dismisses on click is **UNVERIFIED** at node level; EN Mobile / AR Desktop / AR Mobile cart scrims `331:67403`/`331:68500`/`331:69526` each record `ON_CLICK` → `BACK`. **OWNER DECISION** whether desktop cart scrim dismisses (§8.4).
- No `OPEN_OVERLAY`/`CLOSE_OVERLAY` in the cart; the cart is reached via `NAVIGATE` screen transition and dismissed via `BACK`. **VERIFIED** (consistent with Prototype Map §87).

## 7. Responsive and RTL behavior — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Panel type | Right-anchored (EN) / left-anchored (AR) drawer `460×900` | Bottom sheet `390×600` from `y=244` |
| Scrim | Full-frame `S#050a12@0.65` | Same full-frame |
| Header | `458×103` | `388×65` |
| Item | `402×119`, thumb `92×100` r`14` sf`1` | `340×105`, thumb `80×88` r`12` sf`0.5` |
| Item name fill | `text/muted` | `text/primary` |
| Stepper | radius `999`, stroke `1.0` | radius `749.25` (pill), stroke `0.75` |
| Secondary CTA | Continue shopping present | Absent |
| Grabber pill | Absent | Present `40×5` r`3` |

### 7.2 RTL (AR) behavior

- **Drawer anchor (observation):** EN drawer anchored to physical **right** edge (`x=980`); AR drawer anchored to physical **left** edge (`x=0`). This is a full horizontal mirror but places the AR cart at the RTL **end** edge rather than the start (right) edge. **OWNER DECISION** whether AR cart should anchor to the right/start edge like the HUD, or remain mirrored-left as captured. Do not silently change the captured position.
- **Header mirroring (VERIFIED):** EN header title left + Close right; AR header Close left + title right. Close button mirrors position. Use `text-align: start` under `dir="rtl"` for the Arabic title.
- **Item mirroring (VERIFIED):** EN item Thumb left + Details right; AR item Details left + Thumb right. Price left (EN) / right (AR); stepper order mirrored.
- **Currency placement (VERIFIED):** EN `⃁ 80.51` (glyph before); AR `80.51 ⃁` (glyph after). Keep amount and glyph isolated (LTR digits).
- **Text alignment (VERIFIED):** All Arabic copy `textAlignHorizontal: RIGHT` / containers full width; implement `text-align: start` under RTL. No Arabic left-alignment defect observed in cart copy containers.
- **HUD top (VERIFIED):** EN Back(left)–Chip–Get Started(right); AR Get Started(left)–Chip–Back(right). Fully mirrored.
- **Zone chip (mobile top bar):** EN `ZONE 07 / 09` left-to-right dot-then-text; AR `المنطقة 07 / 09` right-aligned with dot at physical right. Mirrored correctly.

## 8. Open items and owner decisions

1. **AR cart drawer anchor side.** EN drawer anchors right; AR anchors left (full mirror). In RTL the start edge is right. **OWNER DECISION:** keep captured mirror (cart left in AR) or re-anchor AR cart to the right/start edge for consistency with RTL conventions and the mirrored HUD. Recorded as observed; do not silently change.
2. **Checkout route/destination.** Checkout `ON_CLICK` navigates to Sign-in screens on all four hosts. **OWNER DECISION:** confirm whether Checkout should go to Sign in, a checkout flow, or a cart review page; Sign-in is the Figma-captured destination.
3. **Cart thumbnail artwork.** Cart thumbnails reuse product/gallery hashes (jersey = Product Detail gallery `49e84dcf…`). **OWNER DECISION:** confirm whether cart items reuse product artwork or need dedicated cart thumbnails; export durable local assets and add `docs/design-system-assets.md` entries.
4. **Desktop cart scrim dismiss.** EN Desktop cart scrim `331:66448` returned no separate click reaction; mobile/AR scrims dismiss on click. **OWNER DECISION:** confirm desktop cart scrim should dismiss on click (recommended, matches mobile/AR) or require Close/Back only.
5. **AR Mobile item 2 name anomaly.** Product name node reads `سعر خاص` ("Special Price", a shop-shelf chip label) with target-net thumb and price `558.18 ⃁`. **OWNER DECISION:** confirm intended AR Mobile cart item 2 name/price/thumb, or treat as Figma sample-data anomaly to be normalized at implementation.
6. **Illustrative cart contents.** Cart contents/subtotals differ per locale/viewport (EN `279.51`; AR D `176.51`; AR M `638.69`). Recorded as verified source data; **not** production cart logic. Confirm whether implementation should hardcode these or drive from real cart state.
7. **Mobile omits Continue shopping.** Only primary Checkout on mobile summary. **OWNER DECISION:** confirm intentional or add secondary dismiss action.
8. **HUD Get Started click.** Hover variant recorded but no click destination. **OWNER DECISION:** whether HUD Get Started should also dismiss cart or navigate.
9. **Day theme.** Cart inspected only in Night; Day fill/stroke/contrast and whether the drawer/sheet adapts are **UNVERIFIED**.
10. **Focus/keyboard states.** None recorded for cart controls; implement native keyboard behavior and focus-visible from DS tokens per project rules. **UNVERIFIED** visually.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Cart. Any tablet layout is an engineering adaptation preserving the verified Desktop and Mobile endpoints.

- **Recommended range:** treat `768–1199px` as tablet; Desktop reference is `1440` wide with a `460` side drawer; Mobile reference is `390` wide with a `600` bottom sheet.
- **Layout:** at landscape/wide tablet, use the side-drawer pattern (right-anchored EN; AR anchor side per owner decision §8.1) with drawer width ~`420–480` and full height. At portrait tablet, use the bottom-sheet pattern (height ~`55–65%` of viewport, from a top offset). Do not stretch Mobile sheet typography or shrink Desktop drawer controls below `54px` touch target.
- **Typography:** scale between verified endpoints (header `15`; item name `15`; price `19`; subtotal `19`). Keep currency glyph isolation and mixed-direction handling.
- **RTL:** mirror drawer anchor per owner decision; header title `text-align: start` at physical right in AR; item thumb/details mirrored; price glyph after amount in AR; use logical properties; verify every breakpoint for physical alignment.
- **Assets and motion:** reuse `cart.svg`/`cart-mobile.svg`; export cart thumbnails once provenance confirmed; dismiss via BACK on Close/Back/scrim; checkout navigation per owner decision. Honor reduced-motion and keyboard focus.
- **No invented controls:** do not add item quantity +/- handlers, remove-item, promo code, or delivery estimates not present in verified references.
- These are engineering suggestions, not Figma-verified.
