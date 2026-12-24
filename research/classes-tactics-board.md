# Concept 2 Classes — Tactics Board — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, assets, variant states, and prototype interactions for the Classes **Tactics board** section (`Class=1..4` switchable board) in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames, instances, and variant sets

| Locale / viewport | Prototype Classes screen | Section instance on screen | Component set (page `153:7`) | Instance size / placement |
| --- | --- | --- | --- | --- |
| EN Desktop | `184:4439` (`1440×2308`) | `198:28160` (`Class=1`) | `198:28159` — `C2 · EN Desktop · Classes · Tactics board` | `1344×642` at `(96, 361)` |
| AR Desktop | `184:7237` (`1440×2317`) | `199:24762` (`Class=1`) | `199:24761` — `C2 · AR Desktop · Classes · Tactics board` | `1344×670` at `(0, 336)` |
| EN Mobile | `184:12241` (`390×3329`) | `199:29353` — `Tactics board wrap` | `199:29352` — `C2 · EN Mobile · Classes · Tactics board` | `390×971` at `(0, 450)` |
| AR Mobile | `184:14453` (`390×3163`) | `199:33233` — `Tactics board wrap` | `199:33232` — `C2 · AR Mobile · Classes · Tactics board` | `390×896` at `(0, 362)` |

Variant matrix — each component set has 4 variants (`Class=1..4`):

| Locale / viewport | `Class=1` (default) | `Class=2` | `Class=3` | `Class=4` |
| --- | --- | --- | --- | --- |
| EN Desktop | `198:27903` | `198:27967` | `198:28031` | `198:28095` |
| AR Desktop | `199:24505` | `199:24569` | `199:24633` | `199:24697` |
| EN Mobile | `199:29140` | `199:29193` | `199:29246` | `199:29299` |
| AR Mobile | `199:33020` | `199:33073` | `199:33126` | `199:33179` |

- Final UI frames: EN Desktop Night page `173:402` (board `173:416` `1344×670`), Day page `183:4473` (board `183:4487`); AR Desktop Night page `176:1693` (board `176:1707`), Day page `183:5962` (board `183:5976`); EN Mobile Night page `181:217` (board `181:229`), Day page `183:7827` (board `183:7839`-series); AR Mobile Night page `182:3459` (board `182:3471`), Day page `183:9460` (board `183:9472`). **VERIFIED**.
- Section order on the Classes page: **Hero → Tactics board → Final whistle — CTA → Footer**; the board sits immediately below the hero. **VERIFIED**.
- There is no `Hidden`/`Shown` entry state and no `Gender` variant; the state space is entirely `Class=1..4`. Default variant is `Class=1`. **VERIFIED**.

## 1. Structure and layout — VERIFIED

Desktop = **Pitch** (left in EN, right in AR) + **Class panel** (Pass card, CTA, Legend). Mobile = **Pitch** on top, then **Pass card** (with CTA inside the Pass), then **Class chips** (no Legend rows). The section background is transparent over `bg/page`.

### 1.1 Desktop root and columns (`1344` wide)

| Element | Node (EN C1 / AR C1) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `198:27903` / `199:24505` | `1344×642`; row, `gap: 24`, `align-items: flex-start`, `padding: 0 64px 110px`; fixed height `642` | `1344×670` (auto/content); row, `gap: 24`, `align-items: flex-start`, `justify-content: flex-end`, `padding: 0 64px 110px` |
| Pitch | `198:27904` / `199:24538` | `(64,0)` `820×560`; `bg #0a211a`; radius `28`; `overflow: clip`; `flex: 1` | `(460,0)` `820×560`; same styling |
| Class panel | `198:27933` / `199:24506` | `(908,0)` `372` wide; `height: 100%` → `532` (root fixed height minus `pb 110`) | `(64,0)` `372` wide, `self-stretch` → `560` |

- DOM order is Pitch then Class panel in both locales; EN lays them left-to-right; AR uses `justify-content: flex-end` so the panel is on the left (`x=64`) and the Pitch on the right (`x=460`). **VERIFIED**.
- **Height defect on EN Desktop:** the component root is fixed at `642`, so the panel is `532` high. In `Class=1` the panel content ends at `y=532` (`Legend` at `316`, height `216`). In `Class=2..4` the Pass card grows to `332` (the class title wraps to two lines), pushing `Legend` to `y=348`, ending at `y=564` — `32px` past the panel and root height. Final UI frames and the AR component use `670` instead. **VERIFIED (source defect)** (see §9).

### 1.2 Desktop Pitch anatomy (`820×560`, radius `28`, `#0a211a`)

| Layer | Node (EN C1 / AR C1) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Pitch lines | `198:27905` / `199:24539` | `(36,36)` `748×488`; `f4b4ff00814fe98a.svg` | `right: 36px; top: 36px` `748×488`; same asset |
| Centre circle | `198:27906` / `199:24540` | `(335,205)` `150×150`; `34a4e99b8063d5a0.svg` | `right: 335px; top: 205px` `150×150`; same asset |
| Stripes | 8 × `Stripe` | `102.5×560` full-height stripes at `x=0 / 102.5 / 205 / 307.5 / 410 / 512.5 / 615 / 717.5`, alternating `#ffffff00` / `#ffffff03` | same 8 stripes anchored from the right (`right: 0 / 102.5 / … / 717.5`) |
| Runs | `198:27915` / `199:24549` | `(200,160)` `460×230`; `69084f9874545fc3.svg` | `right: 200px; top: 160px` (physical `x=160`) `460×230`; same asset |
| HUD ticks | `198:27932` / (AR equivalent) | `(16,16)` `392×528`; `d6e6bde8be0b9d2c.svg` | `top: 16px; right: 16px` `392×528`; same asset |
| Markers | `198:27916`, `27920`, `27924`, `27928` / AR equivalents | `64×64` each; positions below | `64×64`; mirrored x positions below |

Marker positions inside the Pitch:

| Marker | EN Desktop `(x,y)` | AR Desktop `(x,y)` (`820 − x − 64`) |
| --- | --- | --- |
| `Marker / No.01` | `(168,128)` | `(588,128)` |
| `Marker / No.02` | `(328,358)` | `(428,358)` |
| `Marker / No.03` | `(488,168)` | `(268,168)` |
| `Marker / No.04` | `(628,348)` | `(128,348)` |

Marker internals (desktop): frame `64×64`; `Halo` `64×64` at `(0,0)`; `Dot` `36×36` at `(14,14)`; number label centred (`left: 32px`, `top: 23.5px`, `translateX(-50%)`), JetBrains Mono Medium `12px / 1.4`, tracking `8%`, uppercase. Active marker label uses `accent/on #060a12`; inactive uses `text/primary #eef3ff`. Active/index mapping is described in §2. **VERIFIED**.

### 1.3 Desktop Class panel (Pass card, CTA, Legend)

| Element | EN Desktop (Class 1) | AR Desktop (Class 1) |
| --- | --- | --- |
| Class panel | `198:27933`; `372×532`; column, `gap: 16`, `align-items: flex-start` | `199:24506`; `372×560`; column, `gap: 16`, `align-items: flex-end`, `self-stretch` |
| Pass card | `198:27934`; `372×300`; `bg/surface #0c1322`; `1.5px accent/default #c8ff2e` border; radius `24`; `overflow: clip`; column | `199:24507`; `372×302`; same fill/border/radius/column |
| Pass head | `198:27935`; `369×49` inside the `1.5` border (`x/y=1.5`); `bg accent/default`; `padding: 16px 22px`; `justify-content: space-between`; left `LA · PASS`, right `No.01` | `199:24508`; `369×50` inside the border; same fill/padding/space-between; left `رقم 01`, right `تذكرة · LA` |
| Pass body | `198:27938`; `369×248`; `padding: 24px`; column, `gap: 18px`, `align-items: flex-start` | `199:24511`; `369×249`; `padding: 24px`; column, `gap: 18px`, `align-items: flex-end` |
| Class title | `198:27939`; `y=24`; `Unbounded Medium 28/1.16`, tracking `-1%` | `199:24512`; `y=24`; **Unbounded Medium `28/1.16` assigned to Arabic** — font defect (§9) |
| Facts row | `198:27940`; `321` wide at `y=74`; row `gap: 12`; each Fact `flex: 1`, `bg bg/raised`, radius `14`, `padding: 16`, column, `gap: 6` | `199:24513`; `321` wide at `y=74`; row `gap: 12`, `justify-content: flex-end`; each Fact `flex: 1`, `bg bg/raised`, radius `14`, `padding: 16`, column, `gap: 6`, `align-items: flex-end` |
| Fact label | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, `text/muted` | Readex Pro Medium `12/1.5`, `text/muted` |
| Fact value | Unbounded Medium `18/1.3`, tracking `-0.5%`, `text/primary` | `10–12`: Unbounded Medium `18/1.3`; `جميع المستويات`: Unbounded Medium `17/1.3` — both assigned to Arabic text — font defect (§9) |
| CTA (`Button / VIEW SCHEDULE`) | `198:27947`; `(24,170)` `321×54`; lime pill | `199:24520`; `(24,171)` `321×54` |
| Legend | `198:27948`; `(0,316)` `372×216`; column `gap: 8`; 4 rows `372×48` at `y=0 / 56 / 112 / 168` | `199:24521`; `(0,318)` `372×220`; column `gap: 8`; 4 rows `372×49` at `y=0 / 57 / 114 / 171` |

- **Pass card vertical geometry (desktop):** EN `Class=1` Pass height `300`; Facts at `y=74` height `78`; Button at `y=170` height `54`; Legend at `y=316` (below Pass, `16` gap). For `Class=2..4` the class title wraps to two lines, Pass height `332`, Facts at `y=106`, Button at `y=202`, Legend at `y=348` (ends `564`). AR `Class=1` Pass height `302`; body `249`; Facts at `y=74` (heights `79` / `78`); Button at `y=171`; Legend at `y=318` (`220` high; ends `538 < 560`). **VERIFIED**.
- **Fact order:** EN `Fact / AGES` left (`x=0`), `Fact / LEVEL` right. AR DOM/physical order: `Fact / LEVEL` left (`x=0`), `Fact / AGES` right (`x=166.5`), both right-aligned — and the AR **values are attached to the wrong labels** (§9). **VERIFIED (defect)**.
- **Legend rows (desktop):** each row `372` wide, `48` (EN) / `49` (AR) high; active row is a non-interactive `div` with `bg bg/raised`, `1px border/strong`, radius `12`, `padding: 12px 14px`; inactive rows are `<button>` with transparent fill, `1px border/default`, same radius/padding. Row layout `flex`, `gap: 12`, `align-items: center`:
  - EN: `No.` (JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase; active `text/accent`, inactive `text/muted`) → `Name` (`Space Grotesk Regular 14/1.55`, `text/primary`, `flex: 1`) → `Age` (JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, `text/muted`).
  - AR: mirrored with `justify-content: flex-end`; physical order left→right: Age at `x≈15`, Name `flex:1` (`Readex Pro Regular 13/1.75`, `text/primary`), `رقم 01` at right (`x≈313`, JetBrains Mono Medium `12/1.4` tracking `8%` — Latin digits); labels for age use Readex Pro Medium `12/1.5`. Base small-label colour is `text/muted`.
  - **AR legend active-state defect:** in `Class=1` the active row highlights both the age label and `رقم 01` in `text/accent`; in `Class=2..4`, row 1 (`رقم 01`, now inactive) keeps `text/accent`, while the newly active row's **age** label turns `text/accent` and its `رقم 0N` stays `text/muted`. Verified in AR C2, C3, C4. So active-row accent colour is mis-assigned to the age field rather than the row number (and row 1 number never de-highlights). **VERIFIED (defect)**.
- **CTA styling:** `Button / VIEW SCHEDULE` is an `<a>` pill: `bg accent/default #c8ff2e`, height `54`, radius `999`, `padding: 0 26px`, `gap: 12`, `justify-content: center`, `align-items: center`, width 100% of panel (`321`). EN label `Space Grotesk Bold 15px`, `line-height: none`, `accent/on #060a12`, followed by a `15×14` arrow (`dd0e776832f1cee4.svg`). AR label `عرض الجدول` `Readex Pro SemiBold 15px / 1.2`, `accent/on`, arrow **before** the label (`150d78fad9129035.svg`, `15×14`). **VERIFIED**.

### 1.4 Mobile (`390` wide; root height `971` EN / `896` AR)

| Element | EN Mobile (Class 1) | AR Mobile (Class 1) |
| --- | --- | --- |
| Inner root (`Tactics board`) | `199:29141`: column, `gap: 14`, `align-items: flex-start`, `padding: 8px 24px 56px`; `390×971` | `199:33021`: column, `gap: 14`, `align-items: flex-end`, `padding: 8px 24px 56px`; `390×896` |
| Pitch | `199:29142`: `(24,8)` `342×470`; `#0a211a`; radius `22`; `overflow: clip` | `199:33022`: `(24,8)` `342×470`; same |
| Pitch lines | `199:29149`: `(20,20)` `302×430`; `bad89f8f2c8a0a76.svg` | `(20,20)` same (position mirrored/right-anchored); same asset |
| Centre ellipse | `199:29150`: `(121,185)` `100×100`; `6fbd06fafb8e93cf.svg` | same |
| Stripes | 6 stripes `342×78.333`, full width, stacked `y=0 / 78.33 / 156.67 / 235 / 313.33 / 391.67`, alternating `#ffffff00` / `#ffffff03` | same |
| Runs | `199:29151`: `(90,110)` `160×270`; `b08d218a3800b16a.svg` | `x=92` `160×270`; same asset |
| HUD ticks | **none** on mobile | **none** on mobile |
| Markers | 4 × `52×52`; halo `52×52`, dot `32×32` at `(10,10)`; number label at `(18,17.5)` (left `26px`, `translateX(-50%)`, top `17.5px`), JetBrains Mono Medium `12/1.4`; positions EN below | same sizes; mirrored x below |
| Pass | `199:29168`: `(24,492)` `342×253`; `bg/surface`; `1.5px accent/default`; radius `20`; `overflow: clip`; column | `199:33048`: `(24,492)` `342×258`; same |
| Pass head | `339×41`; `bg accent/default`; JetBrains label `LA · PASS` left, `No.01` right | `199:33049`: `339×42`; `رقم 01` left, `تذكرة · LA` right |
| Pass body | `199:29172`: `339×209`; `padding: 18px`; column `gap: 14` | `199:33052`: `339×213`; `padding: 18px`; column `gap: 14`, `align-items: flex-end` |
| Class title | `199:29173`: Unbounded Medium `22px / 1.24`, tracking `-0.5%`, `text/primary`, `342` wide | `199:33053`: Readex Pro SemiBold `20px / 1.5`, `text/primary`, right-aligned |
| Facts row | `199:29174`: `gap: 10`; two `146.5×64` Facts (`padding: 12`, radius `12`, `gap: 4`, `bg bg/raised`) | `199:33054`: `gap: 10`, `justify-content: flex-end`; two `146.5×65` Facts (`padding: 12`, radius `12`, `gap: 4`, `bg bg/raised`, `items-end`) |
| Fact label | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, `text/muted` (`AGES` then `LEVEL`) | Readex Pro Medium `12/1.5`, `text/muted` (`المستوى` left, `الأعمار` right) |
| Fact value | Unbounded Medium `15/1.3`, tracking `-0.5%`, `text/primary` | `199:33057` `10–12` & `199:33060` `جميع المستويات`: **Unbounded Medium `15/1.3` assigned to Arabic** — font defect (§9) |
| CTA (`Button / VIEW SCHEDULE`) | `199:29181`: `(18,137)` in Pass, `303×54`; `Space Grotesk Bold 15`, `accent/on`, arrow after | `199:33061`: `(18,141)` in Pass, `303×54`; `Readex Pro SemiBold 15/1.2`, `accent/on`, arrow before (`عرض الجدول`) |
| Class chips | `199:29182`: `(24,759)` `342×156`; 4 chips stacked; no Legend | `199:33062`: `(24,764)` `342×76`; 4 chips in a 2×2 wrapped cluster; no Legend |

Mobile marker positions:

| Marker | EN Mobile `(x,y)` | AR Mobile `(x,y)` (`342 − x − 52`) |
| --- | --- | --- |
| `Marker / No.01` | `(64,84)` | `(226,84)` |
| `Marker / No.02` | `(214,164)` | `(76,164)` |
| `Marker / No.03` | `(84,274)` | `(206,274)` |
| `Marker / No.04` | `(224,354)` | `(66,354)` |

Mobile **Class chips**:

- Common: block `column`/`flex-wrap`, `gap: 8`; chips are `<button>` (inactive) or `div` (active), `justify-content: center` (EN) / `justify-content: flex-end` (AR), `padding: 7px 12px`, radius `8`, `1px` border. Active: `bg accent/glow`, `1px accent/default`, label `text/accent`. Inactive: `bg bg/surface` (per design; context shows transparent/default styling with `1px border/default`), label `text/primary`.
- EN typography: JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase. Labels: `01 · BALL MASTERY`, `02 · GAME INTELLIGENCE`, `03 · MATCH READINESS`, `04 · ELITE PERFORMANCE`. EN C1 chip sizes: `164×33` at `y=0`, `205×33` at `y=41`, `189×33` at `y=82`, `205×33` at `y=123` (stacked vertically, left-aligned).
- AR typography: Readex Pro Medium `12/1.5`. Labels: `01 · إتقان الكرة`, `02 · فهم اللعب`, `03 · الجاهزية للمباريات`, `04 · الأداء المتقدم`. AR C1 chips: viewport `(24,764)` `342×76`, two wrapped rows: row 1 physical `04` at `x=68` (`w=119`), `03` at `x=195` (`w=147`), both `h=34`; row 2 `02` at `x=122` (`w=105`), `01` at `x=235` (`w=107`) → visually row 1 reads `03 | 04`, row 2 reads `01 | 02` left-to-right (reading RTL: `04` then `03`, `02` then `01`), i.e. **out of class order** (§9). **VERIFIED (defect)**.
- Height checks: EN `8 + 470 + 14 + 253 + 14 + 156 + 56 = 971`; AR `8 + 470 + 14 + 258 + 14 + 76 + 56 = 896`. **DERIVED**.
- Unlike desktop, the mobile CTA lives **inside** the Pass card body, not in the panel below it; mobile has **no Legend** and instead uses the chips list. **VERIFIED**.

## 2. Variant states and state model — VERIFIED

`Class=N` (`1..4`) selects exactly one class as active across every linked part:

| Variant | Active marker (Pitch; `accent/on` number, active halo/dot) | Active Pass head/index | Active legend row (desktop) / active chip (mobile) | Inactive controls |
| --- | --- | --- | --- | --- |
| `Class=1` | `Marker / No.01` | `No.01` / `رقم 01`, `BALL MASTERY` / `إتقان الكرة` | Row 1 (desktop) / Chip 1 (mobile) | rendered as `<button>` (cursor pointer) |
| `Class=2` | `Marker / No.02` | `No.02` / `رقم 02`, `GAME INTELLIGENCE` / `فهم اللعب` | Row 2 / Chip 2 | `<button>` |
| `Class=3` | `Marker / No.03` | `No.03` / `رقم 03`, `MATCH READINESS` / `الجاهزية للمباريات` | Row 3 / Chip 3 | `<button>` |
| `Class=4` | `Marker / No.04` | `No.04` / `رقم 04`, `ELITE PERFORMANCE` / `الأداء المتقدم` | Row 4 / Chip 4 | `<button>` |

- The active marker is a non-interactive `div`; active legend row / active chip is likewise a `div`. Every inactive marker, row, and chip is a `<button>` with an `ON_CLICK` `CHANGE_TO` action to its own variant. **VERIFIED**.
- Active marker assets: active halos/dots vs inactive halos/dots differ by platform (see §6). Inactive marker numbers use `text/primary`; active numbers use `accent/on`. **VERIFIED**.
- Pass card content for each variant is verified in §3; the component uses conditional expressions (`is1`, `is2`, `is3`, `is4`), resolved per variant. **VERIFIED**.

## 3. Content and copy — VERIFIED

### 3.1 Class content matrix (EN and AR)

| Class | Pass head (EN) | Title (EN) | Ages | Level | Pass head (AR) | Title (AR) | Arabic age value | Arabic level value |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `LA · PASS` / `No.01` | `BALL MASTERY` | `10–12` | `ALL LEVELS` | `رقم 01` / `تذكرة · LA` | `إتقان الكرة` | `10–12` | `جميع المستويات` |
| 2 | `LA · PASS` / `No.02` | `GAME INTELLIGENCE` | `13–15` | `INTERMEDIATE` | `رقم 02` / `تذكرة · LA` | `فهم اللعب` | `13–15` | `متوسط` |
| 3 | `LA · PASS` / `No.03` | `MATCH READINESS` | `16–18` | `ELITE` | `رقم 03` / `تذكرة · LA` | `الجاهزية للمباريات` | `16–18` | `نخبة` |
| 4 | `LA · PASS` / `No.04` | `ELITE PERFORMANCE` | `19–21` | `ADVANCED` | `رقم 04` / `تذكرة · LA` | `الأداء المتقدم` | `19–21` | `متقدم` |

- **Fact label order & AR defect:** EN shows label `AGES` above the age range and `LEVEL` above the level. AR shows `المستوى` (LEVEL) above the age range (`10–12` / `13–15` / `16–18` / `19–21`) and `الأعمار` (AGES) above the level (`جميع المستويات` / `متوسط` / `نخبة` / `متقدم`) on both Desktop and Mobile — the **values are swapped relative to the labels**. Verified AR Desktop C1–C4 and AR Mobile C1/C2. **VERIFIED (defect)** (see §9).
- EN desktop/AR desktop legend names, ages, and numbers: `No.01`–`No.04` / `رقم 01`–`رقم 04`, names as titles above, ages `10–12` … `19–21`; mobile chips combine `01 · ` with the title in EN and `01 · ` + Arabic title in AR. **VERIFIED**.
- Legend row order is top→bottom classes 1→4 in both locales; AR rows mirror text alignment (right-aligned) while keeping row order 1→4 top→bottom. **VERIFIED**.
- CTA copy: EN `VIEW SCHEDULE`; AR `عرض الجدول`. **VERIFIED**.

## 4. Typography and styling — VERIFIED

### 4.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Pass head | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, `accent/on #060a12` | Arabic `تذكرة · LA` / `رقم 01`: Readex Pro Medium `12/1.5` (Latin `LA` uses JetBrains Mono); `accent/on` |
| Class title | Unbounded Medium `28/1.16`, tracking `-1%`, `text/primary` | **Unbounded Medium `28/1.16`, tracking `-1%` assigned to Arabic** — font defect (§9) |
| Fact label | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, `text/muted #8b97ae` | Readex Pro Medium `12/1.5`, `text/muted` |
| Fact value | Unbounded Medium `18/1.3`, tracking `-0.5%`, `text/primary #eef3ff` | **Unbounded Medium `18/1.3`** (`10–12`) / **`17/1.3`** (`جميع المستويات`) assigned to Arabic — font defect (§9) |
| CTA | Space Grotesk Bold `15px`, `line-height: none`, `accent/on`; arrow after label | Readex Pro SemiBold `15/1.2`, `accent/on`; arrow before label |
| Legend `No.` / age | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase; active number `text/accent`, inactive `text/muted`; age `text/muted` | `رقم 0N`: JetBrains Mono Medium `12/1.4` tracking `8%`; age label `Readex Pro Medium 12/1.5`; active styling anomaly (§1.3, §9) |
| Legend name | Space Grotesk Regular `14/1.55`, `text/primary` | Readex Pro Regular `13/1.75`, `text/primary` |
| Marker number | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase; active `accent/on`, inactive `text/primary` | same (Latin digits `01`–`04`) |
| Pitch stripes | `#ffffff00` / `#ffffff03` alternating, 8 × `102.5×560` | same |

### 4.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Pass head | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, `accent/on` | Readex Pro Medium `12/1.5` (Latin `LA` JetBrains Mono), `accent/on` |
| Class title | Unbounded Medium `22/1.24`, tracking `-0.5%`, `text/primary` | Readex Pro SemiBold `20/1.5`, `text/primary` (correct Arabic font) |
| Fact label | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, `text/muted` | Readex Pro Medium `12/1.5`, `text/muted` |
| Fact value | Unbounded Medium `15/1.3`, tracking `-0.5%`, `text/primary` | **Unbounded Medium `15/1.3` assigned to Arabic** — font defect (§9) |
| CTA | Space Grotesk Bold `15`, `line-height: none`, `accent/on`; arrow after label | Readex Pro SemiBold `15/1.2`, `accent/on`; arrow before label |
| Chip label | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase; active `text/accent`, inactive `text/primary` | Readex Pro Medium `12/1.5`; active `text/accent`, inactive `text/primary` |
| Marker number | JetBrains Mono Medium `12/1.4`; active `accent/on`, inactive `text/primary` | same |

- Surfaces, borders, and accents used: `bg/page` (section transparent backdrop), `bg/surface`, `bg/raised`, `accent/default`, `accent/on`, `accent/glow`, `text/primary`, `text/muted`, `text/accent`, `border/default`, `border/strong`, pitch literal `#0a211a`, stripes `#ffffff00`/`#ffffff03`. No new tokens are introduced. **VERIFIED**.

## 5. Interactions and prototype behaviour — VERIFIED

### 5.1 Class switching (markers, legend rows, chips)

| Platform | Trigger | Action | Timing/easing |
| --- | --- | --- | --- |
| Desktop EN/AR | `ON_CLICK` on each **inactive** marker (`Marker / No.0N`) | `CHANGE_TO` that class's variant (`Class=N`); `SMART_ANIMATE` | `0.6s`, custom cubic-bezier `(0.22, 1, 0.36, 1)` |
| Desktop EN/AR | `ON_CLICK` on each **inactive** legend row (`Row / <TITLE>`) | `CHANGE_TO` that class's variant; `SMART_ANIMATE` | `0.6s`, same easing |
| Mobile EN/AR | `ON_CLICK` on each **inactive** marker | `CHANGE_TO` that class's mobile variant; `SMART_ANIMATE` | `0.6s`, same easing |
| Mobile EN/AR | `ON_CLICK` on each **inactive** chip (`Chip`) | `CHANGE_TO` that class's mobile variant; `SMART_ANIMATE` | `0.6s`, same easing |
| All | Active marker / active row / active chip / active Pass | no interaction (non-interactive `div`) | — |

- Each of the 4 variants in each viewport has exactly 7 interaction records (desktop: 3 marker switches + 3 legend row switches + 1 CTA; mobile: 3 marker switches + 3 chip switches + 1 CTA). The active marker/row/chip has no record. **VERIFIED**.
- There is no `ON_HOVER` or `MOUSE_ENTER` action on markers, rows, chips, or the CTA within the Classes page/prototype frames. **VERIFIED (absence)**.
- Switching replaces the whole board with the target `Class=N` variant, so the Pitch markers and the Pass/Legend/CTA update together (same-instance state). **VERIFIED**.

### 5.2 CTA navigation — Timetable

| Locale / viewport | Button node | Action | Destination | Transition |
| --- | --- | --- | --- | --- |
| EN Desktop | `198:27947` | `ON_CLICK` `NAVIGATE_TO` | `184:4680` — `EN / Desktop / Timetable` (`1440×2447`) | `PUSH` `LEFT`, `0.7s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `matchLayers: true` |
| AR Desktop | `199:24520` | `ON_CLICK` `NAVIGATE_TO` | `184:7478` — `AR / Desktop / Timetable` (`1440×2460`) | `PUSH` `RIGHT`, `0.7s`, same easing, `matchLayers: true` |
| EN Mobile | `199:29181` | `ON_CLICK` `NAVIGATE_TO` | `184:12434` — `EN / Mobile / Timetable` (`390×3016`) | `PUSH` `LEFT`, `0.7s`, same easing, `matchLayers: true` |
| AR Mobile | `199:33061` | `ON_CLICK` `NAVIGATE_TO` | `184:14646` — `AR / Mobile / Timetable` (`390×2963`) | `PUSH` `RIGHT`, `0.7s`, same easing, `matchLayers: true` |

- `matchLayers: true` on all four CTA transitions; the transition objects also expose a `resetScrollPosition` property. **VERIFIED**.
- Every `Class=1..4` variant in a given locale/viewport routes to the same Timetable destination frame. **VERIFIED** (verified across desktop and mobile variant sets). Runtime route mapping is an implementation concern noted in §9.

## 6. Assets — VERIFIED

Asset hashes are exact Figma export identifiers from the component source (temporary references, not runtime URLs).

### 6.1 Desktop (used for both EN and AR; mirrored via layout anchoring)

| Asset | Hash | Source node (EN C1) | Size |
| --- | --- | --- | --- |
| Pitch lines | `f4b4ff00814fe98a.svg` | `198:27905` | `748×488` at `(36,36)` |
| Centre circle | `34a4e99b8063d5a0.svg` | `198:27906` | `150×150` at `(335,205)` |
| Runs | `69084f9874545fc3.svg` | `198:27915` | `460×230` at `(200,160)` (AR `x=160`) |
| HUD ticks | `d6e6bde8be0b9d2c.svg` | `198:27932` | `392×528` at `(16,16)` |
| Marker halo — active | `e44511f04b51f41f.svg` | `Halo` in active `Marker / No.01` | `64×64` |
| Marker dot — active | `222f9c1cabbe3da8.svg` | `Dot` in active `Marker / No.01` | `36×36` |
| Marker halo — inactive | `d461209ca04d94bd.svg` | `Halo` in inactive marker | `64×64` |
| Marker dot — inactive | `b6b0caf5bd833f1f.svg` | `Dot` in inactive marker | `36×36` |
| CTA arrow — EN | `dd0e776832f1cee4.svg` | `I198:27947;159:17` (`Arrow`) | `15×14` |
| CTA arrow — AR | `150d78fad9129035.svg` | AR `I199:24520;159:39` (`Arrow`) | `15×14` |

### 6.2 Mobile (same files for EN and AR except the arrow)

| Asset | Hash | Source node (EN C1) | Size |
| --- | --- | --- | --- |
| Pitch lines | `bad89f8f2c8a0a76.svg` | `199:29149` | `302×430` at `(20,20)` |
| Centre ellipse | `6fbd06fafb8e93cf.svg` | `199:29150` | `100×100` at `(121,185)` |
| Runs | `b08d218a3800b16a.svg` | `199:29151` | `160×270` at `(90,110)` (AR `x=92`) |
| Marker halo — active | `3bf03775c0b19ad2.svg` | `Halo` in active mobile marker | `52×52` |
| Marker dot — active | `5e430faa92931e6c.svg` | `Dot` in active mobile marker | `32×32` |
| Marker halo — inactive | `69ff734d0eaa87b0.svg` | `Halo` in inactive marker | `52×52` |
| Marker dot — inactive | `aa0451a8ecec1347.svg` | `Dot` in inactive marker | `32×32` |
| CTA arrow — EN | `dd0e776832f1cee4.svg` | `I199:29181;…` (`Arrow`) | `15×14` |
| CTA arrow — AR | `150d78fad9129035.svg` | `I199:33061;159:39` (`Arrow`) | `15×14` |

- AR mobile uses the same pitch/halo/dot asset hashes as EN mobile (only positions mirror and the CTA arrow differs). **VERIFIED**.
- No separate legend-row icons or chip icons exist; all rows/chips are text-only controls. **VERIFIED** (absence).
- Assets are not yet exported to local project files; provenance must be recorded at implementation. **UNVERIFIED** until exported (see §9).

## 7. Theme behaviour — VERIFIED for captured token values / UNVERIFIED for interaction parity

- Day and Night frames contain the same board structure and geometry; theme differences are token-only. **VERIFIED**.
- Night tokens captured on the board: `accent/on #060a12`, `text/primary #eef3ff`, `accent/default #c8ff2e`, `bg/surface #0c1322`, `bg/raised #121b2e`, `text/muted #8b97ae`, `border/strong #2c3a58`, `text/accent #c8ff2e`, `border/default #1c2740`, `accent/glow #c8ff2e38`. **VERIFIED**.
- Day tokens captured on Day frames: `accent/on #060a12`, `text/primary #0a1220`, `accent/default #c8ff2e`, `bg/raised #e4eaf1`, `text/muted #556175`, `border/strong #b3bfce`, `text/accent #3e7a00`, `border/default #d3dbe5`, `accent/glow #c8ff2e73`. Per the approved Design System, Day `bg/surface` is `#ffffff` and Day `bg/page` is `#eef2f6` (Night `#0c1322` / `#060a12`). **VERIFIED** (captures + Design System).
- The Pitch keeps its dark literal background `#0a211a` and the stripe `#ffffff03` overlay in both themes; it is not token-swapped. **VERIFIED** from context captures; confirm visual parity on Day frames. **DERIVED**.
- Pass card retains `bg/surface` (Night `#0c1322`, Day `#ffffff`) with the same `1.5px accent/default` lime border in both themes. Since `accent/default` stays `#c8ff2e` in Day, the lime border/pass head/CTA stay lime while surrounding text surfaces switch to light. **VERIFIED** (token values) / **DERIVED**.
- Day frames are static captures; interaction parity in the Day mode is **UNVERIFIED**.

## 8. Responsive and RTL behaviour

### 8.1 Desktop → Mobile differences (VERIFIED)

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Root | row: Pitch + Class panel (`gap: 24`), `padding: 0 64px 110px` | column (`gap: 14`), `padding: 8px 24px 56px` |
| Pitch | `820×560`, radius `28` | `342×470`, radius `22` |
| Pitch decorations | 8 stripes; lines `748×488`; centre circle `150×150`; runs `460×230`; HUD ticks `392×528` | 6 stripes; lines `302×430`; centre ellipse `100×100`; runs `160×270`; **no HUD ticks** |
| Markers | `64×64` (dot `36×36`) | `52×52` (dot `32×32`) |
| Panel | `372` wide beside Pitch: Pass card, separate CTA below Facts, Legend of 4 rows | full-width stack: Pass card (CTA inside body, below Facts), then Class chips (no Legend) |
| Pass | radius `24`; head `372×41`; class title `28px`; facts `gap: 12`, padding `16`, radius `14`, values `18px` | radius `20`; head `339×41`; class title `22px` (EN) / `20px` (AR); facts `gap: 10`, padding `12`, radius `12`, values `15px` |
| Legend / chips | Legend rows (`48`/`49` high) as class switcher | chips (`33`/`34` high) as class switcher; EN vertical list, AR wrapped 2×2 |
| CTA | separate `321×54` link under Pass | `303×54` link inside Pass body |
| Class switch targets | markers + legend rows | markers + chips |
| Height | EN `642` (component) / AR `670` | EN `971` / AR `896` |

### 8.2 RTL (AR) behaviour (VERIFIED)

- Desktop root uses `justify-content: flex-end`, placing the **Class panel on the left** (`x=64`) and the **Pitch on the right** (`x=460`); the panel is `self-stretch` to `560`. **VERIFIED**.
- All Pitch layers anchor from the right (`right: 36` lines, `right: 335` centre circle, `right: 200` runs, `right: 16` HUD ticks, stripes from `right: 0`); marker x positions mirror (`588/428/268/128`). **VERIFIED**.
- Pass head AR swaps sides: `رقم 01` on the left, `تذكرة · LA` on the right. Facts are right-aligned and physically ordered `LEVEL` left, `AGES` right (with the swapped-value defect in §3/§9). **VERIFIED**.
- Legend rows use `justify-content: flex-end`, so the `رقم 0N` sits at the right edge (`x≈313`), Name in the middle, Age at the left (`x≈15`). **VERIFIED**.
- Mobile AR root aligns to `flex-end`; Pass body right-aligned; facts right-aligned; chips wrap with `justify-content: flex-end` producing the 2×2 layout in §1.4; CTA arrow leads (before `عرض الجدول`), and the button is right-aligned. **VERIFIED**.
- Mobile AR markers mirror x (`226/76/206/66`), runs shift to `x=92`; assets are not horizontally flipped exports — the same SVGs are repositioned (all pitch graphics are symmetric/runs positioned as captured). **VERIFIED** (hash reuse).

## 9. Open items and owner decisions

1. **AR fact labels/values are swapped.** On both AR Desktop (`199:24514`–`199:24519`) and AR Mobile (`199:33055`–`199:33060`), `المستوى` (LEVEL) displays the age range (`10–12` …) while `الأعمار` (AGES) displays the level (`جميع المستويات` …). EN is correct. **OWNER DECISION:** confirm the intended Arabic fix — attach the age range to `الأعمار` and the level to `المستوى` (recommended, matching EN semantics), and confirm physical order (which fact should appear first/right in RTL). This is a clear Figma content-binding defect, not a translation choice.
2. **Arabic typography defects (Latin fonts on Arabic).**
   - AR Desktop class title (`199:24512`) uses `Unbounded Medium 28/1.16` on Arabic `إتقان الكرة` etc. (mobile AR class title correctly uses `Readex Pro SemiBold 20/1.5`). **OWNER DECISION:** confirm AR Desktop class titles should use Readex Pro SemiBold at the equivalent desktop size (recommended).
   - AR Desktop fact values (`199:24516`, `199:24519`) use `Unbounded Medium 18/1.3` / `17/1.3` on Arabic (`جميع المستويات`, `متوسط`, `نخبة`, `متقدم`); AR Mobile fact values (`199:33057`, `199:33060`) use `Unbounded Medium 15/1.3` on Arabic. Unbounded lacks Arabic coverage, so Arabic level text falls back to a system font. **OWNER DECISION:** confirm Readex Pro for Arabic level values on both viewports (recommended), and whether numeric age ranges (`10–12`) should keep Unbounded or also switch to Readex Pro.
3. **AR legend active-state highlighting defect.** In AR `Class=2..4`, row 1's `رقم 01` keeps `text/accent` when inactive, and the newly active row's **age** label turns `text/accent` while its `رقم 0N` stays `text/muted`; only `Class=1` accents both fields. EN accents the active row's `No.0N`. **OWNER DECISION:** confirm AR active-row accent should follow EN (row number `رقم 0N` accented; age label `text/muted`), since the current state is inconsistent with EN and with the row-background logic.
4. **AR Mobile chip order.** In AR C1, chips are physically placed so the visual reading order is row 1 `03 | 04`, row 2 `01 | 02` (left→right), i.e. `04 · 03` on the first RTL row and `02 · 01` on the second, rather than class order 1→2→3→4. EN stacks `01 → 02 → 03 → 04`. Each AR chip still links to its correct class (`199:33063` → C4, `199:33065` → C3, `199:33067` → C2). **OWNER DECISION:** confirm whether AR chips should read in class order right-to-left (row 1 `01 | 02`, row 2 `03 | 04`) or follow the current DOM-wrap layout.
5. **EN Desktop fixed root height `642` vs content `670`.** The component set root is fixed `642`, making the panel `532`; in `Class=2..4` the Pass grows to `332`, pushing Legend bottom to `564` (`32px` overflow). Final UI frames and AR use `670` (`560` panel + `110` bottom padding). **OWNER DECISION:** confirm implementation should use content-driven height / `670` consistent with Final UI and AR (recommended), rather than the fixed `642` component frame.
6. **Mobile chip inactive border/fill.** EN/AR context shows inactive chips as transparent/subtle with `1px border/default` and no explicit `bg/surface` fill; active chips use `bg accent/glow` + `1px accent/default` + `text/accent`. Confirm at implementation whether inactive chips should take `bg/surface` (per visual comparison) or stay transparent over the page. **UNVERIFIED** (capture ambiguity between transparent and surface values).
7. **No hover/focus/pressed states.** No `ON_HOVER` interactions are recorded for markers, legend rows, chips, or the CTA in these frames. Accessibility focus-visible styling and pointer hover affordances are **OWNER DECISION** at implementation (reuse shared button focus patterns). The active state is rendered as a non-focusable `div`; consider whether keyboard users can still operate the active item (no-op) without losing focus position.
8. **Single Timetable destination.** All classes and all CTA variants route to one Timetable frame per locale/viewport (`184:4680`, `184:7478`, `184:12434`, `184:14646`). **OWNER DECISION:** confirm runtime route mapping to the project's localized Timetable route and whether the selected class should be passed in state/query (e.g. to prefilter or highlight); the prototype does not carry class selection into Timetable.
9. **Variable-based gender toggle on the hero has no board effect.** The Classes hero segment sets `325:3217` / `325:3218` / `372:42155`, but the board has only `Class=1..4`. **UNVERIFIED** whether any cross-section gender state should affect the board; not requested by this section's prototype.
10. **Source layer anomalies.** Final UI frames contain hidden duplicate layers (e.g. hidden `Segment — Men/Women — Women` nodes on the Classes page); do not reproduce them. **VERIFIED (source anomaly)**.
11. **Assets not yet exported locally.** All pitch/marker/arrow SVGs listed in §6 need durable local exports and provenance entries in `docs/design-system-assets.md` at implementation; the temporary hashes must not become runtime URLs. **UNVERIFIED** until exported.
12. **Day-theme parity.** Day frames are static; verify switching/CTA interactions and the contrast of `text/accent` (`#3e7a00` in Day) on `bg accent/glow` (`#c8ff2e73`) in the Day build. **UNVERIFIED**.
13. **AR Mobile root height vs content.** AR component height `896` while desktop-tuned panel values (Pass `258`, chips `76`) produce `8+470+14+258+14+76+56=896`; confirm after fixing chip order and any text wrapping, since Arabic chip labels can reflow and change the 2×2 block height. **DERIVED / UNVERIFIED** until implementation.

## 10. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Tactics board. Any tablet layout is an engineering adaptation that must preserve the verified Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; verified desktop content width is `1344` (`padding: 64`), mobile is `390` (`padding: 24`).
- **Landscape tablet (`≥ ~1024px`):** retain the desktop two-column model — Pitch and Class panel side by side, `gap: 24`, bottom padding `56–80`; scale the Pitch from `342×470` toward `820×560` using aspect-aware sizing (e.g. `min(820px, available width − 372px − 24px)` wide, with height `≈ 0.683 × width` matching the desktop `560/820` ratio). Keep the desktop `372`-wide panel (or `~340–360` at narrow landscape) with Pass card + CTA + Legend rows; allow the root to grow with content (`670`-equivalent) rather than fixing height. This is engineering judgement, not Figma-verified.
- **Portrait tablet (`768–1023px`):** stack Pitch above Pass card and chips like mobile, but widen the Pitch to the content width (`~560–620px`) and keep its `≈ 1.37` height ratio (`470/342`), or use the desktop `820×560` proportions scaled proportionally. The Pass card can sit at the same width as the Pitch or divided into a two-column Pass (Facts side by side) to avoid over-wide text lines. Use desktop type sizes at landscape and interpolate toward mobile sizes at portrait (`title ≈ 24–28px`, Pass head `12px`, fact values `16–18px`).
- **Class switcher:** on tablet landscape keep the desktop legend rows (pointer-friendly, hover/focus states to be defined); on touch-primary tablets/portrait, the mobile chips pattern is a reasonable substitute — ensure chips remain at least `44px` tall for touch (the mobile chip is `33–34` high, so add padding/height at tablet) and preserve class order per locale/RTL.
- **HUD ticks / stripes:** keep the desktop HUD ticks only at landscape when the Pitch is large enough for the decoration to remain legible; omit them in the portrait/mobile-sized Pitch as mobile does.
- **Padding:** keep `64px` inline padding at landscape (or `40px` at `1024–1199`); use `24–32px` at portrait.
- **RTL:** mirror the two-column tablet layout (Pitch on the right, Panel on the left at landscape), mirror marker positions inside the Pitch, keep the CTA arrow before the label, and make sure the AR fact labels/values follow the owner's corrected binding from §9.1. Keep legend/chip row alignment right-anchored.
- **Do not ship defects:** any tablet implementation must use the corrected Arabic typography, swapped fact binding, legend active styling, and chip ordering decided in §9 — do not replicate the Figma anomalies.
- These choices are engineering judgement only and must not be described as Figma-verified.
