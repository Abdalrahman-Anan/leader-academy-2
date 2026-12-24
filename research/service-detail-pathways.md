# Concept 2 Service Detail — Pathways — Verified Research Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, layout, copy, typography, tokens, assets, theme behavior, states, prototype interactions, and RTL behavior for the **Pathways** section of the **Service Detail** page in EN/AR Desktop and Mobile. It does not authorize UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop/Mobile Final UI pages `153:4`/`153:5`; Prototype page `153:7`. All inspected nodes belong to Concept 2 Service Detail (`C2 · 04 Desktop — Final UI`, `C2 · 05 Mobile — Final UI`, `C2 · 07 Prototype ▶`).
- **Distinct from Services listing Pathways:** this is the Service Detail Pathways section showing only cards 02–04 (card 01 Ball Mastery is the current service and is intentionally absent). It uses a simple toggle/variable model, not the Services listing's `Gender × Lit` 8-variant component. See `research/services-pathways.md` for the Services listing page; do not substitute its content, lighting interactions, or asset set here.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no Tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile; never describe it as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and image-fill hashes are source captures; runtime implementation must consume centralized CSS custom properties/tokens, existing local fonts, and durable local assets.

### Source frames and section instances

| Locale / viewport | Final UI Night host | Pathways Night node | Pathways Day node (host) | Prototype host | Pathways Prototype node | Section size |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `326:14380` `1440×3799` at `(19800,200)` page `200:20451` | `326:14395` at `(96,1564)` | `326:14798` (host `326:14783`, page `200:20452`) | `331:65832` `1440×3799` | `331:65876` at `(96,1564)` | `1344×930` |
| AR Desktop | `326:15186` `1440×3768` at `(19800,200)` page `200:20453` | `326:15201` at `(0,1541)` | `326:15604` (host `326:15589`, page `200:20454`) | `331:67951` `1440×3768` | `331:67995` at `(0,1541)` | `1344×916` |
| EN Mobile Men | `328:17888` `390×4381` at `(6400,200)` page `200:23171` | `328:17902` at `(0,1583)` | `328:18176` (host `328:18162`, page `200:23172`) | `331:66994` `390×4381` | `331:67029` at `(0,1583)` | `390×890` |
| EN Mobile Women | `328:17888` | `328:17951` at `(0,1793)` **hidden** | `328:18225` (host `328:18162`) | `331:66994` | `331:67069` at `(0,1793)` **hidden** | `390×1153` |
| AR Mobile Men | `328:18436` `390×4282` at `(6400,200)` page `200:23173` | `328:18450` at `(0,1555)` | `328:18724` (host `328:18710`, page `200:23174`) | `331:69115` `390×4282` | `331:69150` at `(0,1555)` | `390×822` |
| AR Mobile Women | `328:18436` | `328:18499` at `(0,1655)` **hidden** | `328:18773` (host `328:18710`) | `331:69115` | `331:69190` at `(0,1655)` **hidden** | `390×1015` |

**VERIFIED / DERIVED:**
- The Pathways section immediately follows Overview (`y=1564` EN Desktop / `1541` AR Desktop / `1583` EN Mobile / `1555` AR Mobile) and precedes the Final whistle CTA. The CTA, Footer, and shared page chrome sit below it and are researched separately.
- Final UI and Prototype sections are structurally and textually identical in all four locale/viewport combinations (zero node differences found).
- Prototype frames exist only in Night mode. Final UI provides Night and Day frames that are structurally identical (see §6). Day frames use host mode `155:1`; Night `155:0`.
- Only cards 02–04 exist; card 01 (`01 / 04`, `ALL LEVELS`, `BALL MASTERY`) is intentionally absent from this service. No card 1 node exists in these sections (hidden ID gaps are stale coordinates from other layouts, not missing cards). **VERIFIED** (absence).
- AR Desktop mirrors EN: root `align-items: flex-end`, heading row reversed (segment left, title block right), cards ordered right-to-left (04 → 03 → 02 physical left→right), chips on the physical right of media. **VERIFIED.**

## 1. Structure and layout — VERIFIED

### 1.1 Desktop

**EN Desktop root `326:14395`:** vertical auto layout, `gap: 40`, `padding: 110px 64px 110px 64px`, main-axis start, cross-axis start; width `1344`, height `930`, transparent over `bg/page`, no clip. Arithmetic: `110 + 90 (heading) + 40 + 580 (cards) + 110 = 930`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Heading | `326:14396` | `(64,110)` `1216×90`; horizontal, `justify-content: space-between`, `align-items: flex-end`. |
| Heading left block | `326:14397` | `(0,0)` `640×90`; vertical, `gap: 16`, `align-items: flex-start`. |
| Section label | `326:14398` | `(0,0)` `115×17`; horizontal, `gap: 10`; dot `326:14399` `8×8`, radius `2`, `accent/default` at `(0,4.5)`; text `326:14400` x`18` `OUR PATHWAYS` JetBrains Mono Medium `12/1.4`, tracking `8%`, `UPPER`, `text/accent` `155:10`. |
| Title | `326:14401` | `(0,33)` `640×57`; `OTHER PATHWAYS`; Unbounded SemiBold `52/1.1`, tracking `-1.5%`, `text/primary` `155:7`, left. |
| Gender segment | `326:14402` | `(1028,45)` `188×45`; horizontal, `gap: 4`, padding `4`, radius `999`, stroke `1px` `border/strong` (`#2c3a58@VariableID:155:12`); visible bound `gender/showMen` `VariableID:325:3217` (default `true`). |
| Option / Men | `326:14403` | `76×35`, padding `10×22`, radius `999`, fill `accent/default` `155:13`; text `Men` Space Grotesk Bold `15/1.0`, `accent/on` `155:15` (active). |
| Option / Women | `326:14405` | `98×35`, transparent; text `Women` Space Grotesk Bold `15/1.0`, `text/muted` `155:8`; `ON_CLICK SET_VARIABLE VariableID:325:3217 = false`. |
| Hidden Women segment | `326:14407` | `(1028,159)` `188×45`, bound `gender/showWomen` `VariableID:325:3218` (default `false` → invisible); Option / Men `326:14408` muted + `ON_CLICK SET_VARIABLE 325:3217 = true`; Option / Women `326:14410` active `accent/default` + `accent/on`. Invisible default. |
| Cards frame | `326:14412` | `(64,240)` `1216×580`; horizontal, `gap: 16`, visible bound `gender/showMen`; three cards x`0/410.7/821.3`, each `394.7×580`. |

**Card anatomy (EN Desktop, each card `394.7×580`, radius `24`, fill `bg/surface` `#0c1322@VariableID:155:4`, stroke `1px` `#1c2740@VariableID:155:11` `border/default` inside):**

| Sublayer | Node | Geometry / style |
| --- | --- | --- |
| Media | `(1,1)` `392.7×300` | fill `bg/page` `#060a12@VariableID:155:3`. |
| Photo | `326:14432` (card 2) / `326:14449` (card 3) / `326:14466` (card 4) | `392.8×300`, `FILL` image, scalingFactor `0.5`. Hashes: card 2 `f38b7b238bbab9911fb18e7f2ce34f21dc6be18b`; card 3 `80e10606388020ef80b0d041e5d34cd91535ff47`; card 4 `4214a1945b60490ed5c363c3abb5f0eee2d67b18`. |
| Floodlight | `326:14433` / `326:14450` / `326:14467` | `392.8×300`, opacity `0`, raw linear gradient `#c7ff2e59@0 > #c7ff2e0d@0.6 > #c7ff2e00@1`, gradientTransform `[[0,1,0],[-1,0,1]]` (not token-bound). |
| Dim | `326:14434` / `326:14451` / `326:14468` | `392.8×300`, opacity `0.55`, raw `#060a12` (not token-bound). |
| Chip | `(16,16)` `83×33` | radius `8`, padding `7×12`, gap `8`, fill `glass/fill` `#0c1322@VariableID:155:17`, stroke `1px` `#ffffff@VariableID:155:18` (glass/stroke); text `02 / 04` / `03 / 04` / `04 / 04` JetBrains Mono Medium `12/1.4`, tracking `8%`, `UPPER`, `text/primary` `155:7`; chip top-left (EN). |
| Info | `(1,301)` `392.7×278` | vertical, `gap: 12`, padding `24`. |
| Tags | `344.7×33` | horizontal wrap, `gap: 6`, `counterAxisSpacing: 6`; level chip transparent + `1px` `border/strong` `155:12` (widths INTERMEDIATE `123`, ELITE `66`, ADVANCED `91`); age chip transparent + `1px` `border/strong` `155:12` (`115`); labels JetBrains Mono Medium `12/1.4`, tracking `8%`, `UPPER`, `text/primary`. |
| Title | `326:14443` / `326:14460` / `326:14477` | `(24,69)` `344.7×25`; Unbounded Medium `19/1.3`, tracking `-0.5%`, `text/primary`, left (`GAME INTELLIGENCE` / `MATCH READINESS` / `ELITE PERFORMANCE`). |
| Tagline | `326:14444` / `326:14461` / `326:14478` | `(24,106)` `344.7×26`; Space Grotesk Regular `16/1.6`, `text/primary`, left. |
| Description | `326:14445` / `326:14462` / `326:14479` | `(24,144)` `344.7×66`; Space Grotesk Regular `14/1.55`, `text/muted` `155:8`, left, 3 lines. |
| Button / View More | `326:14446` / `326:14463` / `326:14480` | `(24,222)` `102×32`, instance main `159:27` (`Type=Ghost, State=Default`), radius `999`, gap `12`; label `View More` Space Grotesk Bold `15/1.0` `text/primary`; arrow `15×14` stroke `1.8px` `text/primary` at x`87` y`9` after label; `ON_HOVER → 159:30` CHANGE_TO `0.25s` SMART_ANIMATE custom cubic-bezier `(0.22,1,0.36,1)`. |

**AR Desktop root `326:15201`:** vertical auto layout, `gap: 40`, `padding: 110px 64px 110px 64px`, main-axis start, cross-axis end; width `1344`, height `916`, transparent, no clip.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Heading | `326:15202` | `(64,110)` `1216×94`; horizontal, `justify-content: space-between`, `align-items: flex-end`. |
| Gender segment (physical left) | x`0` y`46` `167×48` | Option / Women `326:15204` `75×38` muted `نساء` Readex Pro SemiBold `15/1.2` `text/muted` + `ON_CLICK SET_VARIABLE 325:3217 = false` (physical left); Option / Men `326:15206` `78×38` active `accent/default` + `رجال` `accent/on` (physical right). Options right-aligned (`align-items: flex-end`). |
| Hidden Women segment | `326:15208` | x`288` y`46` `167×48`, bound `gender/showWomen` (default `false` → invisible); Option / Women `326:15209` active `نساء` `accent/on`; Option / Men `326:15211` muted + `ON_CLICK SET_VARIABLE 325:3217 = true`. |
| Heading title block (physical right) | `326:15213` | `(576,0)` `640×94`; vertical, `gap: 16`, `align-items: flex-end`. |
| Section label | `326:15214` | x`577` y`0` `63×18`; horizontal `align-items: flex-end`, `gap: 10`; label `326:15215` x`0` w`45` `مساراتنا` Readex Pro Medium `12/1.5` `text/accent` right; dot `326:15216` x`55` `8×8` radius `2` `accent/default` physical right. |
| Title | `326:15217` | `(0,34)` `640×60`; `مسارات أخرى`; Readex Pro SemiBold `42/1.42`, `text/primary`, right. |
| Cards frame | `326:15218` | `(64,244)` `1216×562`; horizontal `align-items: flex-end`, `gap: 16`, visible bound `gender/showMen`; physical order left→right: card 4 `326:15219` x`0`, card 3 `326:15236` x`410.7`, card 2 `326:15253` x`821.3`; each `394.7×562` (Info height `260`), same fill/stroke as EN. |
| Card chip (AR) | on media | physically right at x`306.8` y`16`, `70–71×34`, `align-items: flex-end`; text Readex Pro Medium `12/1.5` `text/primary` right (`04 / 04` / `03 / 04` / `02 / 04`). |
| Card Info (AR) | `392.7×260` | vertical `align-items: flex-end`, `gap: 12`, padding `24` (right-aligned internally). |
| Card Tags (AR) | `344.7×34` | horizontal wrap `align-items: flex-end`, `gap: 6`; physical left age chip (`98–99×34`, `الأعمار: 19–21` etc.), physical right level chip (`59×34` `متقدم` / `51×34` `نخبة` / `67×34` `متوسط`); both transparent + `1px` `border/strong` `155:12`; labels Readex Pro Medium `12/1.5` `text/primary`. |
| Card Title (AR) | `(24,70)` `344.7×25` | **Unbounded Medium `19/1.3` tracking `-0.5%` `text/primary` on Arabic** (defect candidate — see §8.1), right (`الأداء المتقدم` / `الجاهزية للمباريات` / `فهم اللعب`). |
| Card Tagline (AR) | `(24,107)` `344.7×27` | Readex Pro Regular `15/1.8`, `text/primary`, right. |
| Card Desc (AR) | `(24,146)` `344.7×46` | Readex Pro Regular `13/1.75`, `text/muted` `155:8`, right, 2 lines. |
| Button / View More (AR) | `326:15235` | `(258.7,204)` `110×32`, instance main `159:49` (`Type=Ghost, State=Default`); arrow `15×14` stroke `1.8px` `text/primary` physically left at x`0` y`9`; label `عرض المزيد` x`27` Readex Pro SemiBold `15/1.2` `text/primary`; `ON_HOVER → 159:52` CHANGE_TO `0.25s`. |

**Hidden Women cards (desktop, both locales, default invisible):**
- EN `326:14481` `(64,1086)` `1216×692` — extends past root height `930`; cards `/2` `326:14499` x`308.8`, `/3` `326:14516` x`616.5`, `/4` `326:14533` x`924.3` (x+394.7 overflows `1216`) — ghost/stale coordinates; AR `326:15287` `(64,869)` `1216×585`, cards `/4` `326:15288` x`0`, `/3` `326:15305` x`307.8`, `/2` `326:15322` x`615.5`. Same copy as Men; only photos differ. **Must not reproduce these ghost coordinates.** Hidden default. **VERIFIED** (defect noted).

### 1.2 Mobile

**EN Mobile root `328:17902`:** vertical auto layout, `gap: 16`, `padding: 56px 24px 56px 24px`, `align-items: flex-start`, width `390`, height `890`, bound `gender/showMen`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Section label | `328:17903` | `(24,56)` `115×17`; horizontal, `gap: 10`; dot `328:17904` `8×8` radius `2` `accent/default`; label x`18` `OUR PATHWAYS` JetBrains Mono Medium `12/1.4`, tracking `8%`, `UPPER`, `text/accent`. |
| Title | `328:17906` | `(24,89)` `342×33`; `OTHER PATHWAYS`; Unbounded SemiBold `28/1.18`, tracking `-0.8%`, `text/primary`, left. |
| Segment | `328:17907` | `(24,138)` `188×45`; same pill styling as desktop; Option / Men `328:17908` `76×35` active `accent/default` `Men` `accent/on`; Option / Women `328:17910` `98×35` transparent `Women` `text/muted` + `ON_CLICK SET_VARIABLE 325:3217 = false`. |
| Cards | `328:17921` (2) y`199`, `328:17931` (3) y`416`, `328:17941` (4) y`633` | each `342×201`, radius `20`, fill `bg/surface` `#0c1322@VariableID:155:4`, stroke `1px` `#1c2740@VariableID:155:11`, padding `12`, gap `14`, horizontal `align-items: flex-start`. |

**Mobile card anatomy (EN):** Media x`13` y`13` `112×150` radius `12` fill `bg/page` `155:3`; Image `112×150` `FILL` sf `0.5` (`Image / path-intel` / `path-match` / `path-elite`, hashes `f38b7b238bba…` / `80e106063880…` / `4214a1945b60…`); Dim opacity `0.45` raw `#060a12` (not token-bound); **no Floodlight layer on mobile**. Info x`139` y`13` `190×175`, vertical `gap: 6`:
- Index/level `328:17926` JetBrains Mono Medium `10/1.4`, tracking `8%`, `UPPER`, **`text/muted`** `155:8` (`02 / 04 · INTERMEDIATE` etc.).
- Title Unbounded Medium `16/1.3`, tracking `-0.5%`, `text/primary` `155:7`, height `42`, 2 lines.
- Age Space Grotesk Regular `12/1.55`, **`text/muted`** `155:8` (`Ages: 13–15` / `Ages: 16–18` / `Ages: 19–21`).
- Tagline Space Grotesk Regular `14/1.55`, `text/primary` `155:7`, height `44`, 2 lines.
- Button / View More `328:17930` `(0,143)` `102×32`, instance main `159:27` Ghost; label `View More` Space Grotesk Bold `15/1.0` `text/primary`; arrow `15×14` stroke `1.8px` at x`87` y`9`; `ON_HOVER → 159:30`.
- **No Description text on mobile cards** (desktop Desc omitted; tagline takes its place). **VERIFIED.**

**AR Mobile root `328:18450`:** vertical auto layout, `gap: 16`, `padding: 56px 24px 56px 24px`, `align-items: flex-end`, width `390`, height `822`, bound `gender/showMen`.

| Element | Node | Geometry / layout |
| --- | --- | --- |
| Section label | `328:18451` | `(303,56)` `63×18`; horizontal `align-items: flex-end`, `gap: 10`; label `328:18452` `مساراتنا` Readex Pro Medium `12/1.5` `text/accent` right; dot `328:18453` x`55` physical right. |
| Title | `328:18454` | `(24,90)` `342×36`; `مسارات أخرى`; Readex Pro SemiBold `25/1.45`, `text/primary`, right. |
| Segment | `328:18455` | `(199,142)` `167×48`; Option / Women `328:18456` `75×38` muted `نساء` + `ON_CLICK SET_VARIABLE 325:3217 = false` (physical left); Option / Men `328:18458` `78×38` active `accent/default` + `رجال` `accent/on` (physical right). Options right-aligned. |
| Cards | `328:18469` (2) y`206`, `328:18479` (3) y`398`, `328:18489` (4) y`590` | each `342×176`, radius `20`, fill `bg/surface`, stroke `1px` `border/default`, padding `12`, gap `14`, horizontal `align-items: flex-end`. |

**Mobile card anatomy (AR):** Info x`13` y`13` `190×137`, vertical `align-items: flex-end`, `gap: 6` (physical left): index/level Readex Pro Medium `12/1.5` **`text/muted`** right (`02 / 04 · متوسط` etc.); title **Unbounded Medium `16/1.3` tracking `-0.5%` on Arabic** (defect candidate) right; age **Space Grotesk Regular `12/1.55` on Arabic** `text/muted` right (defect candidate) (`الأعمار: 13–15` / `16–18` / `19–21`); tagline Readex Pro Regular `13/1.75`, `text/primary`, right. Media x`217` y`13` `112×150` radius `12` fill `bg/page`; Image `FILL` sf `0.5` (same hashes); Dim opacity `0.45` raw `#060a12`; no Floodlight. Button / View More `328:18475` x`80` y`105` `110×32`, instance `159:49` Ghost; arrow physically left at x`0` y`9`; label `عرض المزيد` x`27` Readex Pro SemiBold `15/1.2` `text/primary`; `ON_HOVER → 159:52`.

**Hidden Women mobile frames (default invisible, bound `gender/showWomen`):**
- EN `328:17951` `(0,1793)` `390×1153`: header/segment at y`204` (expected `138`), cards y`462/679/896` (expected `199/416/633`); ID gaps `17961–17969`; stale coordinates — must not reproduce.
- AR `328:18499` `(0,1655)` `390×1015`: cards y`399/591/783` (expected `206/398/590`); stale coordinates — must not reproduce.
- Both hidden frames exceed their visible content sums and sit at wrong y; they are invisible by default and are remnants of a prior 4-card layout. **VERIFIED** (defect).

## 2. Copy and typography — VERIFIED

### 2.1 Section copy

| Element | EN | AR |
| --- | --- | --- |
| Section label | `OUR PATHWAYS` | `مساراتنا` |
| Heading | `OTHER PATHWAYS` | `مسارات أخرى` |
| Segment options | `Men` / `Women` | `رجال` / `نساء` |

### 2.2 Card copy (cards 02–04, shared Men/Women and EN/AR)

| Card | Index / level (EN → AR) | Ages (EN → AR) | Title (EN → AR) | Tagline (EN → AR) | Description (EN → AR) | CTA |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | `02 / 04 · INTERMEDIATE` → `02 / 04 · متوسط` | `Ages: 13–15` → `الأعمار: 13–15` | `GAME INTELLIGENCE` → `فهم اللعب` | `Read the game and make better decisions` → `اقرأ الملعب واتخذ قرارات أفضل` | `Build football awareness, movement off the ball, and quick decision-making through coached drills and small-sided play.` → `طوّر الوعي بكرة القدم، والتحرك دون كرة، وسرعة اتخاذ القرار عبر تدريبات موجّهة ومباريات مصغّرة.` | `View More` → `عرض المزيد` |
| 3 | `03 / 04 · ELITE` → `03 / 04 · نخبة` | `Ages: 16–18` → `الأعمار: 16–18` | `MATCH READINESS` → `الجاهزية للمباريات` | `Prepare for the pace of competition` → `استعد لإيقاع المنافسة` | `Practice football-specific movement, positioning, and match preparation in a supportive training environment.` → `تدرّب على الحركة والتمركز والاستعداد للمباريات في بيئة تدريب داعمة.` | `View More` → `عرض المزيد` |
| 4 | `04 / 04 · ADVANCED` → `04 / 04 · متقدم` | `Ages: 19–21` → `الأعمار: 19–21` | `ELITE PERFORMANCE` → `الأداء المتقدم` | `Take your football performance further` → `ارتقِ بأدائك الكروي أبعد` | `Refine advanced technique, tactical execution, and match performance through structured football coaching.` → `صقل التقنية المتقدمة والتنفيذ التكتيكي وأداء المباريات عبر تدريب منظّم.` | `View More` → `عرض المزيد` |

- Card 1 (`01 / 04`, `ALL LEVELS`, `BALL MASTERY`) is intentionally absent — only cards 02–04 are shown for the current service. **VERIFIED** (absence).
- Western digits in Arabic index/level and ages strings remain LTR; isolate with `dir="auto"`/`<bdi>` as needed. **DERIVED.**

### 2.3 Typography notes

- Desktop card titles use Unbounded Medium `19/1.3` tracking `-0.5%` on **both** EN and AR — AR Arabic titles assigned a Latin display font with no Arabic coverage (defect candidate, §8.1).
- Mobile card titles use Unbounded Medium `16/1.3` tracking `-0.5%` on both locales — same AR font defect.
- Mobile age lines use Space Grotesk Regular `12/1.55` on **both** locales — AR Arabic age line assigned a Latin font (defect candidate; AR Desktop tag chips use Readex Pro).
- Desktop values use `text/muted`; mobile index/level lines use `text/muted` on both locales (Services listing used accent for lit states — verified difference, record only).
- Mobile taglines use `text/primary`; desktop taglines use `text/primary` (EN) / `text/primary` (AR).

## 3. Tokens, colors, and effects — VERIFIED

- All solid fills and strokes in Pathways cards are bound to Concept 2 variables except the card Dim `#060a12` (opacity `55%` desktop / `45%` mobile) and the Floodlight gradient — both raw/unbound. **VERIFIED.**
- Consumed tokens and resolved values:

| Token | Night | Day | Used by |
| --- | --- | --- | --- |
| `bg/page` (`155:3`) | `#060A12` | `#EEF2F6` | Card media background |
| `bg/surface` (`155:4`) | `#0C1322` | `#FFFFFF` | Card fill |
| `accent/default` (`155:13`) | `#C8FF2E` | `#C8FF2E` | Active segment option fill, segment border |
| `accent/on` (`155:15`) | `#060A12` | `#060A12` | Active option label, primary CTA label |
| `text/accent` (`155:10`) | `#C8FF2E` | `#3E7A00` | Section label |
| `text/primary` (`155:7`) | `#EEF3FF` | `#0A1220` | Titles, taglines, chip labels, CTA labels |
| `text/muted` (`155:8`) | `#8B97AE` | `#556175` | Inactive option labels, desktop desc, mobile index/level & age lines |
| `border/strong` (`155:12`) | `#2C3A58` | `#B3BFCE` | Segment pill stroke, unselected tag chips |
| `border/default` (`155:11`) | `#1C2740` | `#D3DBE5` | Card stroke |
| `glass/fill` (`155:17`) | `#0C13229E` | `#FFFFFFB8` | Media chip fill |
| `glass/stroke` (`155:18`) | `#FFFFFF1A` | `#0A12201A` | Media chip stroke |

- No `accent/glow` / lit chip used in Service Detail cards (differs from Services listing `Gender × Lit`). **VERIFIED.**
- Card Floodlight gradient `#c7ff2e59 → #c7ff2e0d → #c7ff2e00` (opacity `0` in all states) and Dim `#060a12` opacity `0.55` desktop / `0.45` mobile are raw, not token-bound. **DERIVED.**

## 4. States, motion, and prototype interactions — VERIFIED

### 4.1 Gender toggle variables (C1 / Proto collection `VariableCollectionId:325:3216`, Mode 1)

| Variable ID | Name | Type | Default |
| --- | --- | --- | --- |
| `VariableID:325:3217` | `gender/showMen` | BOOLEAN | `true` |
| `VariableID:325:3218` | `gender/showWomen` | BOOLEAN | `false` |
| `VariableID:372:42155` | `gender/womenOpacity` | FLOAT | `0` |
| `VariableID:377:17541` | `gender/menOpacity` | FLOAT | `100` |

- Desktop: visible/hidden `Segment` frames and `Lights — Men` / `Lights — Women` frames bound to `showMen` / `showWomen`. Mobile: entire section frames (`Pathways — Floodlights — Men` / `— Women`) bound to `showMen` / `showWomen`. **VERIFIED.**
- Toggle reactions (`ON_CLICK`) on every Option node across all 4 prototype hosts set `showMen` true/false, `showWomen` true/false, and `womenOpacity` `100`/`0` together. **VERIFIED** (all 8 option nodes inspected).
- No reaction was observed setting `menOpacity` (`VariableID:377:17541`); it remains at default `100`. Whether `menOpacity` is used at runtime is **UNVERIFIED / owner decision** (§8.4).

### 4.2 Prototype Pathways hosts

| Host | Node | Bound to | Visibility |
| --- | --- | --- | --- |
| `331:65876` (EN Desktop) | `Lights — Men` | `showMen` | visible; `Lights — Women` `showWomen` | hidden |
| `331:67995` (AR Desktop) | `Lights — Men` | `showMen` | visible; `Lights — Women` `showWomen` | hidden |
| `331:67029` (EN Mobile Men) | section frame | `showMen` | visible; Women `331:67069` | hidden |
| `331:69150` (AR Mobile Men) | section frame | `showMen` | visible; Women `331:69190` | hidden |

- The toggle switches the whole stacked alternative (desktop: segment + cards frame; mobile: entire section frame). Because `showWomen` defaults `false`, Women views start hidden; the prototype does set `showWomen = true` when switching to Women, so they can reveal. **VERIFIED.**

### 4.3 View More interactions

| Locale / viewport | Trigger | Action | Timing |
| --- | --- | --- | --- |
| EN Desktop (all 6 View More nodes) | `ON_HOVER` | `CHANGE_TO` `159:30` (Ghost hover EN) | `0.25s`, SMART_ANIMATE, custom cubic-bezier `(0.22,1,0.36,1)` |
| AR Desktop (all 6 View More nodes) | `ON_HOVER` | `CHANGE_TO` `159:52` (Ghost hover AR) | `0.25s` |
| EN Mobile Men `331:67048/67058/67068`; Women hidden `331:67088/67098/67108` | `ON_HOVER` | `CHANGE_TO` `159:30` | `0.25s` |
| AR Mobile Men `331:69166/69176/69186`; Women hidden `331:69206/69216/69226` | `ON_HOVER` | `CHANGE_TO` `159:52` | `0.25s` |

- **No `ON_CLICK` / navigation destination is recorded on any Service Detail View More button** (hover-only). This differs from Services listing where `Lit=1` variants navigate to Service Detail. Runtime route/behavior is **OWNER DECISION** (§8.3).
- All cards currently show `02`–`04`; card 1 destination not relevant. **VERIFIED.**
- No hover/click lighting interactions on cards in Service Detail Pathways; all three cards are unlit (`Floodlight` opacity `0`, `Dim` 55% desktop / 45% mobile, stroke 1px `border/default`) — unlike Services listing's `Gender × Lit` component. **VERIFIED** (difference).

## 5. Assets — VERIFIED source references

Temporary identifiers below are Figma image-fill hashes, not runtime URLs. Export original bytes and record durable local paths at implementation; do not redraw or substitute artwork.

| Asset | Figma source node(s) | Reference | Notes |
| --- | --- | --- | --- |
| Pathway 2 — Game Intelligence (Men) | `326:14432` (EN Desktop), `326:15255` (AR Desktop), `328:17923`/`328:18477` (mobile) | `f38b7b238bbab9911fb18e7f2ce34f21dc6be18b` | `FILL`, scalingFactor `0.5`. |
| Pathway 3 — Match Readiness (Men) | `326:14449` / `326:15266`? / `328:17933` / `328:18487` | `80e10606388020ef80b0d041e5d34cd91535ff47` | `FILL`, scalingFactor `0.5`. |
| Pathway 4 — Elite Performance (Men) | `326:14466` / `328:17943` / `328:18497` | `4214a1945b60490ed5c363c3abb5f0eee2d67b18` | `FILL`, scalingFactor `0.5`. |
| Pathway 2 — Game Intelligence (Women) | `326:14501` / `328:17973` / `328:18521` | `a22fc4f2eb3d026153bd51bef0d0a3271512311b` | Hidden Women cards; `FILL`, sf `0.5`. |
| Pathway 3 — Match Readiness (Women) | `326:14518` / `328:17983` / `328:18531` | `2eb57a86a8a04590338641689a1ff2dafc792c0a` | Hidden Women cards; `FILL`, sf `0.5`. |
| Pathway 4 — Elite Performance (Women) | `326:14535` / `328:17993` / `328:18541` | `b562ea080cb1a793834c33d3b10a0d3d23b29a2f` | Hidden Women cards; `FILL`, sf `0.5`. |
| No dedicated chip/segment icons | — | — | Section label dot is native `8×8` radius `2` vector; not an exported asset. |
| Floodlight | — | — | CSS linear-gradient overlay, not an image asset. |

- Asset comparison: Services listing Pathways (`research/services-pathways.md` §6) documents eight export filenames for its own cards (`e04703df…`, `483d089b…`, `255fc125…`, `db1e1372…`, `7c80e9cb…`, `93fa9cff…`, `ea71a23e…`, `ea9cd0c8…`). Service Detail Men cards 02–04 use `f38b7b238bba…`, `80e106063880…`, `4214a1945b60…` and Women cards use `a22fc4f2eb3d…`, `2eb57a86a8a0…`, `b562ea080cb1…`; do not assume identical exports to Services listing — confirm provenance at implementation. Note `91b63ced…` (Service Detail Overview photo) also appears as Services Pathways card 1 source — different usage/crop, verify.
- None of these Service Detail Pathways assets are listed in `docs/design-system-assets.md` yet. **UNVERIFIED** until exported.

## 6. Theme behavior — VERIFIED structure / UNVERIFIED live parity

- Night and Day Pathways sections are structurally and textually identical (`diffCount: 0`), with explicit host variable modes: Night `155:0`; Day `155:1`. Media/image container layers pinned to Night (`155:0`) because image content is unchanged by theme. **VERIFIED.**
- All token-bound colors resolve through the theme; the section itself is transparent over `bg/page`. Raw non-token visuals (card Dim opacity, Floodlight gradient) are shared unchanged across themes. **VERIFIED.**
- Day frames are static captures; the section introduces no light-theme tokens. Whether Day keeps hover/click lighting interactions is **UNVERIFIED** at section level. **OWNER DECISION** at implementation.
- Live theme transitions are **UNVERIFIED**.

## 7. Responsive and RTL behavior — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Section padding / gap | `110px 64px`, gap `40` | `56px 24px`, gap `16` |
| Heading | left block `640` wide + toggle bottom-aligned inline-end | stacked: label → title → toggle, all `align-items` start (EN) / end (AR) |
| Heading size | EN `52/1.1` / AR `42/1.42` | EN `28/1.18` / AR `25/1.45` |
| Card layout | 3-column row, `gap: 16`, cards `394.7` wide | vertical stack, `gap: 16`, full width `342` |
| Card shape | radius `24`, media `300` tall on top | radius `20`, padding `12`, media `112×150` on inline-start (EN) / inline-end (AR) |
| Chips | index chip on media + separate level + age tag chips | merged `index · level` line + plain age line |
| Dim / Floodlight | Dim `55%`, Floodlight present but opacity `0` | Dim `45%`, **no Floodlight layer** |
| Description | present on desktop | omitted; tagline replaces it |
| Details value fill | `text/muted` | `text/muted` (index/level mobile), tagline `text/primary` |
| Light trigger | none (cards unlit) | none (cards unlit) |
| View More | `ON_HOVER` Ghost hover `159:30`/`159:52` | same |

### 7.2 RTL (AR) behavior

- **Root alignment (VERIFIED):** AR root `align-items: flex-end`; heading row places title block on the right and the toggle on the left (`justify-content: space-between` with reversed visual order). Section label right-aligned with dot to the right of Arabic text (`text-align: start` under RTL at implementation).
- **Card order (VERIFIED):** Desktop cards ordered right-to-left (04 → 03 → 02 physical left→right); spacing identical (`16`). Mobile mirrors: Info on physical left, Media on physical right (`x=217`), all text right-aligned.
- **Chips (VERIFIED):** AR media chip anchors to the physical right edge; Tags row right-aligned; physical left = age chip, physical right = level chip (mirrors EN physical left = level, right = age within LTR row).
- **Segment options (VERIFIED):** AR options right-aligned (`align-items: flex-end`); `نساء` on physical left, `رجال` (active) on physical right — mirrors EN `Men` left / `Women` right; active stays `رجال`.
- **Typography defects (AR):** Desktop and mobile card titles use `Unbounded Medium` on Arabic; mobile age lines use `Space Grotesk Regular` on Arabic. Both fonts lack Arabic coverage. **OWNER DECISION** (§8.1).
- **Arrow order (VERIFIED):** AR View More arrow physically left of the Arabic label; EN arrow after the label.
- No Arabic left-alignment defect observed in Pathways copy containers; all AR copy anchored to physical right edge. **VERIFIED.**

## 8. Open items and owner decisions

1. **AR card titles use a Latin display font (blocking).** All AR card titles on Desktop (`Unbounded Medium 19/1.3`) and Mobile (`Unbounded Medium 16/1.3`) are assigned Unbounded, which has no Arabic coverage, while AR headings/body use Readex Pro. **OWNER DECISION:** confirm intended Arabic card-title style (recommended: Readex Pro SemiBold or Medium at equivalent size, matching `C2/AR` typography tokens).
2. **AR mobile age lines use a Latin font.** AR mobile age lines (`Space Grotesk Regular 12/1.55`) lack Arabic coverage; AR Desktop tag chips use Readex Pro for the same content. **OWNER DECISION:** confirm Readex Pro for Arabic mobile age line (recommended `Readex Pro Regular 12`) and whether it should keep `text/muted` as in EN.
3. **View More has no click destination.** Service Detail Pathways View More buttons are hover-only (no `ON_CLICK` navigate), unlike Services listing `Lit=1` variants which navigate to Service Detail. **OWNER DECISION:** confirm runtime behavior — all cards' View More should remain navigable regardless of lit state (recommended), since this is a prototype wiring gap, not design intent; confirm destination slug/route per pathway.
4. **Mobile cards omit desktop description.** Desktop shows Title + Tagline + Description; Mobile shows Index/Level + Title + Age + Tagline (no Description). **OWNER DECISION:** confirm whether mobile should include the description or keep tagline-only as designed.
5. **Index/level line fill.** Mobile index/level line uses `text/muted` on both locales (Services listing used `text/accent` for lit states). **OWNER DECISION:** confirm muted is intentional for Service Detail or should be accent/primary.
6. **Hidden Women frames ghost coordinates.** Hidden Women frames (EN `328:17951`, AR `328:18499` mobile; desktop `Lights — Women`) have stale coordinates/heights from a prior 4-card layout and default invisible. **Do not reproduce** the ghost positions. **OWNER DECISION:** confirm runtime default (Men visible) and toggle behavior; prototype does set `showWomen = true` when switching, so Women can reveal.
7. **`menOpacity` variable unused.** `VariableID:377:17541` `gender/menOpacity` defaults `100` but no reaction sets it. **UNVERIFIED** whether runtime should use it; record only.
8. **Card 1 intentionally absent.** Confirm this service exposes only pathways 02–04; no card-1 destination needed.
9. **Unequal desktop card heights.** Cards shrink to content (`562`–`580` high), so the row bottom edge is ragged. **OWNER DECISION:** keep content-height as designed or stretch to tallest card for a stable bottom edge (recommended for layout stability).
10. **Asset exports.** Six pathway photos need durable local exports and `docs/design-system-assets.md` entries. **UNVERIFIED** until exported.
11. **Focus/keyboard states.** No keyboard focus or active/pressed states for segment buttons, cards, or View More. **OWNER DECISION** at implementation (use shared focus-visible pattern).

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for Service Detail Pathways. Any tablet layout is an engineering adaptation preserving the verified Desktop and Mobile endpoints.

- **Recommended range:** treat `768–1199px` as tablet; verified Desktop content width `1344`, Mobile `390`.
- **Grid:** keep three columns while each card is at least ~`190px` wide; below that switch to a 2-row grid (recommended at tablet portrait) rather than the mobile single-column stack, so all three pathways remain visible without excessive scroll. Cards in the same row should share a height to avoid a ragged grid (see §8.9).
- **Heading:** keep the desktop heading row (title + toggle bottom-aligned) at tablet landscape; at portrait stack them as on mobile but keep type sizes scaled between endpoints (EN heading ~`36–44px`, AR ~`30–38px`).
- **Cards at grid:** retain desktop vertical card anatomy (media on top, chips, title, tagline, description, View More) at reduced media height (~`200–220px`).
- **Interaction:** tablet is pointer-capable, so the desktop hover/Ghost-state model applies at tablet landscape; for touch-primary tablets a tap-to-light/activate fallback is recommended. This is an engineering decision, not Figma-verified.
- **Padding:** keep `64px` inline padding at landscape; reduce to `32–40px` at portrait.
- **RTL:** mirror the grid (card 04 at inline-start / right in AR), keep arrow-before-label ordering and right-aligned text at every breakpoint; use logical properties; verify every breakpoint for physical alignment.
- **No invented controls or content:** do not add card 1, lighting states, or per-card destinations not present in verified references.
- These are engineering suggestions, not Figma-verified.
