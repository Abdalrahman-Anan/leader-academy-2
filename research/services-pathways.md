# Concept 2 Services — Pathways (Floodlights) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, assets, variant states, and prototype interactions for the Services **Pathways — Floodlights** section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7` (`Motion · section states`). All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames, instances, and variant sets

| Locale / viewport | Prototype Services screen | Section instance | Component set (page `153:7`) | Instance size / placement |
| --- | --- | --- | --- | --- |
| EN Desktop | `184:4186` (`1440×3221`) | `198:27714` | `198:27713` — `C2 · EN Desktop · Services · Pathways` | `1344×1156` at `(96, 760)` |
| AR Desktop | `184:6984` (`1440×3010`) | `199:24316` | `199:24315` — `C2 · AR Desktop · Services · Pathways` | `1344×939` at `(0, 760)` |
| EN Mobile | `184:12055` (`390×3701`) | `199:29006` | `199:29005` — `C2 · EN Mobile · Services · Pathways` | `390×1153` at `(0, 640)` |
| AR Mobile | `184:14267` (`390×3560`) | `199:32888` | `199:32887` — `C2 · AR Mobile · Services · Pathways` | `390×1015` at `(0, 640)` |

Variant matrix (§2): each component set has 8 variants — `Gender=Men|Women` × `Lit=1|2|3|4`.

| Locale / viewport | Men Lit 1 | Men Lit 2 | Men Lit 3 | Men Lit 4 | Women Lit 1 | Women Lit 2 | Women Lit 3 | Women Lit 4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `198:27017` | `198:27104` | `198:27191` | `198:27278` | `198:27365` | `198:27452` | `198:27539` | `198:27626` |
| AR Desktop | `199:23619` | `199:23706` | `199:23793` | `199:23880` | `199:23967` | `199:24054` | `199:24141` | `199:24228` |
| EN Mobile | `199:28557` | `199:28613` | `199:28669` | `199:28725` | `199:28781` | `199:28837` | `199:28893` | `199:28949` |
| AR Mobile | `199:32423` | `199:32481` | `199:32539` | `199:32597` | `199:32655` | `199:32713` | `199:32771` | `199:32829` |

- Final UI Day frames exist as static captures: EN Desktop `183:4311` (Pathways `183:4326`), AR Desktop `183:5800`, EN Mobile `183:7701`, AR Mobile `183:9334`. Day-theme differences are covered in §7. **VERIFIED**.
- Section order: Hero → **Pathways — Floodlights** → Final whistle CTA → Footer; the section sits immediately below the `760px`-tall hero. **VERIFIED**.
- There is no `Hidden`/`Shown` entry state; the section's state space is entirely `Gender` × `Lit`. **VERIFIED**.

## 1. Structure and layout — VERIFIED

### 1.1 Desktop (`1344×1156` EN / `1344×939` AR)

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `198:27017` / `199:23619` | `1344` wide; column, `gap: 40`; `padding: 110px 64px`; `align-items: flex-start` | `1344` wide; column, `gap: 40`; `padding: 110px 64px`; `align-items: flex-end` |
| Heading row | `198:27018` / `199:23620` | `1216×204`; `flex`, `justify-content: space-between`, `align-items: flex-end` | `1216×94`; same, RTL ordering (title block on the right, toggle on the left) |
| Title block (`Left`) | `198:27019` / `199:23626` | `(0,0)` `640×204` | `(576,0)` `640×94`; `text-align: right` |
| Section label | `198:27020` / `199:23627` | `(0,0)` `115×17`: `8×8` dot at `(0,4.5)` + label at `(18,0)` | label right-aligned with dot to the right of the text (`dot` at `x=55` inside a `63`-wide label frame) |
| Heading text | `198:27023` / `199:23630` | `(0,33)` `640×171` (3 lines) | `(0,34)` `640×60` (1 line) |
| Gender segment | `198:27024` / `199:23621` | `(1028,159)` `188×45`; bottom-aligned in the heading row | `(0,46)` `167×48`; left side of the heading row |
| Cards row (`Lights — Men`) | `198:27029` / `199:23631` | `1216×692`; `flex`, `gap: 16`, `align-items: flex-start` | `1216×585`; `flex`, `gap: 16`, `justify-content: flex-end`, `align-items: flex-start` |

- Section background is transparent over `bg/page`; the section introduces no wrapper fill or border. **VERIFIED**.
- Card columns are `flex: 1 0 0` with `min-width: 1px` and `overflow: clip`; in EN the four cards occupy `x=0 / 308.75 / 616.5 / 924.25` (each ≈`292` wide, `16` gaps); in AR the DOM order is reversed (Pathway 4 → 1 left-to-right) with Pathway 1 at the right edge (`x=923.25`). **VERIFIED**.
- Cards are **not** equal height: each shrinks to its own content. Heights measured: EN Desktop cards 1–4 = `629 / 692 / 628 / 653`; AR Desktop = `563 / 585 / 562 / 562`. This produces uneven bottom edges in the row. **VERIFIED**.
- Section height is driven by the tallest card: EN `110 + 204 + 40 + 692 + 110 = 1156`; AR `110 + 94 + 40 + 585 + 110 = 939`. **VERIFIED**.

### 1.2 Mobile (`390×1153` EN / `390×1015` AR)

| Element | Node (EN / AR) | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Root | `199:28557` / `199:32423` | `390` wide; column, `gap: 16`; `padding: 56px 24px`; `align-items: flex-start` | `390` wide; column, `gap: 16`; `padding: 56px 24px`; `align-items: flex-end` |
| Section label | `199:28558` / `199:32424` | `(24,56)` `115×17`; dot at left | `(303,56)` `63×18`; dot at right; `justify-content: flex-end` |
| Heading | `199:28561` / `199:32427` | `(24,89)` `342×99` | right-anchored `342×36` |
| Gender segment | `199:28562` / `199:32428` | `(24,204)` `188×45` | `(199,142)` `167×48` |
| Cards list | `199:28567…` / `199:32433…` | column of 4 cards, each `342` wide at `x=24`, `y=265 / 462 / 679 / 896`, `gap: 16` | each `342` wide at `x=24`, `y=206 / 399 / 591 / 783`, `gap: 16` |

- Mobile turns the row into a **vertical stack** of full-width cards. Card heights: EN `181 / 201 / 201 / 201`; AR `177 / 176 / 176 / 176`. **VERIFIED**.
- Each mobile card is a horizontal pair: media `112×150` on the inline-start side and the text column on the inline-end side (EN: media left at `x=13.5`, info at `x=139.5`; AR: info at `x=13.5`, media right at `x=216.5`). **VERIFIED**.
- Mobile cards drop the media index chip, the level chip, and the age chip; the index and level merge into one accent-coloured line at the top of the info column, and the age becomes a plain muted line. **VERIFIED**.
- Section height: EN `56 + 17 + 16 + 99 + 16 + 45 + 16 + (181+201+201+201) + 3×16 + 56 = 1153`; AR `56 + 18 + 16 + 36 + 16 + 48 + 16 + (177+176+176+176) + 3×16 + 56 = 1015`. **VERIFIED**.

### 1.3 Card anatomy

| Part | Desktop | Mobile |
| --- | --- | --- |
| Card container | `bg/surface #0c1322`; radius `24`; `flex-col`, `overflow: clip`; border 1px `border/default #1c2740` unlit / 1.5px `accent/default #c8ff2e` lit | `bg/surface`; radius `20`; `flex-row`, `gap: 14`, `padding: 12`; border 1px default unlit / 1.5px accent lit |
| Media | full card width (`289.75` inside borders) × `300` tall; `bg/page`; `overflow: clip`; contains `Photo`, `Floodlight`, `Dim` | `112×150` fixed; contains `Image / path-*` + `Dim`; **no Floodlight layer** |
| Index chip on media | absolute at `(16,16)` (EN) / `right: 16` (AR); `glass/fill`, `1px glass/stroke`, radius `8`, padding `12×7` | not present (merged into info line) |
| Info block | `padding: 24`; column, `gap: 12` | inline-end column, `189` wide; no padding; content offset `13.5` from card edge |
| Tags row | `flex-wrap`, `gap: 6`; level chip then age chip | plain text lines (see §4.2) |
| View More | text-only control, `height: 32`, `gap: 12`, radius `999`, no fill/border; `15×14` arrow | same; `102×32` (EN) / `110×32` (AR) |

- Level chip: `accent/glow #c8ff2e38` fill, `1px accent/default` border, radius `8`, padding `12×7`, label `text/accent`.
- Age chip: transparent fill, `1px border/strong #2c3a58` border, radius `8`, padding `12×7`, label `text/primary`.
- The `Dim` overlay sits above the photo: `#060a12` at `0` opacity on the lit card, `55%` on unlit desktop cards, `45%` on unlit mobile cards. **VERIFIED**.
- The `Floodlight` overlay (lit cards only on desktop) is a top-down lime gradient `from #c7ff2e59 via #c7ff2e0d 60% to #c7ff2e00`, covering the full media box. **VERIFIED**.

## 2. Variant states and state model — VERIFIED

### 2.1 `Lit` (floodlight focus)

The `Lit=1..4` variant lights exactly one card. Verified rendered state for `Lit=N`:

| Card | Border | Floodlight | Dim |
| --- | --- | --- | --- |
| Card N (lit) | `1.5px accent/default #c8ff2e`; rendered as a non-interactive `div` | visible | `opacity: 0` |
| All other cards | `1px border/default #1c2740`; rendered as `<button>` | hidden (`opacity: 0`) | desktop `opacity: 55`; mobile `opacity: 45` |

- Figma generates these variants with a conditional helper (`isMenAnd2`, etc.) so the exported class strings contain both branches; only one branch resolves per variant. The table above is the resolved state, confirmed by the Lit=1 and Lit=2 captures. **VERIFIED**.
- Only one card is lit at a time — selecting a new card removes the accent border and floodlight from the previous one. **VERIFIED**.
- Default state on load is `Lit=1` (first card lit) for both genders and all four locales. **VERIFIED**.
- Mobile has no floodlight gradient layer: the lit state on mobile is expressed only by the accent border and removing the `45%` dim. **VERIFIED**.

### 2.2 `Gender` (Men / Women)

- The toggle swaps the component between the `Gender=Men` and `Gender=Women` variant of the same `Lit` value (e.g. `Lit=2 Men` → `Lit=2 Women`) with a `0.5s` `SMART_ANIMATE`. **VERIFIED**.
- The two genders share identical card copy, chips, levels, ages, and titles; only the four media images change. **VERIFIED**.
- Verified card copy is identical between genders: e.g. EN `198:27365` (Women Lit 1) contains the same `BALL MASTERY` / `Ages: 10–12` text nodes as `198:27017` (Men Lit 1). **VERIFIED**.

## 3. Content and copy — VERIFIED

### 3.1 Section header and toggle

| Element | EN | AR |
| --- | --- | --- |
| Section label | `OUR PATHWAYS` | `مساراتنا` |
| Heading | `FOOTBALL PATHWAYS FOR EVERY PLAYER` | `مسارات كرة قدم لكل لاعب` |
| Segment option 1 (active by default) | `Men` | `رجال` |
| Segment option 2 | `Women` | `نساء` |

- In AR the toggle keeps the same physical order as EN: `نساء` (Women) on the left, `رجال` (Men) on the right; `رجال` is the initially active option. **VERIFIED**.
- AR segment options are rendered right-aligned in the DOM (`Women` listed first, `Men` second, both `justify-end`). **VERIFIED**.

### 3.2 Pathway cards (identical Men/Women copy, EN and AR)

| # | Index | Level | Age | Title | Tagline | Description | CTA |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `01 / 04` | `ALL LEVELS` | `Ages: 10–12` | `BALL MASTERY` | `Build confident control and technique` | `Develop close control, passing, and first touch through progressive football coaching tailored to your experience.` | `View More` |
| 2 | `02 / 04` | `INTERMEDIATE` | `Ages: 13–15` | `GAME INTELLIGENCE` | `Read the game and make better decisions` | `Build football awareness, movement off the ball, and quick decision-making through coached drills and small-sided play.` | `View More` |
| 3 | `03 / 04` | `ELITE` | `Ages: 16–18` | `MATCH READINESS` | `Prepare for the pace of competition` | `Practice football-specific movement, positioning, and match preparation in a supportive training environment.` | `View More` |
| 4 | `04 / 04` | `ADVANCED` | `Ages: 19–21` | `ELITE PERFORMANCE` | `Take your football performance further` | `Refine advanced technique, tactical execution, and match performance through structured football coaching.` | `View More` |

Arabic (same order):

| # | Index | Level | Age | Title | Tagline | Description | CTA |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `01 / 04` | `جميع المستويات` | `الأعمار: 10–12` | `إتقان الكرة` | `ابنِ تحكمًا واثقًا وتقنية ثابتة` | `طوّر التحكم القريب والتمرير واللمسة الأولى عبر تدريب متدرّج يناسب خبرتك.` | `عرض المزيد` |
| 2 | `02 / 04` | `متوسط` | `الأعمار: 13–15` | `فهم اللعب` | `اقرأ الملعب واتخذ قرارات أفضل` | `طوّر الوعي بكرة القدم، والتحرك دون كرة، وسرعة اتخاذ القرار عبر تدريبات موجّهة ومباريات مصغّرة.` | `عرض المزيد` |
| 3 | `03 / 04` | `نخبة` | `الأعمار: 16–18` | `الجاهزية للمباريات` | `استعد لإيقاع المنافسة` | `تدرّب على الحركة والتمركز والاستعداد للمباريات في بيئة تدريب داعمة.` | `عرض المزيد` |
| 4 | `04 / 04` | `متقدم` | `الأعمار: 19–21` | `الأداء المتقدم` | `ارتقِ بأدائك الكروي أبعد` | `صقل التقنية المتقدمة والتنفيذ التكتيكي وأداء المباريات عبر تدريب منظّم.` | `عرض المزيد` |

- **Desktop** renders index, level, and age as three separate chips (index chip on the media at the inline-start top corner; level and age chips in the `Tags` row of the Info block). **Mobile** renders the first line as `01 / 04 · ALL LEVELS` (EN) / `01 / 04 · جميع المستويات` (AR) as one accent-coloured text line, and the age as a plain muted line. **VERIFIED**.
- Arabic age labels use the Arabic word `الأعمار:` with Latin digits and en-dash (`10–12`). **VERIFIED**.
- EN mobile title strings are the same as desktop; AR mobile titles are the same as AR desktop. **VERIFIED**.
- AR desktop `Tags` row order in the DOM is level chip then age chip, physically level at `x=78.75` and age at `x=182.75` inside a `241.75`-wide right-aligned row. **VERIFIED**.

## 4. Typography and styling — VERIFIED

### 4.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12px / 1.4`, tracking `8%`, uppercase, `text/accent #c8ff2e`; dot `8×8 accent/default`, radius `2`; gap `10` | Readex Pro Medium `12px / 1.5`, `text/accent`; dot `8×8 accent/default`, radius `2` |
| Heading | Unbounded SemiBold `52px / 1.1`, tracking `-1.5%`, `text/primary` | Readex Pro SemiBold `42px / 1.42`, `text/primary` |
| Segment container | `padding: 4`, `gap: 4`, radius `999`, `1px border/strong #2c3a58` | same |
| Segment option | `padding: 22×10`, radius `999`; label Space Grotesk Bold `15px`, `line-height: none`; active `bg accent/default` + `accent/on`; inactive transparent + `text/muted` | label Readex Pro SemiBold `15px / 1.2`; same active/inactive colours and sizes (`167×48`) |
| Index chip label | JetBrains Mono Medium `12px / 1.4`, tracking `8%`, uppercase, `text/primary` | Readex Pro Medium `12px / 1.5`, `text/primary` |
| Level chip label | JetBrains Mono Medium `12px / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12px / 1.5`, `text/accent` |
| Age chip label | JetBrains Mono Medium `12px / 1.4`, tracking `8%`, uppercase, `text/primary` | Readex Pro Medium `12px / 1.5`, `text/primary` |
| Card title | Unbounded Medium `19px / 1.3`, tracking `-0.5%`, `text/primary` | **Unbounded Medium `19px / 1.3`** assigned to Arabic — **font defect** (see §9) |
| Tagline | Space Grotesk Regular `16px / 1.6`, `text/primary` | Readex Pro Regular `15px / 1.8`, `text/primary` |
| Description | Space Grotesk Regular `14px / 1.55`, `text/muted` | Readex Pro Regular `13px / 1.75`, `text/muted` |
| View More | Space Grotesk Bold `15px`, `line-height: none`, `text/primary`; `15×14` arrow after the label | Readex Pro SemiBold `15px / 1.2`, `text/primary`; `15×14` arrow **before** the label (RTL) |

### 4.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12px / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12px / 1.5`, `text/accent` |
| Heading | Unbounded SemiBold `28px / 1.18`, tracking `-0.8%`, `text/primary`; `342×99` (3 lines) | Readex Pro SemiBold `25px / 1.45`, `text/primary`; `342×36` (1 line) |
| Segment | same styling as desktop (`188×45`; options `76×35` / `98×35`) | same as desktop (`167×48`; options `75×38` / `78×38`) |
| Card index/level line | JetBrains Mono Medium `10px / 1.4`, tracking `8%`, uppercase, **`text/accent`** | Readex Pro Medium `12px / 1.5`, **`text/accent`** |
| Card title | Unbounded Medium `16px / 1.3`, tracking `-0.5%`, `text/primary` | **Unbounded Medium `16px / 1.3`** assigned to Arabic — **font defect** |
| Age line | Space Grotesk Regular `12px / 1.55`, `text/muted`, no chip | **Space Grotesk Regular `12px / 1.55`** assigned to Arabic — **font defect** |
| Description | Space Grotesk Regular `14px / 1.55`, **`text/primary`** | Readex Pro Regular `13px / 1.75`, **`text/primary`** |
| View More | Space Grotesk Bold `15px`, `text/primary`, arrow after the label; `102×32` | Readex Pro SemiBold `15px / 1.2`, arrow before the label; `110×32` |

- Mobile descriptions switch from `text/muted` (desktop) to `text/primary` on both locales; mobile taglines are replaced by the age line and the information hierarchy is compressed to: index/level → title → age → description → View More. **VERIFIED**.
- All colours and font roles correspond to existing tokens (`accent/default`, `accent/on`, `accent/glow`, `text/accent`, `text/primary`, `text/muted`, `border/default`, `border/strong`, `glass/fill`, `glass/stroke`, `bg/surface`, `bg/page`). No new tokens are introduced by this section. **VERIFIED**.

## 5. Interactions and prototype behaviour — VERIFIED

### 5.1 Gender toggle

| Trigger | Action | Timing |
| --- | --- | --- |
| `Option / Women` (when Men active) | `CHANGE_TO` the same-`Lit` Women variant (`198:27365` Lit 1 EN D, `198:27452` Lit 2, …; AR `199:23967` etc.; mobile equivalents); `SMART_ANIMATE` | `0.5s` |
| `Option / Men` (when Women active) | `CHANGE_TO` the same-`Lit` Men variant; `SMART_ANIMATE` | `0.5s` |
| Click on the already-active option | `SET_VARIABLE` only (no variant change) | — |
| Both options, every variant | `SET_VARIABLE`: BOOLEAN `VariableID:325:3217`, BOOLEAN `VariableID:325:3218`, FLOAT `VariableID:372:42155` (the float is reset to `0`) | — |

- Variable **names** were not resolved from the inspected data; only IDs and value types are verified. The float is reset to `0` when gender changes, which is consistent with the `Lit` index resetting — but the exact variable semantics are **UNVERIFIED**.
- Gender switching preserves the currently lit card (`Lit=2 Men` → `Lit=2 Women`). **VERIFIED**.

### 5.2 Card lighting

| Locale / viewport | Trigger | Action | Timing |
| --- | --- | --- | --- |
| Desktop EN/AR | `MOUSE_ENTER` on each unlit `Pathway / N` card | `CHANGE_TO` that card's `Lit=N` variant (same gender); `SMART_ANIMATE` | `0.55s` |
| Mobile EN/AR | `ON_CLICK` on each unlit `Pathway / N — Gender` card | `CHANGE_TO` that card's `Lit=N` variant; `SMART_ANIMATE` | `0.55s` |
| All | the lit card | no interaction; rendered as a plain `div`, not a button | — |

- The card hover/click replaces the whole section instance with another variant — a persistent state change, not a transient hover highlight. There is **no `MOUSE_LEAVE` / unlight action**: once a card is lit it stays lit until another card is selected or gender changes. **VERIFIED**.
- Unlit desktop cards and all mobile cards other than the lit one are `<button>` elements (cursor pointer); the lit card is not focusable as a button. **VERIFIED**.
- No keyboard-specific interactions are recorded; the prototype relies on native button activation. **VERIFIED** (absence) / focus styling of the card is **UNVERIFIED**.

### 5.3 View More

| Locale / viewport | Trigger | Action | Timing |
| --- | --- | --- | --- |
| EN Desktop | `ON_HOVER` | `CHANGE_TO` `159:30` (`Button / View More` hover variant) | `0.25s` SMART_ANIMATE |
| AR Desktop | `ON_HOVER` | `CHANGE_TO` `159:52` | `0.25s` |
| EN Mobile | `ON_HOVER` | `CHANGE_TO` `159:30` | `0.25s` |
| AR Mobile | `ON_HOVER` | `CHANGE_TO` `159:52` | `0.25s` |
| All (only in `Lit=1` variants) | `ON_CLICK` | `NAVIGATE_TO` Service detail — EN Desktop `331:65832`, EN Mobile `331:66994`, AR Desktop `331:67951`, AR Mobile `331:69115` | `0.6s` |

- **Source defect:** the `ON_CLICK` navigation action exists only on the `View More` instances of the `Lit=1` variants (`198:27017`, `198:27365`, `199:23619`, `199:23967`, `199:28557`, `199:28781`, `199:32423`, `199:32655`). In every `Lit=2`, `Lit=3`, and `Lit=4` variant, all `View More` instances have only the `ON_HOVER` action — captured on `198:27104`, where all eight buttons (`198:27133`, `198:27150`, `198:27167`, `198:27184`, `331:60100`, `331:60117`, `331:60134`, `331:60151`) return hover-only records. **VERIFIED (defect)**.
- All four pathway cards in all four locales navigate to a single shared Service detail frame; there is no per-pathway destination in the prototype. **VERIFIED** / runtime route mapping is **OWNER DECISION** (§9).

## 6. Assets — VERIFIED

Media images (same files across desktop and mobile; desktop renders them full-width `~290×300`, mobile crops them into `112×150`):

| Card | Men image | Women image |
| --- | --- | --- |
| 1 — Ball Mastery | `e04703dff871278c.png` | `483d089b19d97056.png` |
| 2 — Game Intelligence | `255fc12555ea8daf.png` | `db1e1372c932e215.png` |
| 3 — Match Readiness | `7c80e9cb19500c4d.png` | `93fa9cff0b67fcb2.png` |
| 4 — Elite Performance | `ea71a23e67a654d2.png` | `ea9cd0c857e5d674.png` |

- Asset source nodes: desktop `Photo` within each card's `Media` (e.g. card 1 `198:27030` → `Media` `198:27031` → `Photo`), mobile `Image / path-ball`, `Image / path-intel`, `Image / path-match`, `Image / path-elite` (`199:28569`, `199:28578`, `199:28588`, `199:28598` for EN Men Lit 1). **VERIFIED**.
- AR uses the same eight files as EN (verified in `199:23619`: card 4 `ea71a23e…`, card 3 `7c80e9cb…`, card 2 `255fc125…`, card 1 `e04703df…`). **VERIFIED**.
- `View More` arrow: EN `e15318fc1b5c5c45.svg`; AR `409ea785803bb0a4.svg` (mirrored export, arrow placed before the label). Element node `15×14`. **VERIFIED**.
- No dedicated chip/segment icons exist; the section label dot is a `rounded-rectangle` vector (`8×8`, radius `2`, `accent/default`), not an exported asset. **VERIFIED**.
- Cards contain **no** per-card `Floodlight` SVG asset: the floodlight is a CSS linear-gradient overlay, not an image export. **VERIFIED**.

## 7. Theme behaviour — VERIFIED / UNVERIFIED

- Day frames (`183:4311`, `183:5800`, `183:7701`, `183:9334`) reuse the same dark tokens (`bg/surface #0c1322`, `bg/page #060a12`, `text/primary #eef3ff`, `text/muted #8b97ae`, `accent/default #c8ff2e`) for this section; the section does not introduce a light-theme palette. **VERIFIED**.
- The Day frames are static captures of the component; whether the Day build keeps the hover/click lighting interactions is **UNVERIFIED** at the section level (interaction records inspected live on page `153:7` prototype variants).
- No theme-specific state or variant exists in the 8-variant matrix. **VERIFIED**.

## 8. Responsive and RTL behaviour

### 8.1 Desktop → Mobile differences (VERIFIED)

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Section padding | `110px 64px`, gap `40` | `56px 24px`, gap `16` |
| Heading | left block `640` wide + toggle bottom-aligned right | stacked: label → title → toggle, all `align-items` start/end |
| Heading size | EN `52px` / AR `42px` | EN `28px` / AR `25px` |
| Card layout | 4-column flex row, `gap: 16`, `flex: 1` | vertical stack, `gap: 16`, full width |
| Card shape | `flex-col`, radius `24`, media `300` tall on top | `flex-row`, radius `20`, `padding: 12`, media `112×150` on inline-start |
| Chips | index chip on media + level chip + age chip | merged `index · level` accent line + plain age line |
| Lit treatment | accent border + lime floodlight gradient + remove dim | accent border + remove dim (no floodlight) |
| Unlit dim | `55%` | `45%` |
| Light trigger | `MOUSE_ENTER` | `ON_CLICK` |
| Description colour | `text/muted` | `text/primary` |

### 8.2 RTL (AR) behaviour — VERIFIED

- Root uses `align-items: flex-end`; heading row places the title block on the right and the toggle on the left (`justify-content: space-between` with reversed DOM order). **VERIFIED**.
- Section label is right-aligned with the dot to the right of the text. **VERIFIED**.
- Desktop cards are ordered right-to-left (Pathway 1 rightmost at `x=923.25`); spacing is identical (`16`). **VERIFIED**.
- Media overlay chips anchor to the right edge (`right: 16`); the `Tags` row is right-aligned. **VERIFIED**.
- Mobile cards mirror: media moves to the right (`x=216.5`), info to the left (`x=13.5`), and every text line/View More is right-aligned within the info column. **VERIFIED**.
- `View More` uses the mirrored arrow (`409ea785803bb0a4.svg`) placed before the label; the label is Readex Pro SemiBold `15/1.2`. **VERIFIED**.
- Segment options are right-aligned (`justify-end`); `رجال` stays the initially active option on the right side. **VERIFIED**.
- Arabic text uses `dir="auto"` and Readex Pro with `fontVariationSettings: "HEXP" 0` where set. **VERIFIED**.

## 9. Open items and owner decisions

1. **Arabic card titles use a Latin display font.** All AR card titles on both viewports (`199:23645`, `199:23662`, `199:23679`, `199:23696`, `199:32436`, `199:32445`, `199:32455`, `199:32465`) are assigned `Unbounded Medium 19/1.3` (desktop) / `16/1.3` (mobile), while the AR heading and body copy use Readex Pro. Unbounded has no Arabic coverage, so Arabic titles would render in a system fallback. **OWNER DECISION:** confirm the intended Arabic card-title style (recommended: Readex Pro SemiBold or Medium at the equivalent size, matching `C2/AR` typography tokens).
2. **Arabic age line uses a Latin font.** AR mobile age lines (`199:32437` and siblings) are assigned `Space Grotesk Regular 12/1.55`, which also lacks Arabic coverage; AR desktop uses Readex Pro chips for the same content. **OWNER DECISION:** confirm Readex Pro for the Arabic mobile age line (recommended: `Readex Pro Regular 12`) and whether it should use `text/muted` as in EN or a different hierarchy.
3. **View More click action missing in `Lit=2..4` variants.** The prototype drops the `ON_CLICK` navigate action on every card after any card is lit. **OWNER DECISION:** confirm runtime behaviour — all cards' View More should remain navigable regardless of which card is lit (recommended), since this is a prototype wiring gap, not a design intent.
4. **Single destination for all four pathways.** Every `View More` navigates to one generic Service detail frame. **OWNER DECISION:** confirm whether each pathway should map to its own service detail route/slug or all share one detail page, and what the four destinations are.
5. **Unequal card heights on desktop.** Cards shrink to content (`629/692/628/653` EN; `563/585/562/562` AR), so the row's bottom edge is ragged and the lit border changes height between cards. **OWNER DECISION:** confirm whether desktop cards should stay content-height (as designed) or stretch to the tallest card for a stable bottom edge (recommended for layout stability, but not what Figma shows).
6. **Persistent lit state vs restorable default.** The prototype has no way to return to `Lit=1` except reload or gender switch; hovering a card permanently changes the state. **OWNER DECISION:** confirm runtime should remember the last-hovered/selected card for the session, and whether initial state is always `Lit=1`.
7. **Segment variables unresolved.** `VariableID:325:3217`, `325:3218` (BOOLEAN) and `VariableID:372:42155` (FLOAT) have no resolved names. **UNVERIFIED** — confirm whether they map to `genderIsMen`, `genderIsWomen`, and `litIndex`, or should be replaced by component state in implementation.
8. **Source layer defect (hidden duplicates).** In the EN Men mobile variants, hidden `Pathway / N — Women` copies are offset by one card slot (e.g. `331:61238` at `y=462`, `331:61268` at `y=1113`, beyond the `1153`-tall frame). Invisible in rendering, but any code generation from these nodes must not reproduce the offset. **VERIFIED (defect)** — no owner decision needed unless the hidden copies were intentional.
9. **Section assets.** The eight pathway photos and the two arrow SVGs need durable local exports and provenance entries (desktop photos render at `~290×300`, mobile at `112×150`; check that the source files are large enough for the desktop crop). **UNVERIFIED** until exported.
10. **Focus/keyboard states.** No keyboard focus or active/pressed states are represented for the segment buttons, cards, or View More. **OWNER DECISION** at implementation time (use the shared focus-visible pattern).
11. **Theme:** Day-theme interaction parity for this section is **UNVERIFIED**; the section introduces no light-theme tokens.

## 10. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for Pathways. Any tablet layout is an engineering adaptation that must preserve the verified endpoints.

- **Recommended range:** `768–1199px`; verified desktop content width is `1344`, mobile is `390`.
- **Grid:** keep four columns while each card is at least ~`190px` wide; below that switch to a 2×2 grid (recommended at tablet portrait) rather than the mobile single-column stack, so all four pathways remain visible without a very long scroll.
- **Heading:** keep the desktop heading row (`title` + toggle bottom-aligned) at tablet landscape; at portrait stack them as on mobile but keep the desktop type sizes scaled between the two endpoints (EN heading ~`36–42px`, AR ~`30–34px`).
- **Cards at 2×2:** retain the desktop vertical card anatomy (media on top, chips, title, tagline, description, View More) at reduced media height (~`200–220px`); cards in the same row should share a height to avoid a ragged grid (see §9.5).
- **Interaction:** tablet is pointer-capable, so the desktop `hover`/`mouseenter` lighting model applies at tablet landscape; for touch-primary tablets a tap-to-light fallback (the mobile `ON_CLICK` pattern) is recommended. This is an engineering decision, not Figma-verified.
- **Padding:** keep `64px` inline padding at landscape; reduce to `32–40px` at portrait.
- **RTL:** mirror the grid (Pathway 1 at the inline start / right) and keep the arrow-before-label ordering and right-aligned text at every breakpoint.
- These choices are engineering judgement only and must not be described as Figma-verified.
