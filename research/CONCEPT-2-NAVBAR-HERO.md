# Concept 2 Home Navbar & Hero — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records verified Concept 2 Figma facts for the Home-page navigation and hero in English and Arabic, desktop and mobile. It does not authorize or describe website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`. Pages used: `153:4` (Desktop UI), `153:5` (Mobile UI), `153:7` (Prototype). All inspected nodes belong to Concept 2.
- **Method:** read-only Figma metadata, design context, and interaction-context records on the current Home frames.
- **Companion references:** `implementation-specs/00-design-system.md` (tokens, typography, shared component styling, motion board) and `research/CONCEPT-2-PROTOTYPE-MAP.md` (full prototype flow inventory). Token names below refer to the centralized design-system custom properties; do not copy generated Figma hex fallbacks.
- **Status labels:**
  - **VERIFIED** — read directly from a Figma node, property, or interaction record.
  - **DERIVED** — direct summary/interpretation of verified values (for example visual stacking from sibling order).
  - **UNVERIFIED** — not determined by the inspected prototype/Figma data.
  - **OWNER DECISION** — product/design direction required before implementation.
- **Tablet:** no tablet-specific Figma design exists for these components. Tablet behavior is **UNVERIFIED** in Figma and must be treated as an engineering adaptation at implementation time, not a Figma-verified layout.

### Source Home frames used

| Locale / viewport | Prototype Home start | Final UI Home frame |
| --- | --- | --- |
| EN Desktop | `184:3394` | `162:2` (1440×7664) |
| AR Desktop | `184:6192` (1440×7576) | — (prototype frame inspected) |
| EN Mobile | `184:11344` | `178:2` (390×8603) |
| AR Mobile | `184:13545` (390×8231) | — (prototype frame inspected) |

Desktop final hero is `162:3` (EN); mobile final hero is `178:3` (EN). All geometry below is in pixels relative to the stated parent.

---

## 1. Desktop navigation

### 1.1 Placement and structure — VERIFIED

| Element | EN Desktop Home | AR Desktop Home |
| --- | --- | --- |
| Zone Rail | `184:3850` (prototype) / `162:53` (final UI), at `(0, 0)`, `96×900` | `184:6648`, at `(1344, 0)`, `96×900` |
| HUD top | `184:3851` (prototype) / `162:117` (final UI), at `(777, 28)`, `623×54` | `184:6649`, at `(40, 28)`, `573×54` |
| Classes dropdown | `388:62640`, `hidden=true`, at `(100, 318)`, `220×127` | `388:62793`, `hidden=true`, at `(1120, 318)`, `220×127` |

- The Arabic layout is mirrored for the rail: the rail sits at the right edge and the flyout opens to its left. **VERIFIED.**
- The HUD top sits on the side opposite the rail: right-anchored in EN (`x=777..1400`), left-anchored in AR (`x=40..613`). **VERIFIED.**
- The Classes dropdown sits beside the rail with a 4 px gap: `x=100` after a `96` px EN rail; `x=1120..1340` before a rail starting at `1344` in AR. Its vertical position is `y=318`, aligned with Zone/Classes row area. **VERIFIED coordinates.**
- Rail, flyout, HUD top, and dropdown are direct children of the Home frame and render above page content. Their scroll/sticky behavior is **UNVERIFIED** from this research; do not assume `position: fixed` without an owner/implementation decision.

### 1.2 Zone Rail symbols and variants — VERIFIED

- EN component set `160:1144` (`C2 / Zone Rail`), AR set `160:2297`. Variants cover `Active=01..09` and `Open=No/Yes`.
- Inspected symbols: EN closed `160:10`, EN open `160:577`; AR open `160:1730`.
- Symbol frame `96×900`. Open state is a `Rail` frame `96×900` plus a `Flyout` frame `264×900` offset to `x=96` (EN) or `x=-264` (AR).
- Closed EN state keeps the Flyout at `x=0`, `width=96`, `opacity=0` (effectively hidden); the Rail stays `96×900`. **VERIFIED.**
- Flyout styling: background `bg/surface`, 1 px `border/default` border, drop shadow `12px 0 20px #00000059` (EN) / `-12px 0 20px #00000059` (AR), `264×900`. **VERIFIED.**
- Rail styling: background `glass/fill`, `backdrop-blur 12px`, 1 px `border/default` border on the content-facing edge (`border-r` EN, `border-l` AR), `96×900`. **VERIFIED.**

#### Rail contents (closed/open share the same Rail layer)

| Element | EN (`160:577` / closed `160:10`) | AR (`160:1730`) |
| --- | --- | --- |
| Container | `Rail` `160:606` `96×900` | `Rail` `160:1759` `96×900` |
| Logo badge | ellipse `160:607`, `48×48` at `(24, 28)` | ellipse `160:1760`, `48×48` at `(24, 28)` |
| Logo mark | rounded-rect `160:608`, `34×34` at `(31, 35)` | rounded-rect `160:1761`, `34×34` at `(31, 35)` |
| Map button | `160:609`, `60×64` at `(18, 100)`, radius `16`, `border/strong`, column flex gap `6`, centered | `160:1762`, `60×64` at `(18, 100)` |
| Map icon | `26×18` at `(17, 13)` | `26×18` at `(17, 12.5)` |
| Map label | `MAP`, `10px` JetBrains Mono Medium, `lh 1.4`, tracking `8%`, uppercase, `text/primary`, box at `(20, 37)` `20×14` | `الخريطة`, `11px` Readex Pro Medium, `text/primary`, box at `(7, 36.5)` `46×15` |
| Active glider | `160:614`, `accent/glow`, `72×50` at `(12, 178)`, radius `12` | `160:1767`, `accent/glow`, `84×50` at `(6, 178)`, radius `12` |
| Glider bar | `160:615`, `accent/default`, `3×24` at `(0, 191)`, radius `2` | `160:1768`, `accent/default`, `3×24` at `(93, 191)` |
| Zone rows | `Zone / 1..9`, `72×50` at `x=12`; `y = 178 + 50*(n-1)`, except `Zone / 9` at `y=542` | `Zone / 1..9`, `84×50` at `x=6`; same y positions |
| Hidden zone | `Zone / 5` `160:624` at `(12, 328)` `hidden=true` | `Zone / 5` `160:1777` at `(6, 328)` `hidden=true` |
| Zone icon | `18×18` at `(27, 7.5)` inside each row | `18×18` at `(33, 7)` inside each row |
| Zone label | JetBrains Mono Medium, `9px`, `lh 1.4`, tracking `8%`, uppercase; active zone uses `text/accent` | Readex Pro Medium, `10px`, `lh 1.4`, uppercase; active zone uses `text/accent` |
| Divider | `368:20484`, `border/default`, `40×1` at `(28, 534)` | `368:20502`, `40×1` at `(28, 534)` |
| Classes chevron | `388:62341`, `8×8` at `(72, 339)` (right edge of Zone/4) | `388:62377`, `8×8` at `(10, 339)` (left edge of Zone/4) |

Zone labels (VERIFIED):

| Zone | EN | AR |
| --- | --- | --- |
| 1 | Home | الرئيسية |
| 2 | About | من نحن |
| 3 | Services | الخدمات |
| 4 | Classes | الفئات التدريبية |
| 5 | *hidden* (`Zone / 5` `hidden=true`) | *hidden* |
| 6 | Trainers | المدربون |
| 7 | Shop | المتجر |
| 8 | Contact | تواصل معنا |
| 9 | Sign in | تسجيل الدخول |

- EN Zone rows end at `y=542` for Zone / 9, leaving the divider gap at `y=534`. **VERIFIED.**
- AR Zone rows are wider (`84` px) to fit Arabic labels and the glider is likewise `84×50`. **VERIFIED.**

#### Flyout names (open state)

Flyout `EN 160:578` (`x=96`, `264×900`) / `AR 160:1731` (`x=-264`, `264×900`) contains `Name / 1..9` rows at `x=24`, `width=216`, `y` positions:

`/1 183`, `/2 233`, `/3 283`, `/4 333`, `/5 333` (`hidden=true`), `/6 383`, `/7 433`, `/8 483`, `/9 547`.

- EN row height `40`: Page text `24` high + gap `2` + Zone text `14` high.
- AR row height `44`: Page text `27` high + gap `2` + Zone text `15` high.
- Rows are vertical flex, gap `2`, aligned start (EN) / end (AR).
- EN Page: `15px` Space Grotesk Regular, `lh 1.6`, `Home` is `text/accent`, other pages `text/primary`.
- EN Zone: `10px` JetBrains Mono Medium, `lh 1.4`, tracking `8%`, uppercase, `text/muted`.
- AR Page: `15px` Readex Pro Regular, `lh 1.8`, `Home` is `text/accent`, other pages `text/primary`, right aligned.
- AR Zone: `10px` Readex Pro Medium, `lh 1.5`, `text/muted`, right aligned.
- `Name / 5` is hidden in both locales; there is no visible flyout entry for Timetable. **VERIFIED.**

| Row | EN Page / Zone | AR Page / Zone |
| --- | --- | --- |
| 1 | Home / Kick-off | الرئيسية / صافرة البداية |
| 2 | About / Clubhouse | من نحن / مقر النادي |
| 3 | Services / Training ground | الخدمات / ملعب التدريب |
| 4 | Classes / Tactics room | الفئات التدريبية / غرفة التكتيك |
| 5 | *hidden* (`Name / 5`, `hidden=true`) | *hidden* |
| 6 | Trainers / Players' tunnel | المدربون / نفق اللاعبين |
| 7 | Shop / Locker room | المتجر / غرفة الملابس |
| 8 | Contact / Press room | تواصل معنا / المركز الإعلامي |
| 9 | Sign in / The gate | تسجيل الدخول / البوابة |

### 1.3 Desktop rail, flyout, and map interactions — VERIFIED

**Rail open** — rail root `MOUSE_ENTER` → `CHANGE_TO` open symbol, Smart Animate `0.32 s`, custom cubic-bezier `(0.22, 1, 0.36, 1)`:
- EN `184:3850` → `160:577`
- AR `184:6648` → `160:1730`

No `MOUSE_LEAVE` record was found on the rail root in either locale. The open flyout persists in the inspected flow. Close-on-leave/outside-click behavior is **UNVERIFIED; OWNER DECISION** at implementation.

**Rail Zone and Flyout Name clicks** — each is `ON_CLICK` → `NAVIGATE_TO`, `PUSH`, duration `0.70 s`, custom cubic-bezier `(0.22, 1, 0.36, 1)`, direction `LEFT` (EN) / `RIGHT` (AR):

| Control(s) | EN destination | AR destination |
| --- | --- | --- |
| Zone / 2 and Name / 2 | About Us `184:3856` | About Us `184:6654` |
| Zone / 3 and Name / 3 | Services `184:4186` | Services `184:6984` |
| Zone / 4 and Name / 4 | Classes `184:4439` | Classes `184:7237` |
| Zone / 5 and Name / 5 (both hidden) | Timetable `184:4680` | Timetable `184:7478` |
| Zone / 6 and Name / 6 | Trainers `184:5007` | Trainers `184:7805` |
| Zone / 7 and Name / 7 | Shop `184:5209` | Shop `184:8007` |
| Zone / 8 and Name / 8 | Contact `184:5536` | Contact `184:8334` |
| Zone / 9 and Name / 9 | Sign in `184:5746` | Sign in `184:8544` |

- Zone / 1 and Name / 1 have no `ON_CLICK` record on the Home instances (current page). **VERIFIED.**
- Zone / 4 additionally has `MOUSE_ENTER` → `SET_VARIABLE VariableID:388:62567 = true` in both EN (`I184:3850;160:55`) and AR (`I184:6648;160:1208`). **VERIFIED.**
- Map button (`Rail > Map button`) `ON_CLICK` → sets `VariableID:368:26899 = true` and `VariableID:368:26900` through `368:26907 = false` (nine variables total), then navigates with `DISSOLVE`, duration `0.45 s`, custom cubic-bezier:
  - EN → Stadium Map `184:6026`
  - AR → Stadium Map `184:8824`

### 1.4 Classes dropdown — VERIFIED

- Instances: EN `388:62640`, AR `388:62793`; both `220×127`, `hidden=true` in the Home frames at `(100, 318)` EN / `(1120, 318)` AR.
- Container: background `bg/surface`, 1 px `border/strong` border, drop shadow `0 12px 16px #00000040`, radius `16`, padding `8`, column gap `4`.
- Header: EN frame `388:62570` with text `388:62569` `CLASSES` (`10px` JetBrains Mono Medium, tracking `12%`, muted). AR frame `388:62579` with text `388:62578` `الفئات التدريبية`.
- Items are rounded rows (radius `10`), padding x `12` / y `10`, gap `10`, with a numeric index (`11px` JetBrains Mono accent) and label (`15px`, Space Grotesk Medium in EN; Readex Pro Medium right-aligned in AR; label text primary):

| Row | EN node / text | AR node / text |
| --- | --- | --- |
| 1 | `388:62571` `Item / Classes`, `123×39` at `(9, 36)`; number `388:62572` `04`; label `388:62573` `All classes` | `388:62580`, `114` wide; number `388:62581` `04`; label `388:62582` `كل الفئات` |
| 2 | `388:62574` `Item / Timetable`, `120×39` at `(9, 79)`; number `388:62575` `05`; label `388:62576` `Timetable` | `388:62583`, `154` wide; number `388:62584` `05`; label `388:62585` `الجدول التدريبي` |

**Interactions:**
- Dropdown root `MOUSE_LEAVE` → `SET_VARIABLE VariableID:388:62567 = false` in both EN and AR. **VERIFIED.**
- Zone / 4 `MOUSE_ENTER` sets the same variable to `true` (section 1.3). **VERIFIED.**
- **No `ON_CLICK` interaction exists on either dropdown instance or on any row/anchor** in the EN or AR Home prototype subtrees. Row click behavior and destinations are **UNVERIFIED**. Linking a row to Classes (`All classes`) or Timetable is a plausible product mapping but is **not evidenced**; do not implement as verified behavior without owner approval. **OWNER DECISION.**
- The dropdown is a hidden instance while `VariableID:388:62567` is set/cleared by the rail and dropdown interactions. The variable-to-visibility binding is a **DERIVED** mechanism (the binding property itself was not visually exercised); the exact open animation/timing for the dropdown is **UNVERIFIED** (no Smart Animate record on the dropdown itself; only the variable actions).

### 1.5 Desktop HUD top — VERIFIED

#### EN Desktop HUD top (`162:117` final UI / `184:3851` prototype) at `(777, 28)`, `623×54`

| Child | Node | Position / size | Content |
| --- | --- | --- | --- |
| Chip | `162:118` | `(0, 10.5)`, `227×33` | `backdrop-blur 10px`, background `glass/fill`, 1 px `glass/stroke` border, radius `8`, padding x `12` / y `7`, gap `8` |
| Chip dot | `162:119` | `(13, 13.5)`, `6×6` | accent dot asset |
| Chip text | `162:120` | `(27, 8)`, `187×17` | `ZONE 01 / 09 · Kick-off`; `12px` JetBrains Mono Medium, `lh 1.4`, tracking `8%`, uppercase, `text/primary` |
| HUD utilities | `368:21417` (instance used as `I368:22473;...`) | `(239, 3)`, `208×48` | 3 controls, gap `8` |
| Language | `368:51` | `(0, 0)`, `48×48` circle | `glass/fill`, 1 px `border/strong`, radius `24`; label `ع` (`16px` Readex Pro SemiBold, `text/primary`) |
| Theme | `368:53` | `(56, 0)`, `96×48`, radius `24` | `glass/fill`, 1 px `border/strong`, padding `4`, gap `8` |
| Day button | `368:54` | inside Theme at `(5, 4)`, `40×40` | active-fill ellipse + sun icons `20×20` at `(10, 10)` |
| Night button | `368:62` | inside Theme at `(53, 4)`, `40×40` | active-fill ellipse + moon icons `20×20` at `(10, 10)` |
| Cart | `368:68` | `(160, 0)`, `48×48` circle | `glass/fill`, 1 px `border/strong`, radius `24`; `Icon / Bag` `20×20` at `(14, 14)` |
| Get Started | `162:121` (prototype `184:3855`) | `(459, 0)`, `164×54` | primary accent button; label `Get Started` (`15px` Space Grotesk Bold, `accent/on`), arrow `15×14` |

#### AR Desktop HUD top (`184:6649`) at `(40, 28)`, `573×54`

| Child | Node | Position / size | Content |
| --- | --- | --- | --- |
| Get Started | `184:6650` | `(0, 0)`, `130×54` | primary accent button; label `ابدأ الآن` |
| HUD utilities | `368:22759` | `(142, 3)`, `208×48` | 3 controls, mirrored order |
| Cart | `I368:22759;368:90` | `(0, 0)`, `48×48` circle | `Icon / Bag` `20×20` at `(14, 14)` |
| Theme | `I368:22759;368:75` | `(56, 0)`, `96×48`, radius `24` | Day at `(5, 4)` `40×40`; Night at `(53, 4)` `40×40` |
| Language | `I368:22759;368:73` | `(160, 0)`, `48×48` circle | label `EN` at `(14.5, 16)`, `19×16` |
| Chip | `184:6651` | `(362, 10)`, `211×34` | same bordered chip pattern |
| Chip text | `184:6652` | `(13, 8)`, `171×18` | `المنطقة 01 / 09 · صافرة البداية` |
| Chip dot | `184:6653` | `(192, 14)`, `6×6` | accent dot asset |

#### Desktop HUD interactions — VERIFIED

| Control | EN action | AR action |
| --- | --- | --- |
| Language | → AR Desktop Home `184:6192`, `DISSOLVE 0.40 s`, custom cubic-bezier | → EN Desktop Home `184:3394`, `DISSOLVE 0.40 s`, custom cubic-bezier |
| Theme > Day | `SET_VARIABLE_MODE 155:1` + `SET VariableID:190:3=true` + `SET VariableID:190:4=false` | Same |
| Theme > Night | `SET_VARIABLE_MODE 155:0` + `SET VariableID:190:3=false` + `SET VariableID:190:4=true` | Same |
| Cart | → Cart (open) / Night `331:66305`, `DISSOLVE 0.40 s`, custom cubic-bezier | → Cart (open) / Night `331:68424`, `DISSOLVE 0.40 s`, custom cubic-bezier |
| Get Started | → Sign in `184:5746`, `PUSH LEFT 0.70 s`, custom cubic-bezier | → Sign in `184:8544`, `PUSH RIGHT 0.70 s`, custom cubic-bezier |

- Theme switching is a variable-mode/boolean update with no dedicated transition action; visual cross-fade behavior is governed by token/theme implementation. **VERIFIED action record.**
- The EN Language button displays `ع` (target-language glyph); the AR Language button displays `EN`. **VERIFIED.**

---

## 2. Mobile navigation

### 2.1 Mobile Top Bar — VERIFIED

- EN symbol `C2 / Mobile Top Bar` `177:25`, `390×116`; AR symbol `C2 / Mobile Top Bar AR` `177:166`, `390×116`.
- Home instances: EN `184:11785` (prototype; final UI `179:342`), AR `184:13986`.
- Container: `backdrop-blur 12px`, background `glass/fill`, `390×116`, column flex; includes the iOS Status Bar `390×54` at `(0, 0)` and a Row `390×56` at `(0, 54)`.

Row geometry:

| Element | EN (`177:25`) | AR (`177:166`) |
| --- | --- | --- |
| Row padding | horizontal `16` | horizontal `16` |
| Left/RTL-start group | Left group `204:32739` at `(16, 6)`, `88×40`: Logo `177:38` `40×40` at `(0, 0)`; Back `204:32740` `40×40` at `(48, 0)` | Right group `319:11317` at `(16, 6)`, `92×40`: Cart `319:11309` `42×40` at `(0, 0)`; Map button `177:184` `42×40` at `(50, 0)` |
| Zone chip | `177:40` at `(124.5, 9.5)`, `137×33` | `177:181` at `(132, 9)`, `130×34` |
| Chip dot | `177:41` `6×6` at `(13, 13.5)` | `177:182` `6×6` at `(111, 14)` |
| Chip text | `177:42` `97×17` at `(27, 8)`: `ZONE 01 / 09`, `12px` JetBrains Mono Medium, `lh 1.4`, tracking `8%`, uppercase, `text/primary` | `177:183` `90×18` at `(13, 8)`: `المنطقة 01 / 09`, `12px` Readex Pro Medium, `lh 1.5`, `text/primary`, right-aligned |
| Far group | Right group `319:11308` at `(282, 6)`, `92×40`: Cart `319:11300` at `(0, 0)`; Map button `177:43` at `(50, 0)` | Left group `204:32743` at `(286, 6)`, `88×40`: Back `204:32744` at `(0, 0)`; Logo `177:179` at `(48, 0)` |
| Logo | `40×40`, `bg-white`, radius `20`; logo image `28×28` at `(6, 6)` | `40×40`, `bg-white`, radius `20`; logo image `28×28` at `(6, 6)` |
| Back | `40×40` arrow button; arrow vector `13×12` at `(13.5, 14)`; hidden on Home instance | `40×40`; arrow vector `13×12` at `(13.5, 14)`; hidden on Home instance |
| Cart | `42×40`, 1 px `border/strong`, radius `20`, padding x `10`; `Icon / Cart` `20×20` at `(11, 10)` | `42×40`, same styling; `Icon / Cart` `20×20` at `(11, 10)` |
| Map button | `42×40`, `border/strong`; `Map icon` `20×14` at `(11, 13)`; label `177:47` hidden | `42×40`; `Map icon` `20×14` at `(11, 13)`; label `177:188` hidden |

- Zone chip border: 1 px `glass/stroke`, radius `8`, padding x `12` / y `7`, gap `8`; the Top Bar container itself supplies the glass fill and blur. **VERIFIED.**
- On the Home instances, Back is hidden and the Logo is visible; on inner pages Back is available. **VERIFIED from Home instance and `GO_BACK` interaction record.**

#### Mobile Top Bar interactions — VERIFIED

| Control | EN | AR |
| --- | --- | --- |
| Cart | `NAVIGATE_TO` Cart (open) / Night `331:67294`, `SMART_ANIMATE 0.60 s`, custom cubic-bezier | Cart (open) / Night `331:69415`, `SMART_ANIMATE 0.60 s`, custom cubic-bezier |
| Map button | sets `368:26899=true` and `368:26900..26907=false`, then `DISSOLVE 0.45 s`, custom cubic-bezier → Stadium Map `184:13424` | same nine variable sets, then `DISSOLVE 0.45 s` → Stadium Map `184:15636` |
| Back (when visible) | `GO_BACK` | `GO_BACK` |

- There is no Language control in the mobile Top Bar or Scoreboard nav. How mobile users switch language is **UNVERIFIED** in the inspected Home navigation; do not invent a placement or control. **OWNER DECISION.**

### 2.2 Mobile Scoreboard Nav — VERIFIED

- Component sets: EN `177:165`, AR `177:306`; symbols `Page=01..09` (`390×108` each).
  - EN symbols: `177:48` (`Page=01`) through `177:152`.
  - AR symbols: `177:189` (`Page=01`) through `177:293`.
- Home instances: EN `184:11786` (final UI `179:365`), AR `184:13987`; placed at `(0, 736)`, `390×108` in the Home frame.
- Layout: root `390×108`, padding x `12`, column flex gap `4`.
  - `Board`: `366×66` at `(12, 0)`, radius `22`, padding `8`, gap `8`, centered; background `glass/fill`, `backdrop-blur 12px`, 1 px `glass/stroke` border, drop shadow `0 10px 15px #00000059`.
  - `Now`: flex-1 column, gap `2`, centered; contains a `26×26` page icon (`Icon / home` on Page 01) with the page name text hidden (`hidden=true` on `177:56` EN / `177:197` AR).
  - `Prev` / `Next`: `50×50` icon controls.
  - iOS `Home Indicator` instance at `(12, 70)`, `366×34` (`177:59` EN / `177:200` AR).

Mirroring:

| Control | EN (`177:48`) | AR (`177:189`) |
| --- | --- | --- |
| Left control | `Prev` `177:50` at `(9, 8)` inside Board; arrow vector `15×14` at `(17.5, 18)` | `Next` `177:198` at `(9, 8)`; arrow vector `15×14` at `(17.5, 18)` |
| Center | `Now` `177:52` at `(67, 20)`, `232×26`; home icon `319:11248` `26×26` | `Now` `177:193` at `(67, 20)`, `232×26`; home icon `319:11274` `26×26` |
| Right control | `Next` `177:57` at `(307, 8)`; arrow vector `15×14` | `Prev` `177:191` at `(307, 8)`; arrow vector `15×14` |

Interactions on the Home instances — VERIFIED:

| Control | EN (`184:11786`) | AR (`184:13987`) |
| --- | --- | --- |
| Now | → Stadium Map `184:13424`, `DISSOLVE 0.45 s`, custom cubic-bezier | → Stadium Map `184:15636`, `DISSOLVE 0.45 s`, custom cubic-bezier |
| Next | → About Us `184:11787`, `PUSH LEFT 0.70 s`, custom cubic-bezier | → About Us `184:13999`, `PUSH RIGHT 0.70 s`, custom cubic-bezier |
| Prev | no `ON_CLICK` recorded on Home `Page=01` | no `ON_CLICK` recorded on Home `Page=01` |

- The Prev control on Home is visually present but has no recorded action on the Page=01 symbol/instance. Behavior for other pages is outside this Home-nav scope. **VERIFIED for Home.**

### 2.3 Mobile Home stacking and spacing — VERIFIED coordinates, DERIVED stacking

- Prototype EN Mobile Home `184:11344`: Hero `(0, 0)` `390×780`; Scoreboard `(0, 780)`; page content; `Nav spacer` `184:11784` at `(0, 8483)` `390×120`; Top bar `184:11785` at `(0, 0)` `390×116`; Scoreboard nav `184:11786` at `(0, 736)` `390×108`.
- Final UI EN Mobile Home `178:2`: `Nav spacer` `179:341` at `(0, 8483)` `390×120`; Top bar `179:342` at `(0, 0)`; Scoreboard nav `179:365` at `(0, 736)`.
- Prototype AR Mobile Home `184:13545`: Hero `(0, 0)` `390×780`; Scoreboard `(0, 780)`; `Nav spacer` `184:13985` at `(0, 8111)` `390×120`; Top bar `184:13986` at `(0, 0)`; Scoreboard nav `184:13987` at `(0, 736)`.
- Top bar and Scoreboard nav are trailing siblings after page content, so they render above the hero/scoreboard. **DERIVED from frame child order and positions.**
- The Scoreboard nav (`736..844`) overlaps the bottom `44` px of the hero (`0..780`) and the top `64` px of the hero scoreboard (`780..984`); the Top bar (`0..116`) overlays the top of the hero. **VERIFIED geometry / DERIVED overlap.**
- The `Nav spacer` reserves the bottom `120` px (no visual content). **DERIVED from naming/position.**

---

## 3. Home Hero

### 3.1 EN Desktop Hero — VERIFIED

- Final UI frame: `Hero — Kick-off` `162:3` inside Home `162:2`, placed at `(96, 0)`, `1344×900`. Prototype home uses instance `193:20348` at `(96, 0)`, `1344×900` inside `184:3394`.
- Background: full-bleed hero image (football tunnel/field asset) `object-cover` filling `1344×900`.
- Scrims:
  - `162:5` left-side horizontal gradient: `linear-gradient(to right, #060a12f2, #060a1291 50%, #060a1200)`, inset `0 364px 0 0` (covers `0..980`, height `900`).
  - `162:6` bottom gradient: `linear-gradient(to top, #060a12e6, #060a128a 50%, #060a1200)`, inset `480px 0 0 0` (height `420`, full width).
- HUD ticks: `162:7`, decorative tick-mark overlay inset `28` (`1288×844`).
- Content frame `162:8` at `(64, 168)`, `820×456`, vertical flex gap `28` (the headline box is wider than the frame and overflows visually):
  - Chip `162:9` at `(0, 0)`, `211×33`: dot `6×6` at `(13, 13.5)`, text `162:11` at `(27, 8)` `187×17`: `LEADER ACADEMY — 2023`, `12px` JetBrains Mono Medium, `lh 1.4`, tracking `8%`, uppercase, `text/primary`.
  - Headline `162:12` at `(0, 61)`, `856×225`: `72px` Unbounded SemiBold, `lh 1.04`, tracking `-2%`; lines `162:13/14/15` each `75` high:
    1. `YOUR PATH TO` — `text/primary`
    2. `PROFESSIONALISM` — `text/primary`
    3. `BEGINS HERE` — `text/accent`
  - Sub `162:16` at `(0, 314)`, `520×60`: `Want to join the professional league? Join us and reserve your seat with the professionals.`; `19px` Space Grotesk Regular, `lh 1.6`, `text/muted`.
  - CTAs `162:17` at `(0, 402)`, `347×54`, horizontal gap `14`:
    - `Button / Start Now` `162:26` at `(0, 0)`, `152×54`: primary accent pill, radius `999`, padding x `26`, label `Start Now` (`15px` Space Grotesk Bold, `accent/on`), arrow `15×14`.
    - `Button / View Services` `162:29` at `(166, 0)`, `181×54`: secondary pill, `1.5px border/strong`, radius `999`, padding x `26`, label `View Services` (`15px` Space Grotesk Bold, `text/primary`), arrow `15×14`.
- Scoreboard `162:34` at `(64, 724)`, `1216×112`: `glass` panel, radius `18`, four equal flexible columns (`~303.75` each) separated by vertical `glass/stroke` rules; each cell column flex gap `6`, horizontally centered content, padding x `32`. Values `44px` Unbounded Medium, `lh 1`, tracking `-1%`; captions `14px` Space Grotesk Regular, `lh 1.55`, `text/muted`.

| Cell (left → right) | Value | Caption |
| --- | --- | --- |
| Stat 1 `162:35` | `500` primary + `+` accent (gap `2`) | Happy Members |
| Stat 2 `162:40` | `30` primary | Weekly Classes |
| Stat 3 | `10` primary | Certified Trainers |
| Stat 4 | `99` primary + `%` accent | Customer Satisfaction |

### 3.2 AR Desktop Hero — VERIFIED

- Prototype Home `184:6192` contains `Hero — Kick-off` instance `196:23451` at `(0, 0)`, `1344×900`; the AR rail occupies the right `96` px (`x=1344..1440`).
- Background image full bleed; scrims:
  - `I196:23451;196:23334` right-side horizontal gradient: `linear-gradient(to left, #060a12f2, #060a1291 50%, #060a1200)`, inset `0 0 0 364px` (`x=364..1344`, `980×900`).
  - `I196:23451;196:23335` bottom gradient: `linear-gradient(to top, #060a12e6, #060a128a 50%, #060a1200)`, inset `480px 0 0 0` (`1344×420`).
- HUD ticks inset `28`.
- Content frame at `(460, 168)`, `820×474`, gap `28`, right-aligned RTL (child coordinates below are relative to the content frame):
  - Chip at `(670, 0)` within content (`150×34`): text `ليدر أكاديمي — 2023` (`12px` Readex Pro Medium, `lh 1.5`, `text/primary`) + `6px` dot to its right.
  - Headline at `(516, 62)`, `304×240`: `58px` Readex Pro SemiBold, `lh 1.38`; lines:
    1. `طريقك نحو` — `text/primary`
    2. `الاحتراف` — `text/primary`
    3. `يبدأ من هنا` — `text/accent`
  - Sub at `(300, 330)`, `520×62`: `هل تريد الانضمام إلى أكبر الأندية الاحترافية؟ انضم إلينا واحجز مقعدك مع المحترفين.`; `17px` Readex Pro Regular, `lh 1.8`, `text/muted`.
  - CTAs at `(494, 420)`, `326×54`, horizontal gap `14`, right-to-left layout:
    - Left: `Button / View Services` secondary pill `182×54`, `1.5px border/strong`, radius `999`, padding x `26`, gap `12`; label `عرض الخدمات` (`15px` Readex Pro SemiBold, `lh 1.2`, `text/primary`), arrow `15×14`.
    - Right: `Button / Start Now` primary accent pill `130×54`; label `ابدأ الآن` (`15px` Readex Pro SemiBold, `lh 1.2`, `accent/on`), arrow `15×14`.
- Scoreboard at `(64, 724)`, `1216×112` (same glass panel radius `18`, four equal columns, gap `6`, padding x `32`, right-aligned content). Values `44px` Unbounded Medium, `lh 1`, tracking `-1%`; captions `13px` Readex Pro Regular, `lh 1.75`, `text/muted`. Figma node order is Stat 4 → Stat 1, producing this left-to-right display:

| Cell (left → right) | Value | Caption |
| --- | --- | --- |
| Stat 4 | `%` accent + `99` primary | رضا العملاء |
| Stat 3 | `10` primary | مدرب معتمد |
| Stat 2 | `30` primary | حصة أسبوعية |
| Stat 1 | `+` accent + `500` primary | عضو سعيد |

### 3.3 EN Mobile Hero — VERIFIED

- Final UI frame `178:3` inside `178:2`; prototype instance `196:26424` inside `184:11344`; `390×780` at `(0, 0)`.
- Background image full bleed, cover; scrim `178:5`: `linear-gradient(to top, #060a12f7, #060a12bf 45%, #060a1240)`, inset `0` (full `390×780`). HUD ticks `178:6` inset `14`.
- Content `178:7` at `(24, 350)`, `342×390`, gap `18` (final state):
  - Chip `178:8` at `(0, 0)`, `211×33`: dot `6×6` at `(13, 13.5)`; text `178:10` at `(27, 8)` `171×17`: `LEADER ACADEMY — 2023`.
  - Headline `178:11` at `(0, 51)`, `337×107`: `Unbounded SemiBold`, `lh 1.12`, tracking `-1%`:
    - `YOUR PATH TO` `178:12`: `34px`, `text/primary`
    - `PROFESSIONALISM` `178:13`: `28px`, `text/primary`
    - `BEGINS HERE` `178:14`: `34px`, `text/accent`
  - Sub at `(0, 176)`, `342×78`: same English copy; `16px` Space Grotesk Regular, `lh 1.6`, `text/muted`.
  - CTAs `178:16` at `(0, 272)`, `342×118`, vertical stack gap `10`; both buttons full width `342×54`:
    - `Button / Start Now` `178:63` at `(0, 0)`: primary accent pill, padding x `26`, radius `999`, label `15px` Space Grotesk Bold, `accent/on`, arrow `15×14`.
    - `Button / View Services` `178:66` at `(0, 64)`: secondary pill, `1.5px border/strong`, label `15px` Space Grotesk Bold, `text/primary`, arrow `15×14`.
- Mobile scoreboard `178:71` at `(0, 780)`, `390×204` (shown composition; see section 3.6 for the 2×2 card contents and reveal).

### 3.4 AR Mobile Hero — VERIFIED

- Prototype Home `184:13545` contains `Hero — Kick-off` instance `196:29406` at `(0, 0)`, `390×780`; AR prototype Home frame is `390×8231`.
- Background image full bleed `390×780` (Figma image fill is scaled/cropped: recorded `left -90.48%`, width `238.1%` of container — use the exported asset with equivalent crop/cover rather than a new crop).
- Single bottom scrim `I196:29406;196:29349`: `linear-gradient(to top, #060a12f7, #060a12bf 45%, #060a1240)`, inset `0`. HUD ticks inset `14`.
- Content at `(24, 350)` in final step (`(24, 390)` in Step 0), `342×377`, gap `18`, right-aligned RTL:
  - Chip at `(192, 0)` within content (`150×34`): `ليدر أكاديمي — 2023` + dot.
  - Headline at `(185, 52)`, `157×117`, right-aligned:
    - `طريقك نحو`: `30px` Readex Pro SemiBold, `lh 1.42`, `text/primary`
    - `الاحتراف`: `28px` Unbounded SemiBold, `lh 1.12`, tracking `-1%`, `text/primary` (literal mixed-font line in Figma)
    - `يبدأ من هنا`: `30px` Readex Pro SemiBold, `lh 1.42`, `text/accent`
  - Sub at `(0, 187)` within content, `342×54`: same Arabic copy; `15px` Readex Pro Regular, `lh 1.8`, `text/muted`.
  - CTAs at `(0, 259)` within content, `342×118`, vertical stack gap `10`, right-aligned; both buttons `342×54`:
    - Top: `Button / Start Now` primary accent pill, radius `999`, padding x `26`, gap `12`, label `ابدأ الآن` (`15px` Readex Pro SemiBold, `accent/on`), arrow `15×14`.
    - Bottom: `Button / View Services` secondary pill, `1.5px border/strong`, label `عرض الخدمات`, arrow `15×14`.
- Mobile scoreboard is `196:32151` at `(0, 780)`, `390×206` in the prototype; see section 3.6.

### 3.5 Hero CTA destinations — VERIFIED

| Locale / viewport | Start Now | View Services | Transition |
| --- | --- | --- | --- |
| EN Desktop | → Sign in `184:5746` | → Services `184:4186` | `PUSH LEFT 0.70 s`, custom cubic-bezier `(0.22, 1, 0.36, 1)` |
| AR Desktop | → Sign in `184:8544` | → Services `184:6984` | `PUSH RIGHT 0.70 s`, same curve |
| EN Mobile | → Sign in `184:13254` | → Services `184:12055` | `PUSH LEFT 0.70 s`, same curve |
| AR Mobile | → Sign in `184:15466` | → Services `184:14267` | `PUSH RIGHT 0.70 s`, same curve |

- Records are repeated with the same destinations across every hero intro step (EN Desktop `193:20348`/steps, AR Desktop `196:23451`, `196:23372`, `196:23413`; EN Mobile `196:26424`, `196:26385`, `196:26406`; AR Mobile `196:29406`, `196:29367`, `196:29388`). **VERIFIED.**
- On AR Desktop the left button is View Services and the right is Start Now; on mobile Start Now is on top and View Services below in both locales. Arrow assets are locale/RTL-appropriate per Figma (`15×14`). **VERIFIED.**

### 3.6 Hero intro motion — VERIFIED

**Shared motion record (all four locales):**

1. Initial step (`Step=0`) waits `0.30 s` (`AFTER_DELAY 0.3 s`), then `CHANGE_TO` Step 1 with `SMART_ANIMATE`, duration `1.10 s`, easing custom cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition=true`.
2. Step 1 waits `0.15 s`, then `CHANGE_TO` Step 2 with `SMART_ANIMATE`, duration `0.90 s`, same easing, `resetScrollPosition=true`.
3. Step 2 is the settled final composition. Plays once per page load/intro and stays; the design-system motion board specifies the sequence as floodlights → headline → CTA. Do not restart on unrelated re-renders.

**Node IDs and step geometry:**

| Locale / viewport | Initial instance | Step 1 | Step 2 (final) |
| --- | --- | --- | --- |
| EN Desktop | `193:20348` (component set `193:20347`; Step 0 `193:20228`) | `193:20269` | `193:20310` |
| AR Desktop | `196:23451` | `196:23372` | `196:23413` |
| EN Mobile | `196:26424` (Step 0 component symbol `196:26364`) | `196:26385` | `196:26406` |
| AR Mobile | `196:29406` | `196:29367` | `196:29388` |

**Opacity / position states — VERIFIED:**

| Element | Step 0 (initial) | Step 1 | Step 2 (final) |
| --- | --- | --- | --- |
| Scene image | opacity `12%` | opacity `85%` | `100%` |
| Flash layer | opacity `0` | opacity `0` (present) | opacity `0` (present) |
| Chip | opacity `0` | visible | visible |
| Headline | opacity `0` | visible | visible |
| Sub copy | opacity `0` | opacity `0` | visible |
| CTAs | opacity `0` | opacity `0` | visible |
| Scoreboard | opacity `0` | opacity `0` | visible |
| Desktop content Y | `208` | `168` | `168` (EN: `(64, 168)`; AR: `(460, 168)`) |
| Desktop scoreboard Y | `764` | `748` | `724` |
| Mobile content Y | `390` | `350` | `350` |

- The `Flash` layer is present in the hero composition at `opacity 0` in all inspected steps, including the settled frame; it has no visible effect in the final static state. **VERIFIED.**
- Step 0 shows only the darkened scene image (`12%`); Step 1 brings in the chip + headline at `85%` image opacity while raising content and scoreboard; Step 2 finishes the scene, reveals supporting copy/CTAs/scoreboard, and settles the scoreboard upward. **VERIFIED from step properties.**
- `resetScrollPosition=true` means transitioning to the next step resets scroll position; verify during implementation that this does not unexpectedly jump a user who has scrolled during the intro. **DERIVED / implementation caution.** The prototype evidence supports the flag as recorded; product choice to preserve it is an owner/implementation consideration.

### 3.7 Mobile hero scoreboard component and reveal — VERIFIED

The mobile hero scoreboard is a separate component instance that animates itself to `State=Shown` after load:

- **EN**: hidden/default instance `196:29169` (in prototype Home `184:11344` at `(0, 780)`, `390×204`) → `AFTER_DELAY 0.35 s` → `CHANGE_TO` Shown `196:29148` with `SMART_ANIMATE`, duration `0.90 s`, custom cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition=true`.
- **AR**: hidden/default instance `196:32151` (in prototype Home `184:13545` at `(0, 780)`, `390×206`) → `AFTER_DELAY 0.35 s` → `CHANGE_TO` Shown `196:32130` with `SMART_ANIMATE`, duration `0.90 s`, same curve, `resetScrollPosition=true`.
- In the hidden state, the Grid has `opacity: 0`; the Shown state moves the Grid from `(16, 16)` to `(16, 8)` (an `8 px` upward rise) while revealing it. **VERIFIED.**
- EN Shown Grid `196:29149`: `358×188`, `flex-wrap`, gap `8`; four Stat cards `175×90`, positions `x=0/183`, `y=0/98`.
- AR Shown Grid `196:32131`: `358×190`, `flex-wrap`, gap `8`, `justify-end`; four Stat cards `175×91`, positions `x=0/183`, `y=0/99`.
- Stat card styling: background `bg/surface`, 1 px `border/default`, radius `16`, padding `16`, column flex gap `4`, items-start EN / items-end AR.
- Number: `30px` Unbounded Medium, `lh 1`, tracking `-1%`, `text/primary`, with `+`/`%` accent glyph `2px` gap. EN captions: `14px` Space Grotesk Regular, `lh 1.55`, `text/muted`; AR captions: `13px` Readex Pro Regular, `lh 1.75`, `text/muted`.

| Position | EN Shown content | AR Shown content |
| --- | --- | --- |
| Top-left | `500+` / Happy Members | `% 99` / رضا العملاء |
| Top-right | `30` / Weekly Classes | `10` / مدرب معتمد |
| Bottom-left | `10` / Certified Trainers | `30` / حصة أسبوعية |
| Bottom-right | `99%` / Customer Satisfaction | `+ 500` / عضو سعيد |

- The mobile hero intro (section 3.6) and this scoreboard reveal are separate timed records: the hero step 0→1 begins at `0.30 s` and lasts `1.10 s`; the scoreboard hidden→shown begins at `0.35 s` and lasts `0.90 s`. Both records exist on the mobile Home. **VERIFIED.** Whether both should replay on every page visit or only once per session follows the motion board's "plays once and stays" rule; exact orchestration between the hero steps' opacity on the scoreboard slot and the scoreboard's own state transition must be validated during implementation. **DERIVED / implementation note.**

---

## 4. Theme, RTL, and shared implementation notes

- **Theme:** Day/Night toggles in the desktop HUD set `VariableID` mode `155:1` (Day) or `155:0` (Night) plus booleans `190:3`/`190:4`. Both EN and AR HUD instances carry identical records. Initial theme defaults, persistence, and switcher behavior are governed by the existing design-system spec and `docs/design-system-open-items.md`; do not infer a new initial mode from this document.
- **RTL:** Arabic desktop mirrors the rail to the right edge, opens the flyout to the left, mirrors the active glider/zone widths (`84` px), moves the chevron to the left of Zone / 4, mirrors the HUD top composition and anchors it to the left edge of the frame, and mirrors the scoreboard stat order. Use CSS logical properties (`inset-inline-start/end`, `border-inline-end`, `padding-inline`, etc.) rather than hardcoded left/right where possible; keep the verified directional values as the source for logical mapping.
- **Mobile RTL:** AR Top Bar swaps the left/right groups (Cart+Map on the left, Back+Logo on the right) and mirrors the chip's dot/text placement; AR Scoreboard Nav swaps Prev/Next sides while keeping Now centered.
- **Tokens:** Use centralized token names (`bg/page`, `bg/surface`, `glass/fill`, `glass/stroke`, `border/default`, `border/strong`, `text/primary`, `text/muted`, `text/accent`, `accent/default`, `accent/glow`, `accent/on`) from `src/styles/theme.css`. The scrim gradients are page-level visual layers; if implemented, define them as centralized custom properties rather than ad-hoc inline colors.
- **Assets:** Logo, logo badge, map icon, bag/cart icons, arrow icons, HUD ticks, and hero images are original Figma assets; use the approved exported local assets documented in `docs/design-system-assets.md` and do not draw replacements.
- **Accessibility:** Figma prototype records do not establish keyboard/focus behavior; preserve semantic markup, native keyboard behavior, and visible focus per project rules. **UNVERIFIED in Figma.**

---

## 5. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| Classes dropdown row clicks (`All classes`, `Timetable`) | **UNVERIFIED / OWNER DECISION** | No `ON_CLICK` records exist on the dropdown root, items, or anchors in EN/AR Home. Product must decide destinations and click behavior; do not assume Classes/Timetable navigation. |
| Desktop Timetable access via rail/Flyout | **UNVERIFIED / OWNER DECISION** | `Zone / 5` and `Name / 5` are `hidden=true`; the only visible Timetable item is the non-interactive Classes dropdown row. Timetable is otherwise reached via page CTAs (per prototype map). Decide desktop nav entry behavior before implementation. |
| Classes dropdown visibility binding/animation | **DERIVED / UNVERIFIED** | `VariableID:388:62567` is set true by Zone / 4 `MOUSE_ENTER` and false by dropdown `MOUSE_LEAVE`; dropdown instances are hidden in Home frames. The actual visibility binding and any appear/disappear animation are not explicitly recorded. |
| Desktop rail close behavior | **UNVERIFIED / OWNER DECISION** | Only rail root `MOUSE_ENTER` → open is recorded; no `MOUSE_LEAVE` close action exists. Decide whether open state persists, closes on leave/outside click, or closes on navigation. |
| Scroll/sticky behavior of desktop rail, HUD top, dropdown, mobile bars | **UNVERIFIED** | Nodes are direct children of the Home frames at the recorded positions; scroll-pinning behavior is not established by inspected interactions. |
| Mobile language switch | **UNVERIFIED / OWNER DECISION** | No language control appears in the mobile Top Bar or Scoreboard Nav. Do not invent one. |
| Mobile Scoreboard Nav Prev action | **UNVERIFIED for non-Home pages; verified inert on Home Page=01** | `Prev` has no `ON_CLICK` record on Home `184:11786` / `184:13987`. |
| Keyboard/focus, touch/hover parity, reduced-motion behavior | **UNVERIFIED / OWNER DECISION** | Prototype only encodes pointer clicks, hover enter, scroll reset, and timed animations. Follow project accessibility rules and decide hover replacement on touch/tablet. |
| Hero intro replay policy | **OWNER DECISION / implementation** | Motion board: sequence plays once and stays. Confirm whether replay is per hard page load, per session, or disabled on return visits; keep the recorded timings/easing otherwise. |
| Tablet layout and interaction adaptation | **UNVERIFIED (no Figma tablet design) / OWNER DECISION** | Derive from verified Desktop + Mobile endpoints; do not claim a Figma-verified tablet design. Decide breakpoints between mobile Top Bar/Scoreboard Nav and desktop Zone Rail/HUD top. |
| AR mobile HUD chip typography and AR dropdown header typography | **UNVERIFIED details** | Text, boxes, and positions are verified; exact font classes for these specific AR text nodes were not extracted. Use Readex Pro per Arabic type system unless the final Figma node specifies otherwise. |

---

## 6. Quick node index

| Element | EN | AR |
| --- | --- | --- |
| Desktop Home prototype / final | `184:3394` / `162:2` | `184:6192` |
| Zone Rail closed / open | `160:10` / `160:577` | closed in set `160:2297` / open `160:1730` |
| Rail Map button | `160:609` (open `160:606` rail) | `160:1762` (open `160:1759` rail) |
| Rail Zone / 4 | `160:622` (open `160:606` rail) | `160:1775` |
| Flyout | `160:578` | `160:1731` |
| Classes dropdown | `388:62640` | `388:62793` |
| HUD top | `162:117` / prototype `184:3851` | `184:6649` |
| HUD utilities | `368:21417` | `368:22759` |
| Desktop hero | `162:3` | `196:23451` |
| Desktop hero scoreboard | `162:34` | inside `196:23451` (`Stat 4`…`Stat 1`) |
| Mobile Home prototype / final | `184:11344` / `178:2` | `184:13545` |
| Mobile Top Bar symbol / Home instance | `177:25` / `184:11785` (`179:342` final) | `177:166` / `184:13986` |
| Mobile Scoreboard Nav set / Home instance | `177:165` / `177:48` Page=01 / `184:11786` (`179:365` final) | `177:306` / `177:189` Page=01 / `184:13987` |
| Mobile hero | `178:3` (`196:26424` prototype) | `196:29406` |
| Mobile scoreboard hidden → shown | `196:29169` → `196:29148` | `196:32151` → `196:32130` |

**Research status:** Complete for the inspected EN/AR Desktop and Mobile Home nav/hero facts. No code, styles, messages, assets, or configs were modified.

---

# Concept 2 Home — Journey 01 and Journey 02

## Scope and source

**Research only.** This section extends the Home reference with the first two Journey sections. It records the verified Concept 2 Figma structure, content, geometry, states, motion, and prototype interactions for EN/AR Desktop and Mobile. It does not authorize website implementation.

- **Source:** Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`, Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`.
- **Desktop final UI frames:** Journey 01 `164:76`, Journey 02 `164:109`.
- **EN Mobile final UI frames:** Journey 01 `178:91`, Journey 02 `178:114`.
- **Prototype Home instances:** EN Desktop `193:20435` / `193:20540`; AR Desktop `196:23540` / `196:23645`; EN Mobile `196:26489` / `196:26587`; AR Mobile `196:29471` / `196:29569`.
- Status labels retain the document definitions: **VERIFIED**, **DERIVED**, **UNVERIFIED**, and **OWNER DECISION**.

## 1. Section inventory and composition

### 1.1 Home placement — VERIFIED

| Locale / viewport | Journey 01 | Journey 02 |
| --- | --- | --- |
| EN Desktop Home `162:2` | `164:76`, `(x=96, y=900)`, `1344×820` | `164:109`, `(x=96, y=1720)`, `1344×844` in the Desktop UI page; the EN prototype Home instance is `193:20540`, `1344×820` |
| AR Desktop Home `184:6192` | `196:23540`, `(x=0, y=900)`, `1344×820` | `196:23645`, `(x=0, y=1720)`, `1344×820` |
| EN Mobile Home `178:2` | `178:91`, `(x=0, y=984)`, `390×794` | `178:114`, `(x=0, y=1778)`, `390×1088` |
| AR Mobile Home `184:13545` | `196:29471`, `(x=0, y=986)`, `390×653` | `196:29569`, `(x=0, y=1639)`, `390×1019` |

- EN Desktop Journey 01 begins immediately after the 900 px hero. Journey 02 begins at page y `1720`, after Journey 01. **VERIFIED.**
- EN Mobile Journey 01 begins after the 780 px hero and 204 px scoreboard (`y=984`). Journey 02 begins at `y=1778`. **VERIFIED.**
- AR Mobile Journey 01 begins at `y=986` because the AR mobile scoreboard is `206` px high; Journey 02 begins at `y=1639`. **VERIFIED.**
- The Desktop UI Journey 02 frame has height `844`, while the prototype EN/AR Desktop Journey 02 instances use `820`. The prototype instance is the interaction reference; the static Desktop UI frame is the visual reference for its own frame. **VERIFIED.**

### 1.2 Shared section model — VERIFIED

Each section has a scene and content region. The scene contains a story image/object, edge fade, HUD ticks, chapter index, and progress track. The content contains an accent section label, title, body or path controls, and metadata/actions.

| Section | Desktop arrangement | Mobile arrangement |
| --- | --- | --- |
| Journey 01 EN | Scene left `560×820`; Content right `784×820` | Scene first `390×320`; Content below |
| Journey 01 AR | Content left `784×820`; Scene right `560×820` | RTL scene first; content below, right aligned |
| Journey 02 EN | Content left `784` wide; Scene right `560` wide | Scene first `390×320`; content below |
| Journey 02 AR | Scene left `560` wide; Content right `784` wide | RTL scene first; content below, right aligned |

The scene/content alternation is **VERIFIED** from the direct child order of the final and prototype section frames. Arabic mirrors the desktop arrangement and aligns content to the right. **VERIFIED.**

### 1.3 Shared scene visual system — VERIFIED

- Desktop scene: `560` px wide, section height `820` px; HUD ticks inset `24`, producing a `512` px wide tick area. Journey 02 uses a `796` px high tick vector in the static frame `164:109`; prototype/shown symbols use the section height. **VERIFIED.**
- Mobile scene: `390×320`; HUD ticks are not a separate visible child in the mobile Journey symbols. **VERIFIED.**
- Story image/object uses original Figma assets. The exact exported asset filenames are supplied by Figma design context and must be mapped to approved local assets; the temporary MCP asset URLs are not runtime sources. **VERIFIED asset origin; local filename mapping is implementation work.**
- Desktop edge fade: EN uses a left-to-right gradient with transparent start and dark `#060a12d9` toward the content edge at approximately `70%`; AR mirrors this with a right-to-left gradient. **VERIFIED.**
- Mobile Fade is a vertical gradient over the full `390×320` scene; EN and AR use mirrored scene alignment. The exact generated gradient fallback should be replaced by the centralized page/scrim token when implementing. **VERIFIED gradient direction; token mapping is implementation work.**
- Chapter index uses a translucent dark surface `#060a12b8`, backdrop blur `8px`, rounded corners, and an accent chapter number. Desktop index is at `(36, 36)` in EN; Arabic is at the right side `(right=36, y=36)`. Mobile index is at `(24, 24)` EN and `(right=24, y=24)` AR. **VERIFIED.**
- Progress track is a `2` px desktop line along the content-facing scene edge and a `3` px mobile line at the bottom of the scene. The accent progress length is section-specific and shown below. **VERIFIED.**

## 2. Journey 01 — About Leader Academy

### 2.1 Content and geometry — EN Desktop

Reference frame `164:76`; prototype initial instance `193:20435`; shown state `193:20413`.

- Overall frame: `1344×820`.
- Scene `164:77`: `560×820`; Story object `164:78`; Edge fade `164:79`; HUD ticks `164:80` at `(24, 24)` `512×772`.
- Chapter index `164:81`: `(36, 36)`, `109×44`; `No.` `164:82` is `01`; `Of` `164:83` is `/ 04`.
- Track `164:84`: `2×820` at the scene's content edge; Track progress `164:85`: `2×205`.
- Content `164:86`: `(x=560)`, `784×820`, horizontal padding `80`, vertical padding `110`, flex gap `28`, centered vertically.
- Section label `164:87`: `(80, 241)`, `181×17`; dot `164:88` `8×8`; label `164:89`: `ABOUT LEADER ACADEMY`.
- Title `164:90`: `(80, 286)`, `624×84`; `36px` Unbounded Medium, line-height `1.16`, tracking `-1%`, `text/primary`: `EMPOWERING YOUR PROFESSIONAL JOURNEY`.
- Body `164:91`: `(80, 398)`, `624×120`; `19px` Space Grotesk Regular, line-height `1.6`, `text/muted`: `Leader Academy is designed to empower your professional journey by providing a supportive community, personalized training plans, and access to the best clubs in the Kingdom. Our mission is to help you achieve your goals and build a career that you're proud of.`
- Meta `164:92`: `(80, 546)`, `199×33`, gap `14`:
  - Chip `164:93`: `113×33`, border `border/strong`, radius `8`, padding x `12`, y `7`, dot `164:94` `6×6`, text `164:95` `EST. 2023` in `12px` JetBrains Mono Medium, line-height `1.4`, tracking `8%`.
  - About button `164:104`: `(127, 0.5)`, `72×32`, gap `12`, label `About`, `15px` Space Grotesk Bold, arrow `15×14`.

### 2.2 Content and geometry — AR Desktop

Reference prototype instance `196:23540`; shown state `196:23518`.

- Overall frame: `1344×820`; Content is left and Scene is right, with RTL alignment.
- Content `I196:23540;196:23496`: left region `784×820`, padding x `80`, y `110`, items-end, gap `28`.
- Section label `I196:23540;196:23497`: final shown position `(x=602, y=273.5)`, `102×18`; text `عن ليدر أكاديمي`, dot `8×8` on the right. Text is `12px` Readex Pro Medium, line-height `1.5`, accent.
- Title `I196:23540;196:23500`: final shown position `(x=80, y=319.5)`, `624×44`; text `نُمكّن رحلتك نحو الاحتراف`, `30px` Readex Pro SemiBold, line-height `1.46`, primary, right aligned.
- Body `I196:23540;196:23501`: final shown position `(x=80, y=391.5)`, `624×93`; text `صُممت ليدر أكاديمي لتعزيز مسيرتك المهنية من خلال توفير مجتمع داعم، وخطط تدريبية مخصصة، وإتاحة الوصول إلى أفضل الأندية في المملكة. تتمثل رسالتنا في مساعدتك على تحقيق أهدافك وبناء مسيرة مهنية تفخر بها.`; `17px` Readex Pro Regular, line-height `1.8`, muted, right aligned.
- Meta `I196:23540;196:23502`: final shown position `(x=495, y=512.5)`, `209×34`, gap `14`, items-end:
  - About button `I196:23540;196:23503`: `81×32`, Arabic label `من نحن`, `15px` Readex Pro SemiBold, line-height `1.2`, arrow `15×14`.
  - Chip `I196:23540;196:23504`: `114×34`, border `border/strong`, radius `8`, padding x `12`, y `7`; text `تأسست 2023`, `12px` Readex Pro Medium; dot `6×6` on the right.
- Scene `I196:23540;196:23507`: right `560×820`; story object instance `206:27713` is positioned at `y=-110` in the initial instance and fills the shown scene at `y=0`; edge fade is mirrored to `bg-gradient-to-l`; chapter index is right aligned at `right=36`; the track is at the left content edge and progress is `205` px. **VERIFIED.**

### 2.3 Content and geometry — EN Mobile

Reference final frame `178:91`; prototype initial instance `196:26489`; shown state `196:26469`.

- Overall frame: `390×794`.
- Scene `178:92`: `(0, 0)`, `390×320`; image `178:93`; Fade `178:94`; chapter index `178:95` at `(24, 24)`, `92×32`, text `01` / `/ 04`; progress `178:98` at `(0, 317)`, `97.5×3`.
- Content `178:99`: `(0, 320)`, `390×474`, horizontal padding `24`, vertical flow gap `18`.
- Section label `178:100`: `(24, 8)`, `181×17`; `ABOUT LEADER ACADEMY`; dot `8×8`.
- Title `178:103`: `(24, 43)`, `342×132`; `28px` Unbounded SemiBold, line-height `1.18`, tracking `-0.8%`, primary.
- Body `178:104`: `(24, 193)`, `342×182`; `16px` Space Grotesk Regular, line-height `1.6`, muted; same English body copy as Desktop.
- Meta `178:105`: `(24, 393)`, `197×33`, gap `12`; chip `178:106` `113×33`, and About button `178:109` at `(125, 0.5)`, `72×32`.
- Prototype shown state `196:26469` has the same final composition. Its story object uses the mobile story variant `206:27771`; photo geometry is `397.8×326.4` at `(-7.9, -1.2)`, floodlight glow `351×210.6` at `(-87.75, -77.22)`, pitch glow `312×80` at `(97.5, 230.4)`. **VERIFIED.**

### 2.4 Content and geometry — AR Mobile

Reference prototype initial instance `196:29471`; shown state `196:29451`.

- Overall frame: `390×653`; RTL content is right aligned.
- Scene `I196:29471;196:29431`: `390×320`; story image starts at `y=-110` in the initial instance and is at `y=0` in shown state; Fade is vertical; chapter index is at `right=24`, `24`, `92×32`, displayed `/ 04` then `01`; progress is at the right edge, `97.5×3`.
- Content `I196:29471;196:29438`: `(0, 320)`, `390×333`, padding x `24`, items-end, gap `18`.
- Section label `I196:29471;196:29439`: final shown position `(x=264, y=56)`, `102×18`; `عن ليدر أكاديمي`, `12px` Readex Pro Medium, accent, dot on the right.
- Title `I196:29471;196:29442`: `(24, 92)`, `342×36`; `نُمكّن رحلتك نحو الاحتراف`, `25px` Readex Pro SemiBold, line-height `1.45`, primary, right aligned.
- Body `I196:29471;196:29443`: `(24, 146)`, `342×135`; Arabic body copy from section 2.2, `15px` Readex Pro Regular, line-height `1.8`, muted, right aligned.
- Meta `I196:29471;196:29444`: `(x=159, y=299)`, `207×34`; About button `81×32` with `من نحن`, chip `114×34` with `تأسست 2023`, dot on the right.

## 3. Journey 02 — Football Paths

### 3.1 Content and geometry — EN Desktop

Reference frame `164:109`; prototype initial instance `193:20540`; shown state `193:20501`.

- Prototype overall frame: `1344×820`; Content is left `784` wide and Scene is right `560` wide.
- Content `164:119` / shown `193:20511`: padding x `80`, y `110`, vertical gap `28`.
- Section label `164:120`: `(80, 110)`, `132×17`; dot `164:121` `8×8`; text `FOOTBALL PATHS` (`12px` JetBrains Mono Medium, line-height `1.4`, tracking `8%`, accent).
- Title `164:123`: `(80, 155)`, `624×84`; text `CHOOSE YOUR FOOTBALL PATH`; `36px` Unbounded Medium, line-height `1.16`, tracking `-1%`, primary.
- Segment control `164:124`: `(80, 267)`, `188×45`, border `border/strong`, radius `999`, padding `4`, gap `4`:
  - Men `164:125`: `76×35`, active `accent/default`, radius `999`, padding x `22`, y `10`, `15px` Space Grotesk Bold, `accent/on`.
  - Women `164:127`: `98×35`, inactive, same padding/radius, `15px` Space Grotesk Bold, `text/muted`.
- Women state segment/card symbols are hidden initially: `326:8784` and `326:8770`, `hidden=true`. **VERIFIED.**
- Men path card `164:129`: `(80, 340)`, `624×322`, background `bg/surface`, 1 px `border/default`, radius `24`, padding `20`, gap `28`.
  - Image `164:130`: `(21, 21)`, `220×280`, radius `16`, current visible card image is `path-intel`.
  - Info `164:131`: `(269, 21)`, `334×250`, padding top `8`, gap `12`.
  - Tags: `INTERMEDIATE` accent glow/border chip `123×33`; `Ages: 13–15` strong-border chip `115×33`; each has x `12`, y `7` padding and radius `8`.
  - Name `164:137`: `Game Intelligence`, `22px` Unbounded Medium, line-height `1.3`, tracking `-0.5%`.
  - Tagline `164:138`: `Read the game and make better decisions`, `16px` Space Grotesk Regular, line-height `1.6`, primary.
  - Description `164:139`: `Build football awareness, movement off the ball, and quick decision-making through coached drills and small-sided play.`, `14px` Space Grotesk Regular, line-height `1.55`, muted.
  - View More `164:140`: `102×32`, label `View More`, `15px` Space Grotesk Bold, arrow `15×14`.
- Path carousel `206:25398`: `(80, 396)`, `624×394`; card is `322` high and pager `164:145` is `(80, 690)`, `177×44`, gap `16`, count `02 / 04` in `12px` JetBrains Mono Medium, muted, tracking `8%`.
- Gallery `I206:25398;206:25299`: `(21, 21)`, `220×280`, overflow clipped, radius `16`; strip is `880×280` and contains `path-ball`, `path-intel`, `path-match`, and `path-elite`, with corresponding women image variants controlled by `gender/womenopacity`. **VERIFIED.**
- Scene `164:110`: `(784, 0)`, `560×844` in the static frame; prototype shown scene `193:20502` is `560×820`. Chapter index is `(36, 36)`, number `02`, `/ 04`; progress is `410` px in the shown state. **VERIFIED.**

### 3.2 Content and geometry — AR Desktop

Reference prototype initial instance `196:23645`; shown state `196:23606`.

- Overall frame: `1344×820`; Scene is left and Content is right; Content is RTL/right aligned.
- Scene `I196:23645;196:23595`: `560×820`; story object starts at `x=140` in the initial instance and is at `x=0` in shown state. Edge fade uses `bg-gradient-to-l`; chapter index is at `right=36`; track is at the left side and progress is `410` px in the shown state.
- Content `I196:23645;196:23567`: right region `784×820`, padding x `80`, y `110`, items-end, gap `28`.
- Section label `I196:23645;196:23568`: shown `(x=591, y=116)`, `113×18`; `مسارات كرة القدم`, `12px` Readex Pro Medium, line-height `1.5`, accent, right aligned, dot on the right.
- Title `I196:23645;196:23571`: shown `(x=80, y=162)`, `624×44`; `اختر مسارك في كرة القدم`, `30px` Readex Pro SemiBold, line-height `1.46`, primary, right aligned.
- Segment `I196:23645;196:23572`: shown `(x=537, y=234)`, `167×48`, border `border/strong`, radius `999`, padding `4`, gap `4`, right aligned:
  - Women `I196:23645;196:23573`: `75×38`, inactive, `15px` Readex Pro SemiBold, muted.
  - Men `I196:23645;196:23575`: `78×38`, active accent, `15px` Readex Pro SemiBold, accent/on.
- Path carousel `I206:26454`: `(80, 366)`, `624×394`; card layout is mirrored: Info first at `x=21`, Gallery at `x=383`, both inside the `624×322` card.
- Current card content (`is2` variant) is Arabic: tags `متوسط` and `الأعمار: 13–15`; name `فهم اللعب`; tagline `اقرأ الملعب واتخذ قرارات أفضل`; description `طوّر الوعي بكرة القدم، والتحرك دون كرة، وسرعة اتخاذ القرار عبر تدريبات موجّهة ومباريات مصغّرة.`; View More label `عرض المزيد`. Text uses Readex Pro and is right aligned.
- AR Pager `I206:26454;206:26349`: `(447, 350)`, `177×44`; visual order is Next, count `02 / 04`, Prev. This mirrors the EN pager. **VERIFIED.**

### 3.3 Content and geometry — EN Mobile

Reference final frame `178:114`; prototype initial instance `196:26587`; shown state `196:26550`.

- Overall frame: `390×1088`.
- Scene `178:115`: `390×320`; image `178:116`; Fade `178:117`; chapter index `178:118` at `(24, 24)`, `99×32`, `02` / `/ 04`; progress `178:121` at `(0, 317)`, `195×3`.
- Content `178:122`: `(0, 320)`, `390×768`, padding x `24`, flow gap `18`.
- Section label `178:123`: `(24, 8)`, `132×17`; `FOOTBALL PATHS`, `12px` JetBrains Mono Medium, accent.
- Title `178:126`: `(24, 43)`, `342×66`; `CHOOSE YOUR FOOTBALL PATH`; `28px` Unbounded SemiBold, line-height `1.18`, tracking `-0.8%`, primary.
- Segment `178:127`: `(24, 127)`, `188×45`; Men active and Women inactive, same styles as Desktop.
- Men card `178:132`: `(24, 190)`, `342×530`, background `bg/surface`, border `border/default`, radius `22`, padding `15`, column gap `12`.
  - Gallery `178:133`: `(15, 15)`, `314×220`, radius `14`; current image `path-intel`.
  - Tags at `(15, 247)`, `244×33`: `INTERMEDIATE` (`123×33`) and `Ages: 13–15` (`115×33`), gap `6`.
  - Name at `(15, 292)`, `312×29`: `Game Intelligence`, `22px` Unbounded Medium.
  - Tagline at `(15, 333)`, `312×52`: `Read the game and make better decisions`, `16px` Space Grotesk Regular.
  - Description at `(15, 397)`, `312×66`: same English description, `14px` Space Grotesk Regular, muted.
  - Pager `178:142`: `(15, 475)`, `312×40`; View More `178:143` `(0, 4)`, `102×32`; arrows group `(159, 0)`, `153×40`, Prev `40×40`, count `02 / 04`, Next `40×40`.
- Women segment/card states `326:12368` / `326:12348` are hidden in the initial/final EN static frame. **VERIFIED.**
- Shown path carousel `206:25908` uses a `342×530` card, gallery `314×220`, strip `1256×220`, and four path image pairs controlled by `gender/womenopacity`. **VERIFIED.**

### 3.4 Content and geometry — AR Mobile

Reference prototype initial instance `196:29569`; shown state `196:29532`.

- Overall frame: `390×1019`; RTL alignment.
- Scene `I196:29569;196:29495`: `390×320`; story object begins at `x=140` and is at `x=0` in shown state; chapter index at `right=24`, `02` / `/ 04`; progress at the right edge, `195×3`.
- Content `I196:29569;196:29502`: `(0, 320)`, `390×699`, padding x `24`, items-end, gap `18`.
- Section label `I196:29569;196:29503`: shown `(x=253, y=8)`, `113×18`; `مسارات كرة القدم`, `12px` Readex Pro Medium, accent, right aligned, dot on the right.
- Title `I196:29569;196:29506`: `(24, 44)`, `342×36`; `اختر مسارك في كرة القدم`, `25px` Readex Pro SemiBold, line-height `1.45`, primary, right aligned.
- Segment `I196:29569;196:29507`: shown `(x=199, y=98)`, `167×48`, right aligned. Women is the left visual option and Men is the right active option. The options are `75×38` / `78×38`, Readex Pro SemiBold `15px`.
- Path carousel `I206:26964`: `(24, 164)`, `342×487`; card background `bg/surface`, border `border/default`, radius `22`, padding `14`, items-end, gap `12`.
  - Gallery `I206:26964;206:26865`: `(13, 15)`, `314×220`, radius `14`; strip `1256×220`; current card uses the `path-intel` image position.
  - Tags at `(155, 247)`, `172×34`: `متوسط` (`99×34`, accent glow/border) and `الأعمار: 13–15` (`67×34`, strong border), gap `6`, right aligned.
  - Name `فهم اللعب` at `(15, 293)`, `312×30`; `20px` Readex Pro Medium, line-height `1.5`.
  - Tagline `اقرأ الملعب واتخذ قرارات أفضل` at `(15, 335)`, `312×27`; `15px` Readex Pro Regular, line-height `1.8`.
  - Description `طوّر الوعي بكرة القدم، والتحرك دون كرة، وسرعة اتخاذ القرار عبر تدريبات موجّهة ومباريات مصغّرة.` at `(15, 374)`, `312×46`; `13px` Readex Pro Regular, line-height `1.75`, muted.
  - Pager `I206:26964;206:26857`: `(15, 432)`, `312×40`; arrows group is left `(0, 0)`, `140×40` with visual order Next, count `02 / 04`, Prev; View More `I206:26964;206:26864` at `(202, 4)`, `110×32` on the right.

## 4. Journey motion and interactions

### 4.1 Section reveal — VERIFIED

Each Desktop Journey section has two recorded state changes in the EN and AR Home prototypes:

- On desktop, section root `MOUSE_ENTER` → `State=Shown`, Smart Animate `1.10 s`, custom cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition=true`.
- The same section root also has `AFTER_DELAY 5.00 s` → `State=Shown` with the same transition.
- On mobile, the Home prototype uses `AFTER_DELAY 0.40 s` → `State=Shown`, Smart Animate `1.10 s`, the same cubic-bezier, `resetScrollPosition=true`. No mobile `MOUSE_ENTER` trigger was found.

| Locale / viewport | Journey 01 initial → shown | Journey 02 initial → shown |
| --- | --- | --- |
| EN Desktop | `193:20435` → `193:20413` | `193:20540` → `193:20501` |
| AR Desktop | `196:23540` → `196:23518` | `196:23645` → `196:23606` |
| EN Mobile | `196:26489` → `196:26469` | `196:26587` → `196:26550` |
| AR Mobile | `196:29471` → `196:29451` | `196:29569` → `196:29532` |

Initial state behavior is verified from the state contexts:

- Journey 01 initial story object is vertically offset by `-110` px on desktop/mobile and has opacity `15%`; the chapter index, section label, title, body, and meta are opacity `0`. The shown state moves the story object to its normal scene position and reveals the content.
- Journey 02 initial story object is horizontally offset (`x=-140` in EN Desktop, `x=140` in AR Desktop; corresponding mobile variants use the same directional story treatment) and has opacity `15%`; the chapter index, section content, segment, and path carousel are opacity `0`. The shown state restores the story object and reveals the content.
- These are direct summaries of the inspected state contexts. The exact CSS implementation of `resetScrollPosition` and the trigger orchestration is implementation work. **DERIVED implementation note.**

### 4.2 Story object reveal — VERIFIED

Each story object has a second animation:

- Trigger: `AFTER_DELAY 0.05 s`.
- Transition: `CHANGE_TO` a later story-object phase with Smart Animate `3.40 s`, easing `EASE_IN_AND_OUT`, `resetScrollPosition=true`.
- Journey 01: EN source `I193:20435;206:27648` → `206:27641`; AR source `I196:23540;206:27713` → `206:27641`; EN Mobile `I196:26489;206:27767` → `206:27760`; AR Mobile `I196:29471;206:27832` → `206:27760`.
- Journey 02: EN source `I193:20540;206:27667` → `206:27660`; AR source `I196:23645;206:27721` → `206:27660`; EN Mobile `I196:26587;206:27786` → `206:27779`; AR Mobile `I196:29569;206:27840` → `206:27779`.

The source story objects use a photo plus floodlight and pitch glow layers. Their inspected geometry is `560×820` on Desktop and `390×320` on Mobile, with the story image cropped to slightly exceed the scene bounds. **VERIFIED.**

### 4.3 Journey 01 action — VERIFIED

The About button is present in all inspected locale/viewport states and navigates with the shared page push:

| Locale / viewport | Button | Destination | Transition |
| --- | --- | --- | --- |
| EN Desktop | About `I193:20435;193:20412` | About Us `184:3856` | `PUSH LEFT 0.70 s`, custom cubic-bezier |
| AR Desktop | About `I196:23540;196:23503` | About Us `184:6654` | `PUSH RIGHT 0.70 s`, custom cubic-bezier |
| EN Mobile | About `I196:26489;196:26466` | About Us `184:11787` | `PUSH LEFT 0.70 s`, custom cubic-bezier |
| AR Mobile | About `I196:29471;196:29445` | About Us `184:13999` | `PUSH RIGHT 0.70 s`, custom cubic-bezier |

The button label is `About` in EN and `من نحن` in AR. **VERIFIED.**

### 4.4 Journey 02 gender selector — VERIFIED

The segment control switches between Men and Women using variable updates. The same records occur in EN/AR Desktop and Mobile:

- Men `ON_CLICK`: `SET VariableID:325:3217=true`, `VariableID:325:3218=false`, `VariableID:372:42155=0`.
- Women `ON_CLICK`: `SET VariableID:325:3217=false`, `VariableID:325:3218=true`, `VariableID:372:42155=100`.
- Initial visible state is Men active; Women card/segment state is hidden in the static EN frame. The AR shown composition also displays Men active, with RTL visual order. **VERIFIED.**
- `gender/womenopacity` controls the opacity of the parallel Women image variants in the path gallery. **VERIFIED from design context; variable naming is Figma evidence, not a production API.**

The active and inactive visual styles are shared across Desktop and Mobile: active uses `accent/default` and `accent/on`; inactive uses transparent surface and `text/muted`; outer control uses `border/strong`, radius `999`, padding `4`, and gap `4`.

### 4.5 Journey 02 carousel — VERIFIED

The carousel contains four path images: `path-ball`, `path-intel`, `path-match`, and `path-elite`, with a matching Women variant for each. The displayed card in the inspected Home state is `path-intel`, count `02 / 04`.

- **Drag:** Gallery `ON_DRAG` changes the strip state with Smart Animate `0.60 s`, custom cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition=true`.
- **Next:** changes to the next strip/card state with the same `0.60 s` Smart Animate.
- **Prev:** changes to the previous strip/card state with the same `0.60 s` Smart Animate.
- The inspected Page 02 state destinations are:
  - EN Desktop: Gallery/Next → `206:25333`; Prev → `206:25305`.
  - AR Desktop: Gallery/Next → `206:26389`; Prev → `206:26361`.
  - EN Mobile: Gallery/Next → `206:25843`; Prev → `206:25815`.
  - AR Mobile: Gallery/Next → `206:26899`; Prev → `206:26871`.
- EN desktop prototype IDs: Gallery `I193:20540;206:25398;206:25299`; View More `I193:20540;206:25398;206:25292`; Prev `I193:20540;206:25398;206:25294`; Next `I193:20540;206:25398;206:25297`.
- EN mobile prototype IDs: Gallery `I196:26587;206:25908;206:25908;206:25809`; View More `I196:26587;206:25908;206:25802`; Prev `I196:26587;206:25908;206:25804`; Next `I196:26587;206:25908;206:25807`.
- AR desktop prototype IDs: Gallery `I196:23645;206:26454;206:26355`; View More `I196:23645;206:26454;206:26347`; Next `I196:23645;206:26454;206:26350`; Prev `I196:23645;206:26454;206:26353`.
- AR mobile prototype IDs: Gallery `I196:29569;206:26964;206:26865`; View More `I196:29569;206:26964;206:26864`; Next `I196:29569;206:26964;206:26859`; Prev `I196:29569;206:26964;206:26862`.

### 4.6 Journey 02 View More — VERIFIED

View More opens the Services screen using the shared `0.70 s` page push:

| Locale / viewport | Destination | Direction |
| --- | --- | --- |
| EN Desktop | Services `184:4186` | LEFT |
| AR Desktop | Services `184:6984` | RIGHT |
| EN Mobile | Services `184:12055` | LEFT |
| AR Mobile | Services `184:14267` | RIGHT |

All records use custom cubic-bezier `(0.22, 1, 0.36, 1)`. **VERIFIED.**

## 5. Open items and implementation boundaries

| Item | Status | Notes |
| --- | --- | --- |
| Exact local filenames for Journey story/path assets | **VERIFIED origin / implementation mapping pending** | Figma design context supplies original assets and temporary MCP URLs. Use the approved local asset mapping in `docs/design-system-assets.md`; do not use temporary URLs at runtime. |
| Mobile Journey section reveal trigger | **VERIFIED** | Home records use `AFTER_DELAY 0.40 s`; no mobile hover trigger was found. Scroll-based reveal behavior beyond the recorded prototype is **UNVERIFIED**. |
| Desktop reveal replay behavior | **UNVERIFIED / OWNER DECISION** | Both `MOUSE_ENTER` and `AFTER_DELAY 5.00 s` are recorded. The product implementation must decide whether the section can replay after the initial state transition. |
| Women path data and destination behavior | **UNVERIFIED** | Figma records the visual state/variable changes and shared View More destination, but does not establish production data, availability, or backend behavior. |
| Carousel bounds/looping beyond the inspected states | **UNVERIFIED** | The prototype records Prev/Next/drag state changes. Exact boundary behavior and whether the carousel loops are not stated here. |
| Story animation replay policy | **OWNER DECISION** | Timing and easing are verified. Whether the animation replays per visit, per session, or only on first load follows the broader Home motion orchestration decision. |
| Tablet Journey layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma design is available. Derive the adaptation from Desktop and Mobile while preserving the verified hierarchy, content, and visual system. |
| Keyboard/focus and touch/drag accessibility | **UNVERIFIED / OWNER DECISION** | Prototype records clicks, drag, mouse enter, and timed changes. Preserve semantic controls, focus visibility, keyboard operation, and a usable touch equivalent during implementation. |

## 6. Journey node index

| Element | EN | AR |
| --- | --- | --- |
| Journey 01 static / shown | `164:76` / `193:20413` | `196:23540` / `196:23518` |
| Journey 02 static / shown | `164:109` / `193:20501` | `196:23645` / `196:23606` |
| Journey 01 mobile static / shown | `178:91` / `196:26469` | `196:29471` / `196:29451` |
| Journey 02 mobile static / shown | `178:114` / `196:26550` | `196:29569` / `196:29532` |
| Journey 02 EN Desktop carousel | `206:25398` | — |
| Journey 02 AR Desktop carousel | — | `206:26454` |
| Journey 02 EN Mobile carousel | `206:25908` | — |
| Journey 02 AR Mobile carousel | — | `206:26964` |
| Journey 01 story phase | `206:27648` → `206:27641` | `206:27713` → `206:27641` |
| Journey 02 story phase | `206:27667` → `206:27660` | `206:27721` → `206:27660` |

**Journey research status:** Complete for the inspected EN/AR Desktop and Mobile Home Journey 01 and Journey 02 facts. No code, styles, messages, assets, or configs were modified.
