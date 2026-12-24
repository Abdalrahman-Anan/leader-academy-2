# Concept 2 Product Detail — Product — Verified Research Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, gallery, product information, size and quantity controls, action buttons, copy, typography, tokens, assets, states, prototype interactions, theme behavior, and RTL behavior for the **Product** section of the Product Detail page in EN/AR Desktop and Mobile. It does not authorize UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop/Mobile Final UI pages `153:4`/`153:5`; Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no Tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile; never describe it as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and image-fill hashes are source captures; runtime implementation must consume centralized CSS custom properties/tokens, existing local fonts, and durable local assets.

### Source frames and instances

| Locale / viewport | Final UI Night host (page) | Product Night | Product Day (host) | Prototype host | Product Prototype | Section size |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `326:12768` `1440×2837` at `(18160,200)` (`EN · Desktop · Night match (dark)`) | `326:13132` at host `(96,0)` | `326:13535` (host `326:13171`) | `331:65459` `1440×2837` | `331:65460` at `(96,0)` | `1344×836` |
| AR Desktop | `326:13574` `1440×2848` at `(18160,200)` (`AR · Desktop · Night match (dark)`) | `326:13938` at host `(0,0)` | `326:14341` (host `326:13977`) | `331:67578` `1440×2848` | `331:67579` at `(0,0)` | `1344×836` |
| EN Mobile | `328:16752` `390×3372` at `(5810,200)` (`EN · Mobile · Night match (dark)`) | `328:17009` at host `(0,0)` | `328:17293` (host `328:17036`) | `331:66777` `390×3372` | `331:66778` at `(0,0)` | `390×986` |
| AR Mobile | `328:17320` `390×3274` at `(5810,200)` (`AR · Mobile · Night match (dark)`) | `328:17577` at host `(0,0)` | `328:17861` (host `328:17604`) | `331:68896` `390×3274` | `331:68897` at `(0,0)` | `390×918` |

**VERIFIED / DERIVED:**
- The Product section is the first section in every Product Detail frame; the Equipment shelf follows immediately below it (documented separately in `research/product-detail-equipment-shelf.md`). The Final UI and Prototype section geometry/copy are structurally identical in all four locale/viewport combinations (zero node differences found).
- Shared page framing is outside this section: the CTA, Footer, and desktop Zone Rail / HUD overlay; the mobile top bar / scoreboard / nav spacer. Those are researched separately and must not be duplicated inside this section.
- Prototype frames exist only in Night mode. Final UI provides Night and Day static frames. Day frames are structurally identical to Night frames (see §6).

## 1. Structure and layout — VERIFIED

### 1.1 Desktop

**EN Desktop root `326:13132`:** horizontal auto layout, `gap: 56`, `padding: 140px 64px 96px 64px`, main-axis start, cross-axis center; width `1344`, height `836`, transparent over `bg/page`. Content height is `600`: `140 + 600 + 96 = 836`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Gallery | `326:13133` | `(64,140)` `600×600`; radius `28`; clips content; single `FILL` image fill (hash in §5). No thumbnails, arrows, badges, or overlays. |
| Info | `326:13137` | `(720,180.5)` `560×519`; vertical, `gap: 22`, `align-items: flex-start`. Centered vertically against the `600`-high gallery: `140 + (600 − 519)/2 = 180.5`. |
| Section label | `326:13138` | `(0,0)` `172×17`; horizontal, `gap: 10`, `align-items: center`. Dot `326:13139` `8×8`, radius `2`, `accent/default`; text `326:13140` starts at `x=18`. |
| Title | `326:13141` | `(0,39)` `560×106`; fills the Info width; wraps to 2 lines. |
| Price | `326:13142` | `(0,167)` `129×58`; hug width. |
| Description | `326:13143` | `(0,247)` `560×50`; fills the Info width; wraps to 2 lines. |
| `SIZE` label | `326:13144` | `(0,319)` `32×17`; hug width. |
| Sizes row | `326:13145` | `(0,358)` `221×46`; horizontal, `gap: 8`, `align-items: flex-start`. Pills: `S` `326:13146` `47×46`; `M` `326:13148` `49×44` (active); `L` `326:13150` `46×46`; `XL` `326:13152` `55×46`. |
| `QUANTITY` label | `326:13154` | `(0,426)` `65×17`; hug width. |
| Actions row | `326:13155` | `(0,465)` `479×54`; horizontal, `gap: 12`, `align-items: center`, `justify-content: center`. Children: Quantity `326:13156` `148×46` at local `(0,4)`; primary Add to cart `326:13163` `162×54` at `x=160`; secondary Buy now `326:13166` `145×54` at `x=334`. |
| Quantity stepper | `326:13156` | Horizontal, `gap: 6`: `−` `326:13157` `47×46` at `x=0`; `1` `326:13159` `42×44` at `x=53, y=1` (active); `+` `326:13161` `47×46` at `x=101`. |

**AR Desktop root `326:13938`:** same horizontal layout, `gap: 56`, `padding: 140px 64px 96px 64px`, main-axis start, cross-axis center; `1344×836`, transparent. The two-column composition is mirrored: Info is on the physical left at `(64,200) 560×480`, Gallery is on the physical right at `(680,140) 600×600` (`326:13939`, radius `28`, clips content). Info is vertically centered: `140 + (600 − 480)/2 = 200`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Info | `326:13943` | `(64,200)` `560×480`; vertical, `gap: 22`, `align-items: flex-end` (physical right edge of the Info column). |
| Section label | `326:13944` | `(418,0)` `142×18`; horizontal, `justify-content: flex-end`, `gap: 10`, `align-items: center`. Text `326:13945` at `x=0` (`124×18`, right-aligned); dot `326:13946` at `x=132` (physical right of the text). |
| Title | `326:13947` | `(0,40)` `560×57`; right-aligned; one line. |
| Price | `326:13948` | `(430,119)` `130×58`; right-aligned; hug width. |
| Description | `326:13949` | `(0,199)` `560×56`; right-aligned; 2 lines. |
| Size label `المقاس` | `326:13950` | `(518,277)` `42×18`; right-aligned; hug width. |
| Sizes row | `326:13951` | `(338,317)` `222×47`; horizontal, `gap: 8`, main-axis start. Physical left→right: `XL` `326:13952` `55×47`; `L` `326:13954` `46×47`; `M` `326:13956` `50×47`; `S` `326:13958` `47×47`. All four are outlined; none is highlighted. |
| Quantity label `الكمية` | `326:13960` | `(527,386)` `33×18`; right-aligned. |
| Actions row | `326:13961` | `(60,426)` `500×54`; horizontal, `gap: 12`, `align-items: center`, `justify-content: center`. Physical left→right: Buy now secondary `326:13972` `142×54` at `x=0`; Add to cart primary `326:13969` `185×54` at `x=154`; Quantity `326:13962` `149×47` at `(351,3.5)`. |
| Quantity stepper | `326:13962` | Horizontal, `gap: 6`; `−` `326:13963` `46×47` at `x=0`; `1` `326:13965` `45×47` at `x=52`; `+` `326:13967` `46×47` at `x=103`. All three are outlined; none is highlighted. |

### 1.2 Mobile

**EN Mobile root `328:17009`:** vertical auto layout, `gap: 16`, `padding: 132px 24px 40px 24px`, `align-items: flex-start`; width `390`, height `986`, transparent over `bg/page`. There are 8 direct children and 7 gaps: `132 + (360+17+66+45+76+42+42+54) + 112 + 40 = 986`.

| Element | Node | Geometry |
| --- | --- | --- |
| Gallery | `328:17010` | `(24,132)` `342×360`; radius `22`; clips content; same image fill as desktop. |
| Section label | `328:17011` | `(24,508)` `172×17`; horizontal, `gap: 10`, `align-items: center`; dot `328:17012` `8×8`, radius `2`, `accent/default` at `x=0`; text `328:17013` at `x=18`. |
| Title | `328:17014` | `(24,541)` `342×66`; 2 lines. |
| Price | `328:17015` | `(24,623)` `101×45`; hug width. |
| Description | `328:17016` | `(24,684)` `342×76`; 4 lines. |
| Sizes row | `328:17017` | `(24,776)` `186×42`; horizontal, `gap: 8`. Physical order: `S` `328:17018` `38×42`; `M` `328:17020` `40×40` (active); `L` `328:17022` `38×42`; `XL` `328:17024` `46×42`. |
| Quantity stepper | `328:17026` | `(24,834)` `124×42`; horizontal, `gap: 6`. `−` `328:17027` `39×42`; `1` `328:17029` `34×40` (active); `+` `328:17031` `39×42`. |
| Single action button | `328:17033` | `(24,892)` `342×54`; primary instance named `Button / JOIN NOW` (shared-button instance name only; visible label is `Add to cart`). No second Buy now button. |

- Mobile omits both the `SIZE` and `QUANTITY` labels. No labels exist in the mobile trees. **VERIFIED** (absence).

**AR Mobile root `328:17577`:** vertical auto layout, `gap: 16`, `padding: 132px 24px 40px 24px`, `align-items: flex-end` (content anchored to the physical right); `390×918`, transparent. Arithmetic: `132 + (360+18+35+45+38+42+42+54) + 112 + 40 = 918`.

| Element | Node | Geometry |
| --- | --- | --- |
| Gallery | `328:17578` | `(24,132)` `342×360`; radius `22`; clips content; same image fill. |
| Section label | `328:17579` | `(224,508)` `142×18`; horizontal, `justify-content: flex-end`, `gap: 10`; text `328:17580` `124×18` right-aligned at `x=0`; dot `328:17581` `8×8` at `x=134` (physical right). |
| Title | `328:17582` | `(24,542)` `342×35`; right-aligned; one line. |
| Price | `328:17583` | `(265,593)` `101×45`; right-aligned; hug width. |
| Description | `328:17584` | `(24,654)` `342×38`; right-aligned; 2 lines. |
| Sizes row | `328:17585` | `(178,708)` `188×42`; horizontal, `gap: 8`. Physical left→right: `XL` `328:17586` `46×42`; `L` `328:17588` `38×42`; `M` `328:17590` `42×42`; `S` `328:17592` `38×42`. All four are outlined; none is highlighted. |
| Quantity stepper | `328:17594` | `(240,766)` `126×42`; horizontal, `gap: 6`; `−` `328:17595` `39×42`; `1` `328:17597` `36×42`; `+` `328:17599` `39×42`. All three are outlined; none is highlighted. |
| Single action button | `328:17601` | `(24,824)` `342×54`; primary instance named `Button / JOIN NOW`, visible label `أضف إلى السلة`. No second buy button. |

- Sizes and Quantity rows are right-aligned to the content edge (`24px` from the physical right) on AR Mobile. **VERIFIED.**
- No `SIZE`/`QUANTITY` labels on AR Mobile either. **VERIFIED** (absence).

### 1.3 Size and quantity pill styling

- **Inactive pill:** transparent fill, `1px` inside stroke `border/strong`, radius `999`, label `text/primary`. **VERIFIED.**
- **Active pill:** `accent/default` fill, no stroke, label `accent/on`; active pills are 2px shorter than inactive pills (`44` vs `46` on EN Desktop; `40` vs `42` on EN Mobile) and are vertically centered in the row by the parent alignment/offset. **VERIFIED.**
- **Padding:** Desktop pills `11px` vertical / `18px` horizontal; Mobile pills `10px` vertical / `14px` horizontal. **VERIFIED.**
- EN has one active size (`M`) and active quantity (`1`) on both Desktop and Mobile. AR has **no** active size or quantity highlight at any viewport. **VERIFIED** (see §8.2).

### 1.4 Action buttons

| Locale / viewport | Primary Add to cart | Secondary Buy now | Component / layout |
| --- | --- | --- | --- |
| EN Desktop | `326:13163` `162×54`, instance of `159:15` (`Type=Primary, State=Default`) | `326:13166` `145×54`, instance of `159:21` (`Type=Secondary, State=Default`) | Row `gap: 12`; horizontal padding `26`; content gap `12`; label then arrow physically left→right. |
| AR Desktop | `326:13969` `185×54`, instance of `159:37` | `326:13972` `142×54`, instance of `159:43` | Row mirrors EN: Buy now, Add to cart, Quantity left→right; inside each button the arrow is physically left of the Arabic label (`x=26`/`27.5` arrow, `x=53`/`54.5` label). |
| EN Mobile | `328:17033` `342×54`, instance of `159:15` | — (absent) | Button content centered; label `x=116`, arrow `x=211`. |
| AR Mobile | `328:17601` `342×54`, instance of `159:37` | — (absent) | Arrow physically left at `x=104.5`; Arabic label at `x=131.5`. |

- Primary default: `accent/default` fill, `accent/on` label/arrow, radius `999`, height `54`, horizontal padding `26`. Hover variant (`159:18` EN / `159:40` AR): `accent/hover` fill, drop shadow `0 8px 28px #C7FF2E59`, content gap increases `12 → 16`; component width changes from `164` to `168` EN (`130` to `134` AR). **VERIFIED** from component masters.
- Secondary default: transparent fill, `1.5px` stroke `border/strong`, `text/primary` label, radius `999`. Hover variant (`159:24` EN / `159:46` AR): `glass/fill` background (`#0C13229E` Night / `#FFFFFFB8` Day), `1.5px` stroke `accent/default`, content gap `16`, width `171` EN (`137` AR). **VERIFIED** from component masters.
- Button arrow vectors are shared component vectors (`15×14`, `1.8px` stroke); existing local assets cover them (see §5). **VERIFIED.**

## 2. Copy and typography — VERIFIED

### 2.1 Copy

| Element | EN | AR |
| --- | --- | --- |
| Section label | `LOCKER ROOM / No.03` (Desktop source; Mobile source is `LOCKER ROOM / NO.03`; both use `textCase: UPPER`, so both render `LOCKER ROOM / NO.03`) | `غرفة الملابس / رقم 03` |
| Title | `CUSTOM SOCCER JERSEY SET` | `طقم قميص كرة قدم مخصص` |
| Price | `⃁ 80.51` | `80.51 ⃁` |
| Description | `A fully sublimated, breathable jersey and matching dry-fit mesh shorts provide freedom on every training day and match.` | `طقم مطبوع بالكامل وقابل للتهوية مع شورت شبكي سريع الجفاف، يمنحك حرية الحركة في كل تمرين ومباراة.` |
| Size label (Desktop only) | `SIZE` | `المقاس` |
| Size values | `S`, `M`, `L`, `XL` (EN physical order S→M→L→XL; AR physical left→right XL→L→M→S) | same Latin size glyphs |
| Quantity label (Desktop only) | `QUANTITY` | `الكمية` |
| Quantity values | `−` (minus U+2212), `1`, `+` | same glyphs |
| Primary action | `Add to cart` | `أضف إلى السلة` |
| Secondary action (Desktop only) | `Buy now` | `اشترِ الآن` |

- Currency glyph is `⃁` U+20C1 (Saudi riyal sign), placed before the amount in EN and after the amount in AR. **VERIFIED.**
- Mobile has no size/quantity labels and no secondary Buy now action. **VERIFIED** (absence).

### 2.2 Typography by locale / viewport

| Element | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, `UPPER`, `text/accent`, left | Readex Pro Medium `12 / 1.5`, `text/accent`, right | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, `UPPER`, `text/accent` | Readex Pro Medium `12 / 1.5`, `text/accent`, right |
| Title | Unbounded SemiBold `48 / 1.10`, tracking `-1.5%`, `text/primary`, 2 lines | Readex Pro SemiBold `40 / 1.42`, `text/primary`, right, 1 line | Unbounded SemiBold `28 / 1.18`, tracking `-0.8%`, `text/primary`, 2 lines | Readex Pro SemiBold `24 / 1.45`, `text/primary`, right, 1 line |
| Price | Two runs: `⃁` Roboto Bold `36 / 1.6`; ` 80.51` Space Grotesk Bold `36 / 1.6`; `text/accent` | One run: Roboto Bold `36 / 1.6`, `text/accent`, right | One run: Roboto Bold `28 / 1.6` for the entire `⃁ 80.51` string; `text/accent` | One run: Roboto Bold `28 / 1.6`, `text/accent`, right |
| Description | Space Grotesk Regular `16 / 1.55`, `text/muted`, left | Readex Pro Regular `16 / 1.75`, `text/muted`, right | **Unbounded Medium `15 / 1.3`, tracking `-0.5%`, fill `accent/on` (`#060A12`)** — source defect, see §8.1 | **Unbounded Medium `15 / 1.3`, tracking `-0.5%`, fill `accent/on` (`#060A12`)** — source defect, see §8.1 |
| Size / quantity labels | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, `UPPER`, `text/muted` | Readex Pro Medium `12 / 1.5`, `text/muted`, right | absent | absent |
| Inactive pill text | Space Grotesk Regular `14 / 1.55`, `text/primary` | Readex Pro Regular `13 / 1.75`, `text/primary`, right | Space Grotesk Regular `13 / 1.55`, `text/primary` | **Space Grotesk Regular `13 / 1.55`**, `text/primary`, right |
| Active pill text | Space Grotesk Regular `14 / 1.55`, `accent/on` | none (no active state in source) | Space Grotesk Regular `13 / 1.55`, `accent/on` | none (no active state in source) |
| Button label | Space Grotesk Bold `15 / 1.0` | Readex Pro SemiBold `15 / 1.2` | Space Grotesk Bold `15 / 1.0` | Readex Pro SemiBold `15 / 1.2` |

- **Title size deviations from DS typography tokens:** EN Desktop `48` (DS H1 is `52`), AR Desktop `40` (DS AR H1 is `42`), AR Mobile `24` (DS AR Mobile H1 is `25`). EN Mobile `28 / 1.18` matches DS Mobile H1. These are verified source overrides; see §8.4.
- **Price font inconsistency:** EN Desktop splits glyph/amount across Roboto Bold and Space Grotesk Bold; EN Mobile renders the whole price in Roboto Bold. AR Desktop/Mobile use Roboto Bold throughout. Verify intended price typography in §8.5.
- **Mobile description defect:** the style is bound to `accent/on` (`VariableID:155:15`, `#060A12` in both modes) and Unbounded Medium, on a transparent section over `bg/page` (`#060A12` in Night). In Night mode the text color matches the page background; the style also differs from the muted Space Grotesk/Readex body style on Desktop. Do not normalize silently; see §8.1.

## 3. Tokens, colors, and effects — VERIFIED

- All solid fills and strokes in the Product section are bound to Concept 2 variables except the gallery image fill. **VERIFIED.**
- Consumed tokens and resolved values:

| Token | Night | Day | Used by |
| --- | --- | --- | --- |
| `bg/page` | `#060A12` | `#EEF2F6` | Host page/section background (section itself transparent) |
| `accent/default` (`155:13`) | `#C8FF2E` | `#C8FF2E` | Label dot; active pill fill; primary button fill |
| `accent/hover` (`155:14`) | `#DAFF6B` | `#B6F01A` | Primary button hover fill |
| `accent/on` (`155:15`) | `#060A12` | `#060A12` | Active pill text; button label/arrow; mobile description defect |
| `text/accent` (`155:10`) | `#C8FF2E` | `#3E7A00` | Section label; price |
| `text/primary` (`155:7`) | `#EEF3FF` | `#0A1220` | Title; inactive pill text; secondary button label |
| `text/muted` (`155:8`) | `#8B97AE` | `#556175` | Desktop description; size/quantity labels |
| `border/strong` (`155:12`) | `#2C3A58` | `#B3BFCE` | Inactive pill stroke; secondary button stroke |
| `glass/fill` (`155:17`) | `#0C13229E` | `#FFFFFFB8` | Secondary button hover fill |

- Primary hover shadow uses raw captured `#C7FF2E59` radius `28`, offset `(0,8)`; secondary hover stroke uses `accent/default` at `1.5px`. **VERIFIED.**
- Gallery image radius/shape is native geometry; no shadow, border, or background fill. **VERIFIED.**

## 4. States, motion, and prototype interactions — VERIFIED

### 4.1 State inventory

- No Hidden/Shown or entrance-reveal state was found for the Product section in Final UI or Prototype. The section appears static; no section-level reactions exist. **VERIFIED** (absence).
- Size pills and quantity stepper are plain frames in the prototype, not interactive component instances. No hover, focus, pressed, disabled, selected-change, or validation states are recorded. **VERIFIED** (absence).
- Only the action buttons have recorded hover and click interactions. **VERIFIED.**

### 4.2 Recorded prototype reactions

All prototype Product button reactions use `SMART_ANIMATE`, `resetScrollPosition: true`, custom cubic-bezier `(0.22, 1, 0.36, 1)`.

| Locale / viewport | Control (node) | Trigger | Action |
| --- | --- | --- | --- |
| EN Desktop | Add to cart `331:65488` | `ON_HOVER` | `CHANGE_TO` `159:18` (primary hover), `0.25s`, same easing |
| EN Desktop | Add to cart `331:65488` | `ON_CLICK` | `NAVIGATE` → Cart open `331:66305`, `0.6s`, same easing |
| EN Desktop | Buy now `331:65489` | `ON_HOVER` | `CHANGE_TO` `159:24` (secondary hover), `0.25s` |
| EN Desktop | Buy now `331:65489` | `ON_CLICK` | `NAVIGATE` → Cart open `331:66305`, `0.6s` |
| AR Desktop | Buy now `331:67599` (secondary) | `ON_HOVER` | `CHANGE_TO` `159:46` (secondary hover), `0.25s` |
| AR Desktop | Buy now `331:67599` | `ON_CLICK` | `NAVIGATE` → Cart open `331:68424`, `0.6s` |
| AR Desktop | Add to cart `331:67600` (primary) | `ON_HOVER` | `CHANGE_TO` `159:40` (primary hover), `0.25s` |
| AR Desktop | Add to cart `331:67600` | `ON_CLICK` | `NAVIGATE` → Cart open `331:68424`, `0.6s` |
| EN Mobile | Add to cart `331:66802` | `ON_HOVER` | `CHANGE_TO` `159:18` (primary hover), `0.25s` |
| EN Mobile | Add to cart `331:66802` | `ON_CLICK` | `NAVIGATE` → Cart open `331:67294`, `0.6s` |
| AR Mobile | Add to cart `331:68921` | `ON_HOVER` | `CHANGE_TO` `159:40` (primary hover), `0.25s` |
| AR Mobile | Add to cart `331:68921` | `ON_CLICK` | `NAVIGATE` → Cart open `331:69415`, `0.6s` |

- **No reactions** are recorded on the gallery, title, price, description, size pills, quantity stepper, or section root in any of the four prototype frames. **VERIFIED** (absence).
- The prototype destinations are screen frames only; actual routes, cart data, add/remove behavior, quantity limits, size selection persistence, and checkout behavior are **UNVERIFIED / OWNER DECISION** (§8.6).
- No focus/keyboard/disabled visual states exist for pills or steppers; accessible states must be implemented from existing tokens without inventing new colors. **UNVERIFIED visually / implementation requirement.**

## 5. Assets — VERIFIED source references

Temporary identifiers below are Figma image-fill hashes, not runtime URLs. The gallery image is not yet imported/listed in `docs/design-system-assets.md`; export original bytes and record durable local paths during implementation. Do not redraw or substitute artwork.

| Asset | Figma image-fill hash | Source nodes | Notes |
| --- | --- | --- | --- |
| Product gallery image | `49e84dcf7499d8d60d4ce9e2e69bd2e1fefc6573` | `326:13133` (EN Desktop), `326:13939` (AR Desktop), `328:17010` (EN Mobile), `328:17578` (AR Mobile); Day equivalents share the same fill | `FILL`, identity transform, scaling factor `1`. Desktop `600×600` radius `28`; Mobile `342×360` radius `22`. |
| Button arrows | — | EN primary `159:17`/`159:20`, secondary `159:23`/`159:26`; AR primary `159:39`/`159:42`, secondary `159:45`/`159:48`; Product instances `I326:13163;159:17`, `I326:13166;159:23`, `I326:13969;159:39`, `I326:13972;159:45`, `I328:17033;159:17`, `I328:17601;159:39` | Reuse existing local `arrow-en.svg`, `arrow-en-secondary.svg`, `arrow-ar.svg`, `arrow-ar-secondary.svg` (and documented Day arrow assets if Day theme requires them). Do not draw new icons. |

- **Asset comparison:** the Product Detail gallery fill hash `49e84dcf…` differs from the Home Locker Room `product-jersey.png` source image fill hash `286e6bb18c188a93516d12e367b8038e26175ab6` (`193:23080`, `193:23078`). Do not assume the existing local `product-jersey.png` is the same original file/crop; verify the intended asset during implementation (§8.8). **VERIFIED hash difference.**
- The section contains no other exported icons, illustrations, or decorative assets. **VERIFIED.**

## 6. Theme behavior — VERIFIED structure / UNVERIFIED live parity

- Night and Day Product sections are structurally and textually identical (`diffCount: 0`), with explicit variable modes: Night `VariableCollectionId:155:2 → 155:0`; Day → `155:1`. No child pins another mode. **VERIFIED.**
- Host frames fill with `bg/page`; the Product section itself is transparent. All token-bound colors resolve through the theme. **VERIFIED.**
- The only non-tokenized visual is the gallery image fill. **VERIFIED.**
- The mobile description defect remains token-bound to `accent/on` in both themes: invisible/low-contrast against Night `bg/page` (`#060A12`), dark on light in Day. It must be resolved before implementation. **VERIFIED / OWNER DECISION.**
- Live theme transitions and whether the same gallery crop should adapt by theme are **UNVERIFIED**; source shows one shared gallery image. **VERIFIED** (same hash in Night/Day).

## 7. Responsive and RTL behavior — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Composition | Two columns: Gallery `600×600` + Info `560` wide, `gap: 56`; padding `140/64/96/64`; height `836` | Stacked column, `gap: 16`, padding `132/24/40/24`; height `986` EN / `918` AR |
| Gallery | `600×600`, radius `28` | `342×360`, radius `22`; same image fill/crop mode |
| Label | Present; dot + text | Present; dot + text |
| Title | EN `48/1.10` 2 lines; AR `40/1.42` 1 line | EN `28/1.18` 2 lines; AR `24/1.45` 1 line |
| Price | `36px`; EN mixed Roboto/Space Grotesk; AR Roboto Bold | `28px`; both locales Roboto Bold |
| Description | Desktop body style, muted | Unbounded Medium `15/1.3`, `accent/on` (source defect) |
| Size / quantity labels | `SIZE` / `QUANTITY` present | Omitted |
| Pills / stepper | Desktop padding `11/18`, text `14/1.55` EN or `13/1.75` AR; height `46–47`/`44–45` | Mobile padding `10/14`, height `42`/`40`, text `13/1.55` |
| Actions | Quantity + Add to cart + Buy now (EN); Buy now + Add to cart + Quantity (AR) | Single full-width Add to cart button `342×54`; no Buy now |

### 7.2 RTL (AR) behavior

- **Desktop mirroring (VERIFIED):** AR Desktop places Info on the physical left at `x=64` and Gallery on the physical right at `x=680`; all copy inside Info is right-aligned within the `560`-wide column, with label dot, price, labels, and sizes anchored to the column’s physical right edge. This mirrors the EN two-column ordering while preserving the reference structure. No Arabic left-alignment defect was observed in the Product section. **VERIFIED.**
- **Mobile alignment (VERIFIED):** AR Mobile uses `align-items: flex-end`; label, title, price, description, sizes row, and quantity stepper align to the physical right content edge (`x=366`, `24px` from the frame’s right edge). Text nodes are `textAlignHorizontal: RIGHT` and containers have full available width (title/description `342`, labels/dot in a `142` row); use `text-align: start` under RTL at implementation. **VERIFIED.**
- **Size order vs quantity order (VERIFIED):** AR sizes mirror EN to physical left→right `XL, L, M, S`; AR quantity stepper remains physical left→right `−, 1, +` on both Desktop and Mobile, the same inside order as EN. AR Desktop actions row mirrors EN to physical left→right `Buy now, Add to cart, Quantity`; button arrows sit physically left of the Arabic labels. Confirm whether the stepper’s `−`/`+` sides should also mirror in RTL (§8.7). **OWNER DECISION if mirrored behavior is desired.**
- **Mixed direction:** prices use Western digits with `⃁`; keep the amount and currency glyph isolated so the glyph follows the amount in AR (`80.51 ⃁`) and precedes it in EN (`⃁ 80.51`). **DERIVED.**
- **Typography:** Arabic copy uses Readex Pro; AR titles/labels right-aligned. AR Mobile size/quantity glyphs use Space Grotesk Regular `13/1.55` (not Readex Pro) — an inconsistency with AR Desktop; see §8.3.

## 8. Open items and owner decisions

1. **Mobile description is unreadable / wrong typography (blocking).** EN Mobile `328:17016` and AR Mobile `328:17584` (and their structurally identical Day equivalents) use Unbounded Medium `15/1.3`, tracking `-0.5%`, fill `accent/on` `#060A12` over `bg/page` `#060A12` in Night. This differs from Desktop (`Space Grotesk Regular 16/1.55` EN / `Readex Pro Regular 16/1.75` AR, `text/muted`). **OWNER DECISION:** confirm the intended mobile body style and color; recommended correction is body-copy font for each locale with `text/muted` (likely EN Space Grotesk Regular and AR Readex Pro Regular, mobile size/line-height to be approved) instead of the Unbounded/accent-on style. Do not ship the current token/font pairing. **UNVERIFIED intended values.**
2. **AR size/quantity active state missing.** EN Desktop/Mobile show `M` and `1` active (`accent/default` fill, `accent/on` text); AR Desktop/Mobile show every size and stepper pill outlined with no active selection. **OWNER DECISION:** choose default selection per locale (recommended: mirror EN with `M` and `1` active, or define explicit AR default) or intentionally support unselected state; also confirm whether both size and quantity have required defaults before add-to-cart.
3. **AR Mobile size/quantity font inconsistency.** AR Desktop uses Readex Pro Regular `13/1.75`; AR Mobile uses Space Grotesk Regular `13/1.55` for `XL/L/M/S` and `−/1/+`. **OWNER DECISION:** confirm whether Latin glyphs/numerals should use Space Grotesk on mobile (as captured) or match Readex Pro with Desktop; preserve right alignment either way.
4. **Product title size overrides.** Verified Title sizes are EN Desktop `48`, AR Desktop `40`, AR Mobile `24` (vs DS H1 tokens `52`/`42`/`25`). **OWNER DECISION:** preserve these captured display sizes or use the DS typography tokens; do not silently substitute.
5. **EN Mobile price font.** EN Desktop splits `⃁` Roboto Bold and amount Space Grotesk Bold; EN Mobile uses Roboto Bold for the whole string; AR uses Roboto Bold. **OWNER DECISION:** confirm the intended price run split for each viewport/locale.
6. **Action behavior and destinations.** Prototype records both EN/AR Desktop Add to cart and Buy now navigating to the Cart open frame, and the single Mobile Add to cart navigating to Cart open. No add-to-cart logic, quantity update, size selection, or checkout behavior is defined; no reactions exist for size/quantity/gallery. **OWNER DECISION:** confirm production behavior/routes for Add to cart, Buy now (Desktop only), quantity increment/decrement limits, size selection state, and whether Mobile intentionally omits Buy now. **UNVERIFIED.**
7. **RTL stepper order.** AR Desktop/Mobile size pills are mirrored to `XL…S`, but quantity remains `−, 1, +` left→right. **OWNER DECISION:** keep the captured order (recommended if preserving Figma) or mirror `+`/`−` in RTL; confirm logical keyboard/accessibility labels.
8. **Gallery asset/provenance and interactions.** Gallery is a single static `FILL` image with no arrows/thumbnails/reactions. Its image-fill hash differs from the existing Home Locker Room `product-jersey.png` source hash. **OWNER DECISION / asset task:** confirm whether the gallery should use the same original artwork as Home Locker Room or a separate export, export durable local asset bytes, and confirm whether any gallery swipe/zoom/carousel is intended (none is recorded).
9. **Accessibility and interaction states.** No focus/hover/pressed/disabled states are defined for size pills or quantity stepper; buttons have hover variants only. **IMPLEMENTATION REQUIREMENT / OWNER DECISION:** add semantic controls, keyboard operation, focus-visible styling from existing DS tokens, and reduced-motion behavior without inventing colors. Visual states are **UNVERIFIED.**
10. **Label source casing.** Desktop text characters use `No.03`; Mobile uses `NO.03`; both have `textCase: UPPER`, so rendered copy is identical `LOCKER ROOM / NO.03`. Normalize the message catalog to one source string after confirmation; no visible change expected. **VERIFIED / minor.**
11. **Day-theme parity.** Day frames are structurally identical and mode-switched, with no pinned Night layers; all colors are token-bound except the gallery image, and edge cases (`glass/fill`, secondary hover, muted text contrast, the mobile description defect) should be verified against the approved Day palette. Live theme transitions are **UNVERIFIED.**

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No Tablet Figma design exists for the Product section. Any tablet layout is an engineering adaptation preserving the Desktop and Mobile endpoints.

- **Recommended range:** treat `768–1199px` as tablet; Desktop reference is a `1344`-wide content area with `64px` inline padding and a two-column split; Mobile reference is `390` wide with `24px` padding and a single column.
- **Layout:** at landscape/wide-tablet widths, use the two-column gallery + info composition, scaling gallery square dimensions fluidly and keeping the `56px` gap (or a proportional reduction); at portrait tablet widths, prefer the stacked Mobile composition with a larger gallery (preserving the `342:360` crop ratio or a slightly squarer ratio) and full-width controls so product details remain readable. Do not stretch Mobile typography or shrink Desktop controls below usable touch size (`54px` button height is the source target).
- **Typography:** scale between Desktop and Mobile verified endpoints (EN title `48 → 28` Unbounded SemiBold; AR title `40 → 24` Readex Pro SemiBold; labels `12`; price `36 → 28`; body `16` desktop style, subject to the owner’s mobile-description fix). Keep price glyph isolation and mixed-direction handling. These are engineering suggestions, not Figma-verified.
- **Controls:** keep pill radius `999`, inactive `border/strong` stroke, active `accent/default` fill after owner decision; keep `8px` pill gap and `6px` stepper internal gap; preserve at least `44px` touch targets. At portrait tablet include the Desktop `SIZE`/`QUANTITY` labels only if space allows or define an approved tablet label policy; do not silently add new labels if not approved. These are engineering suggestions, not Figma-verified.
- **RTL:** mirror the desktop column order (Gallery right, Info left with right-aligned Arabic within its column), keep Arabic text `text-align: start` at the physical right edge of its container, dot at physical right of the label, price amount then `⃁`, and apply the approved stepper order from §8.7 at all breakpoints. Use logical properties; verify every breakpoint for physical alignment. These are engineering suggestions, not Figma-verified.
- **Assets and motion:** use the approved local image export once provenance is confirmed; reuse existing local button arrow assets; add the standard scroll-reveal behavior only if the owner approves applying the project scroll-reveal rule to this section (no Figma reveal state exists here). Honor reduced-motion and keyboard focus. These are engineering suggestions, not Figma-verified.
- **No invented controls or content:** do not add thumbnails, wishlist, ratings, sale badges, extra buttons, delivery copy, or additional product data. These would be unverified additions.
