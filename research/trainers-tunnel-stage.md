# Concept 2 Trainers — Tunnel stage (`Trainers · Tunnel`) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, tokens, assets, states, and prototype interactions for the **Trainers Tunnel stage** section (three-coach tunnel carousel + coach details) in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI page `153:4`, Mobile Final UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames, component states, and section placement

| Locale / viewport | Component set | State 1 | State 2 | State 3 | Prototype instance (current state) |
| --- | --- | --- | --- | --- | --- |
| EN Desktop | `198:30771` — `C2 · EN Desktop · Trainers · Tunnel` (`4312×880`) | `198:30648` — `Coach=1` (`1344×760`) | `198:30689` — `Coach=2` (`1344×760`) | `198:30730` — `Coach=3` (`1344×760`) | `198:30772` on screen `184:5007`, `Coach=3` |
| AR Desktop | `199:27373` — `C2 · AR Desktop · Trainers · Tunnel` | `199:27250` — `Coach=1` (`1344×760`) | `199:27291` — `Coach=2` (`1344×760`) | `199:27332` — `Coach=3` (`1344×760`) | `199:27374` on screen `184:7805`, `Coach=3` |
| EN Mobile | `199:31334` — `C2 · EN Mobile · Trainers · Tunnel` | `199:31214` — `Coach=1` (`390×1015`) | `199:31254` — `Coach=2` (`390×988`) | `199:31294` — `Coach=3` (`390×988`) | `199:31335` `Tunnel block` on screen `184:12665`, `Coach=3` |
| AR Mobile | `199:35214` — `C2 · AR Mobile · Trainers · Tunnel` | `199:35094` — `Coach=1` (`390×972`) | `199:35134` — `Coach=2` (`390×972`) | `199:35174` — `Coach=3` (`390×972`) | `199:35215` `Tunnel block` on screen `184:14877`, `Coach=3` |

- **Placement on prototype screens (VERIFIED):** EN Desktop screen `184:5007` places Tunnel `1344×760` at `(96, 294)`; AR Desktop screen `184:7805` places Tunnel at `(0, 298)`; EN Mobile screen `184:12665` places `Tunnel block` `390×988` at `(0, 317)`; AR Mobile screen `184:14877` places `Tunnel block` `390×972` at `(0, 286)`.
- **Final UI Night frames (VERIFIED):** EN Desktop page `174:887` → `Tunnel stage` `174:895` (`1344×760` at `(96, 294)`); AR Desktop page `176:2389` → `176:2397` (`1344×760` at `(0, 298)`); EN Mobile page `181:686` → `Tunnel stage` `181:693` (`390×520` at `(0, 317)`) + `Details` `181:716` (`390×468` at `(0, 837)` page-relative); AR Mobile page `182:3949` → `Tunnel stage` `182:3956` (`390×520` at `(0, 286)`) + `Details` `182:3979` (`390×452` at `(0, 806)` page-relative).
- **Final UI Day frames (VERIFIED):** EN Desktop page `183:4853` → `Tunnel stage` `183:4861`; AR Desktop page `183:6342` → `183:6350`; EN Mobile page `183:8125` → `Tunnel stage` `183:8132` + `Details` `183:8155`; AR Mobile page `183:9758` → `Tunnel stage` `183:9765` + `Details` `183:9788`.
- All Final UI Night/Day frames show **state 3** (`03 / 03`, Mobility active, all three facts visible), matching the prototype's current instance state. **VERIFIED**.
- **Section order / reuse:** Trainers Hero → Tunnel stage / Tunnel block → Final whistle CTA → Footer. The four component sets are page-specific Trainers tunnel components; no reuse on other inspected pages was observed (**UNVERIFIED** beyond inspected Trainers frames). The site header is not part of the section. **VERIFIED / DERIVED**.

## 1. Structure and layout — VERIFIED

The section is a dark cinematic **tunnel-carousel stage**: a full-bleed tunnel scene with dim/scrim, HUD tick frame and floor spotlight on Desktop; three coach portrait cards (one active front-and-center, two inactive flanking cards); a details panel/glass overlay; and a progress selector. On **Desktop** every layer is inside the single `1344×760` `Tunnel stage`; on **Mobile** the stage is `390×520` and the details card is stacked below it in a separate `Details` wrapper (`pb-56 pt-8 px-24`).

### 1.1 Desktop (`1344×760`)

**Stage background layers**

| Layer | EN Desktop | AR Desktop |
| --- | --- | --- |
| Root | `bg/page`, `1344×760`, `overflow-clip`, relative | same |
| Scene image `Image / scene-tunnel` | inset `0`, `1344×760`, `object-cover`, `opacity: 0.55` | inset `0`, `1344×760`, same image/crop, `opacity: 0.55` (not mirrored) |
| `Dim` | full `1344×760` rect, fill `#060a1259` | full `1344×760` rect, fill `#060a1259` |
| `Scrim` | `800×760` at `x=0`; horizontal gradient to right: `#060a12f2` → 50% `#060a1291` → `#060a1200` (dark at left, fades out by `x=800`) | `800×760` at `x=544` (right inset 0); gradient to left: `#060a12f2` → 50% `#060a1291` → `#060a1200` (dark at right, fades out by `x=544`) — mirrored |
| `HUD ticks` | vector SVG inset `28px` (`1288×704`), node `198:30652` | same inset `28px` (`1288×704`), node `199:27254` |
| `Spotlight floor` | ellipse SVG `520×80` at `(690, 650)`, node `198:30653` | mirrored `520×80` at `x=134` (`right: 690`) `y=650`, node `199:27255` |

**Coach cards**

| Card state | Size / position | Styling |
| --- | --- | --- |
| Active | `340×500`; EN at `(780, 130)`; AR at `(224, 130)` (physical mirror) | border `1.5px accent/default`, radius `22`, `overflow-clip`, `drop-shadow(0 24px 40px #c7ff2e38)`; image and `Fade` inset `-1.5px`; full opacity; active name `20px`; not clickable (no interaction record) |
| Inactive | `220×300` at `y=270`; EN left slot `x=640`, right slot `x=1100`; AR left slot `x=24`, right slot `x=484` (physical mirror) | border `1px border/strong`, radius `22`, `opacity: 0.55`, `overflow-clip`; image and `Fade` inset `-1px`; inactive name `15px`; clickable button (`ON_CLICK`) |
| Card image | `Image / coach-strength`, `Image / coach-cardio`, `Image / coach-mobility`; `object-cover`, fills the card | — |
| Card fade | gradient to top over image: bottom `#060a12e6` → 50% `#060a121a` → top `#060a1200`, inset matching border offset | — |
| Card name | bottom of card; `text/primary`; EN left-aligned; AR right-aligned (`dir="auto"`) | exact metadata coords vary per state/locale — see §1.4 and §8 |

**Card slot arrangement by state** (matches the physical mirror; active card is always centered at `(780,130)` EN / `(224,130)` AR):

| State | EN active | EN left slot `x=640` | EN right slot `x=1100` | AR active | AR left slot `x=24` | AR right slot `x=484` |
| --- | --- | --- | --- | --- | --- | --- |
| `Coach=1` | Strength (`Faisal Al-Harbi`) | Cardio (`Saad Al-Qahtani`) | Mobility (`Khalid Al-Otaibi`) | Strength (`فيصل الحربي`) | Mobility (`خالد العتيبي`) | Cardio (`سعد القحطاني`) |
| `Coach=2` | Cardio (`Saad Al-Qahtani`) | Mobility (`Khalid Al-Otaibi`) | Strength (`Faisal Al-Harbi`) | Cardio (`سعد القحطاني`) | Strength (`فيصل الحربي`) | Mobility (`خالد العتيبي`) |
| `Coach=3` | Mobility (`Khalid Al-Otaibi`) | Strength (`Faisal Al-Harbi`) | Cardio (`Saad Al-Qahtani`) | Mobility (`خالد العتيبي`) | Cardio (`سعد القحطاني`) | Strength (`فيصل الحربي`) |

**Details panel (Desktop)**

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Position / width | `(64, 150)`, `w=460`; heights by state: `245` (state 1), `203` (state 2), `467` (state 3); nodes `198:30666`, `198:30707`, `198:30748` | `(820, 150)` (`right: 64`), `w=460`; heights: `206` (state 1 `199:27268`), `206` (state 2 `199:27309`), `476` (state 3 `199:27350`) |
| Container | column, `gap: 20`, `padding: 32`, `align-items: flex-start`; `backdrop-filter: blur(12px)`; fill `glass/fill`; border `1px glass/stroke`; radius `24` | column, `gap: 20`, `padding: 32`, right-aligned (`items-end` equivalent; all content right-anchored); same blur/fill/border/radius |
| Contents | Index (`01 / 03`…) → Role → Fact rows (state 3 only) → Chip | Index → Role → Fact rows (state 3 only) → Chip, all right-aligned; chip has text then dot at physical right |
| Fact rows present? | **No in states 1 & 2** (`Fact / EXPERIENCE`, `QUALIFICATIONS`, `SPECIALIZATION` frames are `hidden="true"` in metadata/design context); **Yes in state 3** at `y=132/220/308`, each `394×68` | **No in states 1 & 2** (`hidden="true"`); **Yes in state 3** at `y=134/224/314`, each `394×70` |
| Index position | `(33, 33)` inside panel, `57×17` | `(370, 33)` inside panel, `57×17` (physical right; panel right padding `33`) |
| Role position | `(33, 70)`, `w=394`; height `84` in state 1 (2 lines), `42` in states 2–3 | `(33, 70)`, `w=394`, text right-aligned; height `44` all states |
| Chip position / size | `(33, 174)` state 1; `(33, 132)` state 2; `(33, 396)` state 3; `207×38` | `(252, 134)` state 1; `(252, 134)` state 2; `(252, 404)` state 3; `175×39` |

**Details card internals (shared by Desktop/Mobile unless noted)**

- **Fact row:** `border-top: 1px border/default`; column with label above value; Desktop `gap: 6`, `padding-top: 14px`, `width: 100%`; Mobile `gap: 4`, `padding-top: 12px`; EN left-aligned, AR right-aligned.
- **Chip:** row, `gap: 8`, `align-items: center`, `padding: 12px 7px` (`px 12`, `py 7`), `border: 1px border/strong`, radius `8`; contains `6×6` dot + text. EN order: dot then text (dot left). AR order: text then dot (dot physically right) with `justify-content: flex-end`.

**Selector (Desktop)**

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Position / size | `(64, 644)` inside stage, `196×52`; nodes `198:30681` / `198:30722` / `198:30763` | `(1084, 644)` (`right: 64`), `196×52`; nodes `199:27283` / `199:27324` / `199:27365` |
| Layout | row, `gap: 12`, `align-items: center`; order: Prev `52×52` → three dots → Next `52×52` | row, `gap: 12`, `align-items: center`, `justify-content: flex-end`; order: Next `52×52` → dots in reversed visual order (Dot 3, Dot 2, Dot 1) → Prev `52×52` |
| Dots (w×h, radius `4`) | active `28×8` fill `accent/default`; inactive `8×8` fill `border/strong` | same |
| State 1 dot x-positions | Prev `0`; Dot1 `64` (`28×8` active); Dot2 `104` (`8×8`); Dot3 `124` (`8×8`); Next `144` | Next `0`; Dot3 `64` (`8×8`); Dot2 `84` (`8×8`); Dot1 `104` (`28×8` active); Prev `144` |
| State 2 dot x-positions | Prev `0`; Dot1 `64` (`8×8`); Dot2 `84` (`28×8` active); Dot3 `124` (`8×8`); Next `144` | Next `0`; Dot3 `64` (`8×8`); Dot2 `84` (`28×8` active); Dot1 `124` (`8×8`); Prev `144` |
| State 3 dot x-positions | Prev `0`; Dot1 `64` (`8×8`); Dot2 `84` (`8×8`); Dot3 `104` (`28×8` active); Next `144` | Next `0`; Dot3 `64` (`28×8` active); Dot2 `104` (`8×8`); Dot1 `124` (`8×8`); Prev `144` |

- Arrow buttons are `52×52` with no visible fill/border; each renders an exported SVG arrow image full-size (see §5). **VERIFIED**.
- Dots have no interaction records. **VERIFIED** (absence).

### 1.2 Mobile (`390×520` stage + `Details` below)

**Stage (`Tunnel stage`, `390×520`, `bg/page`, `overflow-clip`)**

| Layer | EN Mobile | AR Mobile |
| --- | --- | --- |
| Scene image | `Image / scene-tunnel` `924×520`, `x=-267`, `y=0`, `object-cover`, `opacity: 0.55` (center crop of 924-wide scene into 390 viewport) | `image` `924×520`, logically `right: -267` (physically `x=-267`), `y=0`, same crop/opacity |
| Overlay | full `390×520` rect fill `#060a1259` (no gradient `Scrim`, no `HUD ticks`, no `Spotlight floor` on mobile) | same full `390×520` rect `#060a1259` |
| Active card | `220×320` at `(85, 60)`; border `1.5px accent/default`, radius `18`, `overflow-clip`, `drop-shadow(0 24px 40px #c7ff2e38)`; image/Fade inset `-1.5px`; full opacity | same geometry at physical `(85, 60)` (logical `right: 85`); same styling |
| Inactive cards | `120×170` at `y=200`; left slot `x=12`, right slot `x=258`; border `1px border/strong`, radius `18`, `opacity: 0.50`, `overflow-clip`; image/Fade inset `-1px` | same sizes; physical mirror (left slot `x=12`, right slot `x=258`); same styling |
| Card fade | gradient to top `#060a12e6` → 50% `#060a121a` → `#060a1200`, inset matching border offset | same |
| Selector | `(105, 450)`, `180×46`, row `gap: 12`, items centered; order Prev `46×46` → dots → Next `46×46` | `(105, 450)`, `180×46`; order Next `46×46` → dots (reversed) → Prev `46×46` |

**Mobile card slot arrangement** (active always centered at physical `(85, 60)`; left inactive slot physical `(12, 200)`, right inactive slot physical `(258, 200)`):

| State | EN active | EN left slot `x=12` | EN right slot `x=258` | AR active | AR left slot `x=12` | AR right slot `x=258` |
| --- | --- | --- | --- | --- | --- | --- |
| `Coach=1` | Strength | Cardio | Mobility | Strength | Mobility | Cardio |
| `Coach=2` | Cardio | Mobility | Strength | Cardio | Strength | Mobility |
| `Coach=3` | Mobility | Strength | Cardio | Mobility | Cardio | Strength |

**Mobile selector dots and positions (VERIFIED — note source defect)**

| Locale | Order left→right | Dot positions / sizes (all three states) | Active marker behavior |
| --- | --- | --- | --- |
| EN Mobile | Prev `x=0` (`46×46`) → three dots → Next `x=134` (`46×46`) | dots at `x=58` (`8×8`), `x=78` (`8×8`), `x=98` (`24×8` active) in **every** state | The wide active dot stays at the **third** position `x=98` in states 1, 2, and 3 — it does **not** move with state (source defect, see §8) |
| AR Mobile | Next `x=0` (`46×46`) → three dots → Prev `x=134` (`46×46`) | dots at `x=58` (`24×8` active), `x=94` (`8×8`), `x=114` (`8×8`) in **every** state | The wide active dot stays immediately after Next at `x=58` in states 1, 2, and 3 — no state movement (source defect, see §8) |

- Mobile dot radius is `4`; active `accent/default`; inactive `border/strong`. **VERIFIED**.
- Arrow buttons are `46×46`, no visible fill/border, exported SVG arrow images. **VERIFIED**.

**Mobile Details block (below the stage)**

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| Wrapper node | `Details` inside stage sibling at `y=520`; wrapper padding `top 8`, `bottom 56`, `inline 24`; heights: state 1 `495` (`199:31238`), state 2 `468` (`199:31278`), state 3 `468` (`199:31318`) | wrapper at `y=520`; padding `top 8`, `bottom 56`, `inline 24`; height `452` in all states (`199:35118`, `199:35158`, `199:35198`) |
| Card | `Details card` at `(24, 8)`, `342×431` state 1 / `342×404` states 2–3; column, `gap: 14`, `padding: 22`, radius `20`, fill `bg/surface`, border `1px border/default`; not glass/blur | `Details card` at `(24, 8)`, `342×388` all states; same surface/border/radius/padding/gap; right-aligned |
| Contents | Index → Role → three Fact rows (all states) → Chip | Index → Role → three Fact rows (all states) → Chip; right-aligned |
| EN positions (state 1 / states 2–3) | Index `(23,23)`; Role `(23,54)` `296×54` (2 lines) / `296×27`; Facts `y=122,196,296` (heights `60,86,60`) / `y=95,169,269` (`60,86,60`); Chip `(23,370)` / `(23,343)`, `207×38` | — |
| AR positions (all states) | — | Index `(262,23)` `57×17`; Role `(23,54)` `296×30`; Facts `y=98,174,250` each `296×62`; Chip `(144,326)` `175×39` |
| Total section height | state 1 `1015` (`520+495`); states 2–3 `988` (`520+468`) | `972` (`520+452`) all states |

- Mobile does **not** use the Desktop glass panel; it uses a separate `bg/surface` card with `border/default`. Facts are visible in all three mobile states. **VERIFIED**.

### 1.3 Desktop vs Mobile responsive summary

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Stage | `1344×760` with image + Dim + Scrim + HUD ticks + Spotlight + cards + Details + Selector | `390×520` with image + Dim + cards + Selector; Details stacked below |
| Scene treatment | centered `object-cover` full stage; horizontal scrim `800` wide at Details side | `924×520` center crop floated `x=-267`; flat Dim only |
| Active card | `340×500` at `(780,130)` EN / `(224,130)` AR | `220×320` at `(85,60)` |
| Inactive cards | `220×300` at `y=270` | `120×170` at `y=200` |
| Card radius / inactive opacity | radius `22` / opacity `0.55` | radius `18` / opacity `0.50` |
| Selector | `196×52` at `(64,644)` EN / `(1084,644)` AR; arrows `52×52`; active dot `28×8` | `180×46` at `(105,450)`; arrows `46×46`; active dot `24×8` |
| Details | glass panel over stage, `460` wide, padding `32`, radius `24`, blur `12` | `bg/surface` card below stage, `342` wide, padding `22`, radius `20` |
| Facts visibility | states 1–2 hidden; state 3 shown | all three states shown |

### 1.4 Name placement observations (metadata, VERIFIED)

Figma card-name text boxes use inconsistent insets/box metrics across states and locales. Treat these as source artifacts requiring normalization or owner confirmation (§8.5):

- EN Desktop: inactive names are positioned near the lower-left of each card with state-dependent box heights (`19px` vs `15.6px`; e.g., Cardio `x=20,y=261,149×19`; Mobility `x=12.94,y=264.4,118.41×15.6`); active names are `x=30.91,y=448.33,225.64×31.67` (state 1 Strength) / `x=30.91,y=448.33,193.18×31.67` (state 2 Cardio) vs `x=20,y=454,185×26` (state 3 Mobility).
- AR Desktop: inactive names are right-aligned (`text-right`) but their boxes are not consistently anchored to a fixed right inset (e.g., state 1 Cardio `x=65,w=88` in `220`; Mobility `x=88.65,w=70.53`; state 3 Strength `x=43,w=81`, Cardio `x=65,w=88`); active names sit at `x=83.45,w=108.18` (state 1), `x=115.91,w=120.55` (state 2), `x=149,w=97` (state 3) inside the `340` card.
- EN Mobile: active name `x=25.67,y=270.24,168.67×35.76` (state 1) / `x=25.67,y=270.24,141.17×35.76` (state 2) / `x=14,y=280,118×26` (state 3) inside the `220×320` card; inactive cards use `x=14` for Strength/Cardio (`82×19` / `93×19`) and `x=7.64` for Mobility (`63.27×13.81`).
- AR Mobile: active names `x=25.67,w=100.83` (state 1), `x=53.17,w=111.83` (state 2), `x=99,w=77` (state 3) inside the `220` card; inactive names use `x=5` (Strength), `x=21` (Cardio), `x=49.09` (Mobility) inside `120` cards. These boxes are not a consistent mirror of EN and should be normalized to a consistent card-edge inset (see §8.5).

## 2. Content and copy — VERIFIED

### 2.1 Coach states

| State | Index | Coach slot label (layer name) | Active coach name EN / AR | Role copy EN / AR |
| --- | --- | --- | --- | --- |
| 1 | `01 / 03` | `Coach / Strength Coach` | `Faisal Al-Harbi` / `فيصل الحربي` | `BALL CONTROL COACH` / `مدرب التحكم بالكرة` |
| 2 | `02 / 03` | `Coach / Cardio Coach` | `Saad Al-Qahtani` / `سعد القحطاني` | `TACTICAL COACH` / `مدرب التكتيك` |
| 3 | `03 / 03` | `Coach / Mobility Coach` | `Khalid Al-Otaibi` / `خالد العتيبي` | `FITNESS COACH` / `مدرب اللياقة البدنية` |

- All three coach names also appear on the two inactive cards in every state. **VERIFIED**.
- **Source mismatch:** card layer names (`Strength` / `Cardio` / `Mobility`) do not match the role headline in the details panel (`BALL CONTROL` / `TACTICAL` / `FITNESS`). The mapping is consistent across locales and states but semantically mismatched; see §8.1–§8.2. **VERIFIED** mismatch / **OWNER DECISION** on correction.

### 2.2 Fact rows (Experience / Qualifications / Specialization)

| Label EN | Label AR | Value EN | Value AR |
| --- | --- | --- | --- |
| `EXPERIENCE` | `الخبرة` | `7+ years coaching football` | `أكثر من 7 سنوات في تدريب كرة القدم` |
| `QUALIFICATIONS` | `المؤهلات` | `AFC "B" Licence · Football Fitness Certified` | `رخصة AFC (B) · شهادة لياقة كرة القدم` |
| `SPECIALIZATION` | `التخصص` | `Match fitness & injury prevention` | `لياقة المباريات والوقاية من الإصابات` |

- The same three fact values are repeated for **all three coaches/states** wherever facts are visible (Desktop state 3; all Mobile states). **VERIFIED**.
- **Desktop states 1 and 2 hide all three fact rows** (`hidden="true"` in metadata; absent from generated design context); Desktop state 3 shows them. **Mobile shows all three rows in every state.** **VERIFIED**.
- The middle dot (`·`) separates qualification/specialization phrases in EN and AR values; the Latin `AFC (B)` appears inside the Arabic qualifications value. **VERIFIED**.

### 2.3 Chip copy

| Locale | Chip text |
| --- | --- |
| EN | `Control · Tactics · Fitness` |
| AR | `التحكم · التكتيك · اللياقة` |

- The same chip text appears in **all three states and all locales** (placeholder-like repetition); the chip does not vary per coach. **VERIFIED**; confirm intent in §8.3.
- Chip dot is an SVG asset (`6×6`); EN order is dot → text; AR order is text → dot (dot at physical right). **VERIFIED**.

## 3. Typography and styling — VERIFIED

### 3.1 Details panel — Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Index | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` (`C2/EN/Label`) | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent`, right-aligned (Latin/numeric index) |
| Role | Unbounded Medium `36 / 1.16`, tracking `-1%`, `text/primary` (`C2/EN/H2`); 2 lines in state 1 (`BALL CONTROL COACH`), 1 line states 2–3 | Readex Pro SemiBold `30 / 1.46`, `text/primary`, right-aligned (`C2/AR/H2`) |
| Fact label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` (`C2/EN/Label`) | Readex Pro Medium `12 / 1.5`, `text/muted`, right-aligned (`C2/AR/Label`) |
| Fact value | Space Grotesk Regular `19 / 1.6`, `text/primary` (`C2/EN/Body-L`) | Readex Pro Regular `17 / 1.8`, `text/primary`, right-aligned (`C2/AR/Body-L`) |
| Chip text | Space Grotesk Regular `14 / 1.55`, `text/primary` (`C2/EN/Body-S`) | Readex Pro Regular `13 / 1.75`, `text/primary`, right-aligned (`C2/AR/Body-S`) |

### 3.2 Details panel — Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Index | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent`, right-aligned |
| Role | Unbounded Medium `22 / 1.24`, tracking `-0.5%`, `text/primary` (`C2/EN/Mobile/H2`); wraps to 2 lines in state 1 (`BALL CONTROL COACH`), 1 line states 2–3 | Readex Pro SemiBold `20 / 1.5`, `text/primary`, right-aligned (`C2/AR/Mobile/H2`) |
| Fact label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/muted` | Readex Pro Medium `12 / 1.5`, `text/muted`, right-aligned |
| Fact value | Space Grotesk Regular `16 / 1.6`, `text/primary` (`C2/EN/Body`) | Readex Pro Regular `15 / 1.8`, `text/primary`, right-aligned (`C2/AR/Body`) |
| Chip text | Space Grotesk Regular `14 / 1.55`, `text/primary` | Readex Pro Regular `13 / 1.75`, `text/primary`, right-aligned |

### 3.3 Coach card names

| Card state | EN Desktop | EN Mobile | AR Desktop | AR Mobile |
| --- | --- | --- | --- | --- |
| Active | Unbounded Medium `20 / 1.3`, tracking `-0.5%`, `text/primary` | Space Grotesk Regular `16 / 1.6`, `text/primary` | **Unbounded Medium `20 / 1.3`, tracking `-0.5%`, `text/primary`, right-aligned** — assigned to Arabic (font defect) | **Space Grotesk Regular `16 / 1.6`, `text/primary`, right-aligned** — assigned to Arabic (font defect) |
| Inactive | Unbounded Medium `15 / 1.3`, tracking `-0.5%`, `text/primary` | Space Grotesk Regular `12 / 1.6`, `text/primary` | **Unbounded Medium `15 / 1.3`, tracking `-0.5%`, `text/primary`, right-aligned** — assigned to Arabic (font defect) | **Space Grotesk Regular `12 / 1.6`, `text/primary`, right-aligned** — assigned to Arabic (font defect) |

- AR Mobile names also carry `dir="auto"`. Both Unbounded and Space Grotesk lack Arabic coverage; the AR design-system family is Readex Pro. This is a source typography defect (§8.4). **DERIVED** from design context + Design System.

### 3.4 Container, surface, border, effect tokens

| Element | Captured styling | Token / source status |
| --- | --- | --- |
| Desktop Details | fill `#0c13229e` (`glass/fill`), border `1px #ffffff1a` (`glass/stroke`), radius `24`, `backdrop-filter: blur(12px)`, padding `32`, gap `20` | Tokens `glass/fill`, `glass/stroke` — **VERIFIED** |
| Mobile Details card | fill `#0c1322` (`bg/surface`), border `1px #1c2740` (`border/default`), radius `20`, padding `22`, gap `14` | Tokens `bg/surface`, `border/default` — **VERIFIED** |
| Fact separators | `1px border/default` top border | `border/default` — **VERIFIED** |
| Chip | border `1px border/strong`, radius `8`, padding `12px 7px`, gap `8` | `border/strong` — **VERIFIED** |
| Index / labels | `text/accent` / `text/muted` | **VERIFIED** |
| Role / values / chip text | `text/primary` | **VERIFIED** |
| Inactive card border | `1px border/strong`, radius `22` desktop / `18` mobile, opacity `0.55` desktop / `0.50` mobile | `border/strong` — **VERIFIED** |
| Active card border / glow | `1.5px accent/default`, radius `22` desktop / `18` mobile; `drop-shadow(0 24px 40px #c7ff2e38)` | `accent/default`; glow literal `#c7ff2e38` vs token `accent/glow` `#C8FF2E38` Night / `#C8FF2E73` Day — see §6 and §8.9 |
| Selector dots | active `accent/default` (`28×8` / `24×8`), inactive `border/strong` (`8×8`), radius `4` | Tokens — **VERIFIED** |
| Scene dim | full rect `#060a1259` (35% alpha) | Literal alpha overlay — **VERIFIED** |
| Desktop scrim | `to-r` EN / `to-l` AR: `#060a12f2` → 50% `#060a1291` → `#060a1200` | Literal overlay gradient — **VERIFIED** |
| Scene image | `opacity: 0.55`, `object-cover` | **VERIFIED** |
| Card fade | `to-t` inset border offset: `#060a12e6` → 50% `#060a121a` → `#060a1200` | Literal overlay gradient — **VERIFIED** |

- All text/background/border tokens referenced as Figma variables use the existing design-system names; the tunnel introduces no new named tokens, but it does use fixed photo overlays (dim/scrim/card fade/active glow) captured as literal colors. **VERIFIED**.

## 4. Prototype interactions — VERIFIED

Every state (`Coach=1`, `Coach=2`, `Coach=3`) for EN/AR Desktop and Mobile has exactly **4 interactions**: two inactive coach cards and `Prev`/`Next`. All are `ON_CLICK` → `CHANGE_TO` the destination state instance with **Smart Animate**, duration **0.75s**, easing **`cubic-bezier(0.22, 1, 0.36, 1)`**. Active coach card, selector dots, scene, details panel, and arrows on the clone states have no additional interactions. **VERIFIED**.

### 4.1 State transition matrix

| Current | EN Desktop & EN Mobile | AR Desktop & AR Mobile |
| --- | --- | --- |
| State 1 (`Strength` active) | inactive `Cardio` → State 2 (`198:30689` / `199:31254`); inactive `Mobility` → State 3 (`198:30730` / `199:31294`); `Prev` → State 3; `Next` → State 2 | inactive `Cardio` → State 2 (`199:27291` / `199:35134`); inactive `Mobility` → State 3 (`199:27332` / `199:35174`); `Next` → State 3; `Prev` → State 2 |
| State 2 (`Cardio` active) | inactive `Strength` → State 1; inactive `Mobility` → State 3; `Prev` → State 1; `Next` → State 3 | inactive `Strength` → State 1; inactive `Mobility` → State 3; `Next` → State 1; `Prev` → State 3 |
| State 3 (`Mobility` active) | inactive `Strength` → State 1; inactive `Cardio` → State 2; `Prev` → State 2; `Next` → State 1 | inactive `Strength` → State 1; inactive `Cardio` → State 2; `Next` → State 2; `Prev` → State 1 |

- **EN cycle:** `Next` advances `1 → 2 → 3 → 1`; `Prev` reverses `1 → 3 → 2 → 1`. **VERIFIED**.
- **AR cycle:** `Next` moves backwards in the same state numbering (`1 → 3 → 2 → 1`); `Prev` moves forwards (`1 → 2 → 3 → 1`), the inverse of EN. This is a verified prototype behavior and a source inconsistency to resolve (§8.6). **VERIFIED**.
- Current prototype instances on all four Trainers screens display **State 3** (`03 / 03`, Mobility active) as the entry state. **VERIFIED**.
- **Absent interactions:** no interactions on selector dots, active card, or dots/active status; no `ON_HOVER`, pressed, focus/keyboard states, drag/swipe gestures, or section-entry/reveal triggers. **VERIFIED** (absence) → see §8.7.

## 5. Assets — VERIFIED

All tunnel assets are Concept 2 exports; temporary hashes are source references only, not runtime URLs. No Trainers assets are yet exported into `public/assets` or listed in `docs/design-system-assets.md`; durable local exports and provenance entries are required at implementation. **VERIFIED** (absence).

### 5.1 Raster images

| Asset | Temporary export hash | Source node examples | Usage |
| --- | --- | --- | --- |
| `Image / scene-tunnel` | `e05ac6bc4552f0ea.png` | `198:30649` (EN D state 1), `199:27251` (AR D state 1), `199:31216` (EN M state 1), `199:35096` (AR M state 1), `174:896` (EN D static Night) | full stage `object-cover`, opacity `0.55`; Desktop `1344×760`; Mobile `924×520` at physical `x=-267` |
| `Image / coach-strength` | `17266423a5e7ad64.png` | image nodes `198:30655` (EN D state 1 active), `198:30737` (EN D state 3 inactive), `199:27257` (AR D state 1 active), `199:35099` (AR M state 1 active) | Strength Coach card (Faisal Al-Harbi) |
| `Image / coach-cardio` | `dc1a91d8ea241fb8.png` | image nodes `198:30659` (EN D state 1 inactive), `198:30700` (EN D state 2 active), `199:27261` (AR D state 1 inactive), `199:35103` (AR M state 1 inactive) | Cardio Coach card (Saad Al-Qahtani) |
| `Image / coach-mobility` | `f7cc77d581ee5756.png` | image nodes `198:30663` (EN D state 1 inactive), `198:30745` (EN D state 3 active), `199:27265` (AR D state 1 inactive), `199:35187` (AR M state 3 active) | Mobility Coach card (Khalid Al-Otaibi) |

### 5.2 SVG assets

| Asset | Temporary export hash | Source node examples | Usage / size |
| --- | --- | --- | --- |
| `HUD ticks` | `0637c248576dfd90.svg` | `198:30652` / `199:27254` | Desktop only; inset `28px`, `1288×704` |
| `Spotlight floor` | `c9082ee8a8a0cfb7.svg` | `198:30653` / `199:27255` | Desktop only; `520×80`; EN `x=690`, AR `x=134` |
| Chip dot | `e1cd94147bb7da8e.svg` | `198:30761` (EN D state 3), `199:27364` (AR D state 3), `199:31332` (EN M state 3), `199:35213` (AR M state 3) | `6×6` inside every Chip; same asset in all states/locales |
| Arrow controls | state/frame-specific hashes — see §5.3 | desktop `52×52` buttons, mobile `46×46` buttons | Prev/Next arrow glyphs; vector child `15×14` desktop, `13×12` mobile |

- Arrow vector metadata: EN Desktop `x=18.5,y=19` inside `52×52` button; AR Desktop `x=33.5,y=33` inside `52×52` button (anomalous offset); EN Mobile `x=16.5,y=17` inside `46×46`; AR Mobile `x=29.5,y=29` inside `46×46` (anomalous offset). The rendered button uses the full-size SVG image; confirm centered/correct arrow artwork before export (§8.6). **VERIFIED** metadata.

### 5.3 Prev / Next arrow export hashes

**Prototype state components (VERIFIED):**

| Locale / viewport | State 1 Prev / Next | State 2 Prev / Next | State 3 Prev / Next |
| --- | --- | --- | --- |
| EN Desktop | `229616ba2a4adb71.svg` / `f4c7491ffbdca79e.svg` | `1dc1dd2c2f5864c1.svg` / `54998cb70b59d0f5.svg` | `5dcd1ad5d5bc8128.svg` / `2edc8f158df3f57a.svg` |
| AR Desktop | `28815f7473490ec6.svg` / `4a1c7eac5a5695c2.svg` | `55409c0d1aed4980.svg` / `82ca2ff6d06aae5a.svg` | `2e7aa6f2b8e97fa8.svg` / `9bfa7c8ec8f94722.svg` |
| EN Mobile | `5dfce8718e999372.svg` / `73801a458a7aacd4.svg` | `ff610e5778305d62.svg` / `96ab2b657b4a4f13.svg` | `be33771016df0806.svg` / `988aac351b30d1ee.svg` |
| AR Mobile | `b617e4c79f8571f1.svg` / `eaf2147578b1260c.svg` | `6a4cced953f1c94b.svg` / `e49423213ee34559.svg` | `918e73baa5e40838.svg` / `727dde92113e9ad6.svg` |

**Final UI static frames (Night and Day each use the same pair; VERIFIED):**

| Locale / viewport | Prev | Next |
| --- | --- | --- |
| EN Desktop | `518ef140f6f2eb69.svg` | `b498802e1e55d8f4.svg` |
| AR Desktop | `c40e26c348c6748c.svg` | `3f25657d663b0be8.svg` |
| EN Mobile | `552e210ee987f214.svg` | `d6877790f502420b.svg` |
| AR Mobile | `610f5840afa4dd5b.svg` | `c9daf68729547443.svg` |

- Hashes differ across states/frames; only the per-frame arrow glyph art is exposed. Treat them as frame-specific export identifiers for the same Prev/Next controls unless artwork comparison shows otherwise. **VERIFIED** hashes / **UNVERIFIED** artwork equivalence.
- No raster export is used for the chip dot, HUD ticks, or spotlight; the scene/coach images are the only raster assets. **VERIFIED**.

## 6. Theme behaviour — VERIFIED for captured token values / UNVERIFIED for live parity

- Final UI Night and Day frames for EN/AR Desktop and Mobile contain the same tunnel structure, geometry, content, card state (state 3), and styling. Theme differences are token-only. **VERIFIED**.
- **Night tokens captured:** `bg/page #060a12`, `bg/surface #0c1322`, `text/primary #eef3ff`, `text/muted #8b97ae`, `text/accent #c8ff2e`, `border/default #1c2740`, `border/strong #2c3a58`, `accent/default #c8ff2e`, `glass/fill #0c13229e`, `glass/stroke #ffffff1a`. **VERIFIED**.
- **Day tokens captured:** `bg/page #eef2f6`, `bg/surface #ffffff`, `text/primary #0a1220`, `text/muted #556175`, `text/accent #3e7a00`, `border/default #d3dbe5`, `border/strong #b3bfce`, `glass/fill #ffffffb8`, `glass/stroke #0a12201a`; `accent/default #c8ff2e` unchanged. **VERIFIED** (Design System + Day frames) / **DERIVED** (mapping).
- **Fixed photo-treatment literals:** Night and Day tunnel frames use the same literal values for `Dim` (`#060a1259`), `Scrim` (`#060a12f2 → #060a1291 → #060a1200`), card `Fade` (`#060a12e6 → #060a121a → #060a1200`), and active-card glow (`#c7ff2e38`). The Day frames do not lighten these overlays; the scene/coach photos keep the same cinematic dark gradients. Figma's generated Day code also retains Night hex fallbacks for tokenized values; implementation must consume centralized variables and not copy generated fallbacks. **VERIFIED** captures / **OWNER DECISION** whether the dark photo overlays remain intended in Day mode (§8.9).
- Active-card glow literal `#c7ff2e38` differs by one hex digit from `accent/glow` Night `#C8FF2E38`; Day token `accent/glow` is `#C8FF2E73`. Confirm whether to bind glowing card shadow to `accent/glow` or keep the source literal. **UNVERIFIED / OWNER DECISION**.
- Day frames are static captures; live theme switching and state transitions in Day mode are **UNVERIFIED**. There is no theme-specific tunnel variant. **VERIFIED**.

## 7. Responsive and RTL behaviour — VERIFIED

### 7.1 Desktop → Mobile differences

See §1.3 summary table. Additional state-driven differences:

- Desktop states 1–2 collapse the details panel by hiding fact rows, while Mobile always renders facts and adjusts card heights only for role wrapping (EN state 1 role 2 lines → wrapper `495`; states 2–3 → `468`; AR role 1 line → `452` all states). **VERIFIED**.
- Mobile has no `Scrim`, `HUD ticks`, or `Spotlight floor`; only the flat dim rect remains. **VERIFIED**.
- Mobile selector active marker is fixed (does not track state), unlike desktop. **VERIFIED** (source defect).

### 7.2 RTL (AR) behaviour

- **Desktop stage:** scene image is not mirrored (full-bleed `object-cover`); `Dim` full; `Scrim` gradient/direction flips so the dark side is on the physical right behind the details panel (`x=544…1344`, gradient to left); `Spotlight floor` mirrors to physical `x=134`; `HUD ticks` frame remains symmetric inset `28`. **VERIFIED**.
- **Cards:** active card mirrored to physical `(224,130)`; inactive slots mirrored (left `24`, right `484`), and slot occupants swap so state progression mirrors EN physically (see §1.1 table). **VERIFIED**.
- **Details panel:** anchored right at `x=820…1280` (`right: 64`); all content right-aligned: Index at `x=370` inside `460` panel, Role full-width right-aligned, fact labels at right (`x=361`, `346`, `342` inside `394`), values right-aligned, Chip right-anchored (`x=252` inside `460`) with text right-aligned and `6×6` dot physically to the right of the text. **VERIFIED**.
- **Selector:** anchored right at `x=1084…1280`; physical order Next (left) → dots in reverse visual order (3, 2, 1) → Prev (right); active marker progresses right→left (`x=104 → 84 → 64`) as states 1→2→3. This is the physical RTL mirror of EN's left→right progress. **VERIFIED**.
- **Mobile:** scene image crop is physically identical (`x=-267`); overlay same; cards and slots are physically mirrored (see §1.2 table); Details card right-aligned with Index at `x=262`, Role/facts right-aligned, Chip at `x=144` with dot to the right of the text; selector centered at `x=105` with Next at physical left, dots reversed, Prev at physical right. **VERIFIED**.
- **AR selector defect:** destination mapping of Next/Prev is inverted relative to EN (Next moves backwards, Prev forwards) and the mobile marker never updates. See §8.6 and §8.7. **VERIFIED** behavior.
- **AR fonts:** Details and facts correctly use Readex Pro; the coach name labels are assigned Unbounded (Desktop) / Space Grotesk (Mobile) instead of Readex Pro (defect, §8.4). **VERIFIED**.
- **AR name placement:** right-aligned text but non-mirrored/inconsistent text-box insets; see §1.4 and §8.5. **VERIFIED**.

## 8. Open items and owner decisions

1. **Coach layer labels vs role copy mismatch.** States map `Strength Coach → BALL CONTROL COACH`, `Cardio Coach → TACTICAL COACH`, `Mobility Coach → FITNESS COACH` (AR: `مدرب التحكم بالكرة`, `مدرب التكتيك`, `مدرب اللياقة البدنية`). This may be intended (coach names/roles from content) or a copy defect; do not silently rewrite. **OWNER DECISION:** confirm intended role headline for each coach/state, including whether `Mobility` should map to `Fitness` or another label. **UNVERIFIED** correct mapping.
2. **Facts presence and unique content.** Desktop states 1–2 hide all fact rows; desktop state 3 and all mobile states show all three rows; every state repeats identical fact values. Decide:
   - Should all desktop states show the three facts like mobile/state 3 (recommended for consistent coach profiles), or keep states 1–2 collapsed?
   - Provide unique per-coach experience/qualifications/specialization values if each profile should differ; otherwise confirm the shared placeholder values above.
   Changing desktop states 1–2 to show facts changes their panel heights from `245/203` (EN) and `206/206` (AR) toward the state-3 layout (`467`/`476`). **OWNER DECISION / UNVERIFIED**.
3. **Chip copy repeated.** Every state uses `Control · Tactics · Fitness` / `التحكم · التكتيك · اللياقة`. Confirm whether this is a static shared capability chip or should vary per coach/state (and provide per-state copy if so). **OWNER DECISION**.
4. **AR coach-name font defects.** AR Desktop names use `Unbounded Medium` (`20/1.3` active, `15/1.3` inactive); AR Mobile names use `Space Grotesk Regular` (`16/1.6` active, `12/1.6` inactive). Neither family covers Arabic. **OWNER DECISION:** confirm replacing with Readex Pro (e.g., Readex Pro Medium/Regular at matching sizes/line-heights) and confirm intended AR name styles. **UNVERIFIED** until confirmed.
5. **Arabic card-name alignment/insets.** AR Desktop/Mobile names are right-aligned but their boxes are not consistently anchored to card edges (e.g., AR Desktop active names at `x=83.45`, `x=115.91`, `x=149` in a `340` card; AR Mobile active names at `x=25.67`, `x=53.17`, `x=99` in a `220` card). EN names also vary between states/box metrics (`x=25.67` in mobile states 1–2 vs `x=14` in state 3; fractional heights like `35.76`). **OWNER DECISION:** confirm normalizing name placement to a consistent inset from the card's inline-start edge (right edge for AR) preserving the bottom-of-card position. Under project RTL rules, Arabic card names must align to the physical right edge of their content area; do not copy the floating left-of-card boxes verbatim.
6. **AR Prev/Next cycle + arrow icons.** AR `Next` transitions `1→3→2→1` and `Prev` transitions `1→2→3→1` (reversed vs EN `Next 1→2→3→1`, `Prev 1→3→2→1`), while AR dots progress right→left with state. AR selector physical order is Next-left / Prev-right. Also AR arrow vector children report `(33.5,33)` in a `52×52` button (mobile `(29.5,29)` in `46×46`), offset from EN's `(18.5,19)` / `(16.5,17)`. **OWNER DECISION:** confirm desired AR behavior — recommended: `Next` advances the chronological state sequence (`1→2→3→1`) matching EN/state labels and dots, with arrow glyph direction and physical left/right button position confirmed; verify exported AR arrow art is centered/correct. Do not silently normalize the verified AR cycle until approved.
7. **Mobile selector active marker fixed.** In all mobile states the active-width dot remains at the third position (EN `x=98`, always 3rd) / first position (AR `x=58`, always adjacent to Next); only desktop moves the active marker per state. **OWNER DECISION:** confirm fixing mobile markers to reflect `Coach=1/2/3` like desktop (recommended) and whether dots should become clickable.
8. **Missing interaction states/behaviors.** No clicks on selector dots or active card; no `ON_HOVER`, focus-visible, pressed, keyboard, drag/swipe, or section-entry/reveal interactions are recorded. **OWNER DECISION:** confirm which extras (dot click-to-jump, keyboard arrow support, swipe on mobile, hover/focus treatments, scroll-entry reveal) are desired; use shared accessible focus styling at implementation.
9. **Day-theme photo treatment and glow literal.** Day frames keep the same dark overlays/fades over photography and the literal `#c7ff2e38` glow; `accent/glow` differs (`#C8FF2E38` Night / `#C8FF2E73` Day) and `glass/fill`/`glass/stroke` switch to light glass tokens. **OWNER DECISION:** confirm Day mode should retain the dark cinematic photo overlays/fades as captured (recommended unless visual review says otherwise), confirm glass-panel contrast in Day, and confirm whether active glow binds to `accent/glow` or the literal. **UNVERIFIED** live Day interaction parity.
10. **Initial state.** Prototype instances show current state 3 (`03 / 03`, Mobility active). Confirm whether the page should initialize on state 3 as shown or start at state 1 (`01 / 03`, Strength active). **OWNER DECISION**.
11. **Assets not exported locally.** Scene/coach PNGs, HUD/spotlight/chip-dot SVGs, and per-state arrow SVGs need durable local exports + provenance entries in `docs/design-system-assets.md` at implementation. Temporary hashes above are source references only. **UNVERIFIED** until exported.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Trainers Tunnel section. Any tablet layout is an engineering adaptation that must preserve the verified Desktop and Mobile endpoints, state content, RTL mirroring, and interactions.

- **Recommended range:** `768–1199px`; desktop content width is `1344` (`64px` inline padding) and mobile is `390` (`24px` inline padding, stage `390×520`). Breakpoints are **UNVERIFIED**.
- **Layout strategy (suggestion):** at landscape tablet widths (`1024–1199px`), keep the desktop-style single stage with glass details panel and selector but reduce card sizes/offsets fluidly so the active `340×500` card, flanking `220×300` cards, and `460` panel fit without crowding; at portrait tablet widths (`768–1023px`), a mobile-derived stacked layout (wide stage around `520–640` high with proportionally scaled cards and selector, followed by the `bg/surface` details card below) is likely clearer than shrinking the desktop composition. These are engineering judgements, not Figma-verified.
- **Typography/spacing:** preserve the design-system type scales (Unbounded/Space Grotesk/JetBrains Mono EN; Readex Pro AR) and token colors; fluidly scale between the verified desktop and mobile sizes rather than inventing new type styles. Keep touch targets at least `44×44` for arrows and inactive coach cards; keep card names readable at mobile/desktop intermediate sizes.
- **Facts/state behavior:** do not implement tablet until the owner resolves desktop fact visibility, per-coach copy, and chip-copy decisions in §8.1–§8.3, so tablet does not bake in an unapproved content pattern. The mobile selector marker defect (§8.7) and AR cycle/arrow issue (§8.6) must also be resolved before tablet implementation.
- **RTL:** mirror the tablet layout the same way as desktop/mobile: scene gradient dark side on the right; active/flanking cards mirrored; details panel/card right-aligned with Readex Pro typography and dot physically right of chip text; selector on the right side with Next/Prev physical placement and destination behavior per owner decision. Arabic coach names must use Readex Pro and align to the physical right edge of their card content area.
- **Motion:** preserve the verified `ON_CLICK` state changes with Smart Animate-equivalent `0.75s cubic-bezier(0.22, 1, 0.36, 1)` transitions; do not add unapproved drag/swipe or reveal animations until the owner decides §8.8.
- These choices are engineering judgement only and must not be described as Figma-verified.
