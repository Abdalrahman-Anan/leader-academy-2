# Concept 2 Home — Journey 03 (Weekly Class Schedule) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, geometry, states, motion, and prototype interactions for Home Journey 03 in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Content-child coordinates are relative to the Content region.

### Source frames and placements

| Locale / viewport | Prototype Home | Journey 03 initial/Home instance | Shown state | Final UI reference |
| --- | --- | --- | --- | --- |
| EN Desktop | `184:3394` | `193:20716`, `(96, 2540)`, `1344×888` | `193:20651` (`State=Shown`, `1344×888`) | Home `162:2`; Journey 03 `164:151`, `(96, 2564)`, `1344×914` |
| AR Desktop | `184:6192` | `196:23819`, `(0, 2540)`, `1344×926` | `196:23754` (`State=Shown`, `1344×926`) | No AR final UI frame inspected; prototype is the reference |
| EN Mobile | `184:11344` | `196:26762`, `(0, 2866)`, `390×1102` | `196:26695` (`State=Shown`, `390×1102`) | Home `178:2`; Journey 03 `178:154`, `(0, 2866)`, `390×1102` |
| AR Mobile | `184:13545` | `196:29744`, `(0, 2658)`, `390×1058` | `196:29677` (`State=Shown`, `390×1058`) | No AR final UI frame inspected; prototype is the reference |

**Geometry conflict — VERIFIED:** EN Desktop final UI `164:151` is `1344×914`. The prototype Home instance `193:20716` and shown symbol `193:20651` are `1344×888`, while their Content region is `784×914`. Use the final UI / content-fit height or the prototype clipped height only after an explicit owner decision (see open items).

## 1. Shared section structure — VERIFIED

Desktop is a two-column horizontal split. Mobile places the Scene on top and Content below.

| Locale / viewport | Overall | Scene | Content | Alignment |
| --- | --- | --- | --- | --- |
| EN Desktop | `1344×914` (final UI); prototype `1344×888` | Left, `x=0`, `560` wide | Right, `x=560`, `784×914`, padding x `80`, y `110`, column gap `24` | Start/left aligned; vertically centered |
| AR Desktop | `1344×926` | Right, `x=784`, `560×926` | Left, `x=0`, `784×926`, padding x `80`, y `110`, column gap `24` | End/right aligned; vertically centered |
| EN Mobile | `390×1102` | Top, `(0,0)`, `390×320` | `(0,320)`, `390×782`, padding x `24`, top `8`, bottom `48`, column gap `18` | Start/left aligned |
| AR Mobile | `390×1058` | Top, `(0,0)`, `390×320` | `(0,320)`, `390×738`, padding x `24`, top `8`, bottom `48`, column gap `18` | End/right aligned |

### Scene system — VERIFIED

- **Story object / Fade:** fills the Scene. Initial story object is at `y=-150`; Shown state is at `y=0`. Desktop uses a horizontal fade (`from #060a1200 via #060a1200 70% to #060a12d9` EN; mirrored `to left` AR). Mobile uses a vertical fade in both locales. Exact generated gradient fallbacks should be mapped to centralized tokens.
- **HUD ticks:** Desktop only, vector inset `24` px: EN `512×866` on final UI `164:151` (prototype `512×840` on its `888` scene); AR `512×878` on `926` scene. Mobile has no separate HUD ticks vector.
- **Chapter index:** chapter `03`. Desktop at `(36,36)` EN / right side `(right=36, y=36)` AR, `119×44`; Mobile at `(24,24)` EN / right side `(right=24, y=24)` AR, `99×32`. Uses chapter number `03` and `/ 04`. AR Mobile displays logical order `/ 04` then `03`.
  - EN Desktop: `03` `20px` Unbounded Medium accent; `/ 04` `12px` JetBrains Mono Medium muted.
  - EN Mobile: `03` `20px` Unbounded Medium accent; `/ 04` `12px` JetBrains Mono Medium muted.
  - AR Desktop/Mobile: Readex Pro for Arabic/locale text; the captured chapter sizes match `03`/`/ 04` boxes listed above.
- **Progress track:** Desktop `2` px wide on the content-facing scene edge (EN `x=556`, AR `x=2`). Mobile `3` px high at `y=317` (EN from `x=0`; AR from `x=97.5`).

| State | EN Desktop (`2×…`) | AR Desktop (`2×…`) | EN Mobile (`…×3`) | AR Mobile (`…×3`) |
| --- | --- | --- | --- | --- |
| Initial / Home instance | `410` px at `(556,0)` | `410` px at `(2,0)` | `195` px at `(0,317)` | `195` px at `(97.5,317)` |
| Shown | `615` px at `(556,0)` | `615` px at `(2,0)` | `292.5` px at `(0,317)` | `292.5` px at `(97.5,317)` |

The progress length is shorter than the track in the Shown state (`615/914` or `615/888` desktop; `292.5/390` mobile scene). Whether it is a static section indicator, story-phase indicator, or scroll progress is **UNVERIFIED** (see open items).

## 2. Content, copy, and typography

### 2.1 Shared copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Section label | `TRAIN FOR THE GAME` | `تدرّب من أجل اللعبة` |
| Title | `WEEKLY CLASS SCHEDULE` | `جدول الحصص الأسبوعي` |
| Subhead text | `A WEEK OF FOOTBALL DEVELOPMENT` | `أسبوع لتطوير كرة القدم` |
| Subhead chip | `Live schedule` | `مباشر` |
| Day tabs | `SAT`, `SUN`, `MON`, `TUE`, `WED`, `THU`, `FRI` | `سبت`, `أحد`, `اثنين`, `ثلاثاء`, `أربعاء`, `خميس`, `جمعة` |
| Body | `Train throughout the week with football coaching focused on ball skills, tactical awareness, match fitness, and performance.` | `تدرّب طوال الأسبوع مع تدريب كرة قدم يركّز على مهارات الكرة والوعي التكتيكي ولياقة المباريات والأداء.` |
| Stat 1 value / caption | `30+` / `classes every week` | `+30` / `حصة كل أسبوع` |
| Stat 2 value / caption | `12+` / `hours of training` | `+12` / `ساعات تدريب` |
| Stat 3 value / caption | `5` / `Training days a week` | `5` / `أيام تدريب أسبوعيًا` |
| CTA | `View full timetable` | `عرض الجدول الكامل` |

- The section label includes an `8×8` accent dot (radius `2`). EN places the dot before the text; AR places the dot after/on the right.
- The subhead chip uses border `border/strong`, radius `8`, padding x `12`, y `7`, and a `6×6` accent dot.

### 2.2 Shared SAT session content — VERIFIED

Default active day is `SAT`. Four fixed time slots render in this order:

| Time | Class (EN) | Status (EN) | Class (AR) | Status (AR) |
| --- | --- | --- | --- | --- |
| `06:00` | Ball Control & First Touch | `✓ Completed` (muted) | التحكم بالكرة واللمسة الأولى | `✓ مكتملة` |
| `17:30` | Football Conditioning | `● In training` (accent) | لياقة كرة القدم | `● قيد التدريب` |
| `19:00` | Football Movement & Agility | `○ Upcoming` (primary) | حركة ورشاقة كروية | `○ القادمة` |
| `20:00` | Football Skills | `○ Upcoming` (primary) | مهارات كرة القدم | `○ القادمة` |

- On SAT, row 2 (`In training`) has `bg/accent/glow` row background. Rows are separated with `border/default` bottom borders inside a `bg/surface`, `border/default`, radius `18` (Desktop) / `16` (Mobile) Sessions container with `overflow-clip`.
- The complete all-day schedule is in section 3.

### 2.3 EN Desktop content geometry and typography — VERIFIED

Reference: final UI `164:151` / shown `193:20651`. Content child coordinates relative to Content `(560,0)`.

| Block | Position / size | Typography and styling |
| --- | --- | --- |
| Section label | `(80,110)`, `164×17` | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, accent, uppercase |
| Title | `(80,151)`, `624×42` | `36px` Unbounded Medium, lh `1.16`, tracking `-1%`, primary |
| Subhead | `(80,217)`, `404×33`, gap `14` | Text `12px` JetBrains Mono Medium, lh `1.4`, muted; chip text `12px` JetBrains Mono Medium, lh `1.4`, primary, `146×33` |
| Week days group | `(80,274)`, `624×296` | Days row `624×35` (content width `384`, gap `6`); Sessions `624×237` below with `24` gap |
| Day tabs | `(80,274)` | Active SAT `48×33`; inactive tabs mostly `50×35`; all radius `8`, `12px` JetBrains Mono Medium, tracking `8%`. Active `accent/default` + `accent/on`; inactive border `border/default` + `text/muted` |
| Sessions | `(80,333)`, `624×237` | Four rows; times `14px` JetBrains Mono Medium, tracking `8%`, muted; class `16px` Space Grotesk Regular, primary; status `14px` Space Grotesk Regular, lh `1.55` |
| Body | `(80,594)`, `624×52` | `16px` Space Grotesk Regular, lh `1.6`, muted |
| Stats | `(80,670)`, `464×56`, gap `40` | Numbers `30px` Unbounded Medium, lh `1`, tracking `-1%`, accent; captions `14px` Space Grotesk Regular, lh `1.55`, muted. Boxes: `164:205` `130×56` (`30+`), `164:208` `113×56` (`12+`), `164:211` `141×56` (`5`) |
| CTA | `(80,750)`, `217×54` | Secondary pill: `1.5px` border `border/strong`, radius `999`, padding x `26`, gap `12`, `15px` Space Grotesk Bold, primary; arrow `15×14` |

### 2.4 AR Desktop content geometry and typography — VERIFIED

Reference: prototype initial `196:23819`; shown `196:23754`; Content at `(0,0)`, `784×926`, `items-end`, right aligned. Shown coordinates below; the initial instance places Content blocks `56` px lower (e.g., label y `166` → shown `110`, title y `208` → shown `152`, Week days y `334` → shown `278`, Body y `659` → shown `603`, Stats y `737` → shown `681`, CTA y `818` → shown `762`).

| Block | Shown position / size | Typography and styling |
| --- | --- | --- |
| Section label | `(581,110)`, `123×18` | `12px` Readex Pro Medium, lh `1.5`, accent, right aligned; dot on right |
| Title | `(80,152)`, `624×44` | `30px` Readex Pro SemiBold, lh `1.46`, primary |
| Subhead | Follows title in flow, right aligned | Chip `مباشر` and text `أسبوع لتطوير كرة القدم` in `12px` Readex Pro Medium, lh `1.5`; chip border `border/strong`, radius `8`, padding x `12`, y `7` |
| Week days group | `(80,278)`, `624×301` | Right aligned; Days row at top, Sessions `y=60` within group, `624×241` |
| Day tabs | Days row right-to-left: SAT, SUN, MON, TUE, WED, THU, FRI | `12px` Readex Pro Medium, lh `1.5`; active SAT `سبت` `52×34` at right; inactive border `border/default`, text muted; active `accent/default` + `accent/on`; radius `8` |
| Sessions | `624×241` | Times `14px` JetBrains Mono Medium, muted; class names `15px` Readex Pro Regular, lh `1.8`, primary; statuses `13px` Readex Pro Regular, lh `1.75` (muted completed, accent in-training, primary upcoming) |
| Body | `(80,603)`, `624×54` | `15px` Readex Pro Regular, lh `1.8`, muted, right aligned |
| Stats | `(354,681)`, `350×57` | Right aligned; values `5`, `+12`, `+30` in `30px` Unbounded Medium, accent; captions `13px` Readex Pro Regular, lh `1.75`, muted (`أيام تدريب أسبوعيًا`, `ساعات تدريب`, `حصة كل أسبوع`) |
| CTA | `(483,762)`, `221×54` | Label `عرض الجدول الكامل`, `15px` Readex Pro SemiBold, lh `1.2`, primary; secondary pill styling shared with EN |

### 2.5 EN Mobile content geometry and typography — VERIFIED

Reference: final UI `178:154` / shown `196:26695`. Content `(0,320)`, `390×782`, padding x `24`, top `8`, bottom `48`, gap `18`. Coordinates below are relative to Content.

| Block | Position / size | Typography and styling |
| --- | --- | --- |
| Section label | `(24,8)` | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, accent; dot `8×8` |
| Title | `(24,43)`, `342×66` | `28px` Unbounded SemiBold, lh `1.18`, tracking `-0.8%`, primary |
| Subhead | `(24,127)`, `360×33`, gap `10` | Text `10px` JetBrains Mono Medium, muted; chip `Live schedule` text `12px` JetBrains Mono Medium; chip border `border/strong`, radius `8`, padding x `12`, y `7`, dot `6×6` |
| Week days group | `(24,178)`, `342×337` | Days row `294×30`, gap `5`; Sessions below at `y=48` within group, `342×289` |
| Day tabs | `(24,178)` | Active SAT `36×28`; inactive tabs mostly `38×30`; radius `8`, `10px` JetBrains Mono Medium, tracking `8%`, uppercase; active accent bg / `accent/on`; inactive border `border/default` / muted |
| Sessions | `342×289` | Four rows (`~340×72`), padding `14`, gap `12`, bottom borders; times `12px` JetBrains Mono Medium, tracking `8%`, muted; class `14px` Space Grotesk Regular, lh `1.55`, primary; statuses `12px` (Completed muted, In training accent, Upcoming primary) |
| Body | `(24,533)`, `342×66` | `14px` Space Grotesk Regular, lh `1.55`, muted |
| Stats | `(24,617)`, `342×45` | Three columns with `justify-between`, column gap `2`; values `24px` Unbounded Medium, accent; captions `12px` Space Grotesk Regular, lh `1.55`, muted |
| CTA | `(24,680)`, `217×54` | `View full timetable`, `15px` Space Grotesk Bold, primary; arrow `15×14` |

### 2.6 AR Mobile content geometry and typography — VERIFIED

Reference: prototype initial `196:29744`; shown `196:29677`. Content `(0,320)`, `390×738`, padding x `24`, top `8`, bottom `48`, gap `18`, `items-end`. Shown coordinates are below; initial state shifts Content blocks `48` px lower (label y `56`, Week days y `198`, Body y `557`, Stats y `621`, CTA y `684`).

| Block | Shown position / size | Typography and styling |
| --- | --- | --- |
| Section label | `(243,8)`, `123×18` | `12px` Readex Pro Medium, lh `1.5`, accent, right aligned; dot on right |
| Title | `(24,44)`, `342×36` | `25px` Readex Pro SemiBold, lh `1.45`, primary, right aligned |
| Subhead | `(164,98)` | Chip `مباشر` (`12px` Readex Pro Medium) + text `أسبوع لتطوير كرة القدم` (`10px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, muted) |
| Week days group | `(24,150)`, `342×341` | Days row right-to-left, width `326`, right aligned, gap `5`; Sessions at `y=48` within group, `342×293` |
| Day tabs | Right-to-left: SAT `سبت` active at right, SUN, MON, TUE, WED, THU, FRI | Source assigns `JetBrains Mono Medium`, `10px`, lh `1.4`, tracking `8%` to day labels in AR Mobile; active accent bg / `accent/on`; inactive border `border/default` / muted; radius `8`. Arabic glyph fallback must be verified during implementation |
| Sessions | `342×293` | Four rows `~340×73`; statuses `12px` Readex Pro Regular, lh `1.75`; class names `13px` Readex Pro Regular, lh `1.75`, primary; right aligned |
| Body | `(24,509)`, `342×46` | `13px` Readex Pro Regular, lh `1.75`, muted, right aligned |
| Stats | `(24,573)`, `342×45` | Three columns `justify-between`, column gap `2`; values `24px` Unbounded Medium, accent; captions `12px` Space Grotesk Regular, lh `1.55`, muted |
| CTA | `(145,636)`, `221×54` | `عرض الجدول الكامل`, `15px` Readex Pro SemiBold, lh `1.2`, primary |

## 3. Day-tab states and schedules — VERIFIED

All four locale/viewport components have seven day states (one per day). The default state is SAT. Clicking another day switches to that day's state. Active day becomes a non-button `div` with `accent/default` background and `accent/on` text; the other days remain `button` elements with border `border/default` and muted text. Active SAT has no click record on itself.

### 3.1 EN schedules (Desktop and Mobile identical copy/order)

The four time slots stay fixed at `06:00`, `17:30`, `19:00`, `20:00`. On SAT the status pattern is `✓ Completed`, `● In training` (row 2 accent/glow), `○ Upcoming`, `○ Upcoming`. On every non-SAT day (SUN–FRI), all four rows use `○ Upcoming` and no accent row highlight.

| Active day | `06:00` | `17:30` | `19:00` | `20:00` |
| --- | --- | --- | --- | --- |
| SAT | Ball Control & First Touch | Football Conditioning | Football Movement & Agility | Football Skills |
| SUN | Football Conditioning | Football Movement & Agility | Football Skills | Ball Control & First Touch |
| MON | Football Movement & Agility | Football Skills | Ball Control & First Touch | Football Conditioning |
| TUE | Football Skills | Ball Control & First Touch | Football Conditioning | Football Movement & Agility |
| WED | Ball Control & First Touch | Football Conditioning | Football Movement & Agility | Football Skills |
| THU | Football Conditioning | Football Movement & Agility | Football Skills | Ball Control & First Touch |
| FRI | Football Movement & Agility | Football Skills | Ball Control & First Touch | Football Conditioning |

### 3.2 AR schedules and source defect

Arabic class names mapped to the same rotation:

| EN class | AR class |
| --- | --- |
| Ball Control & First Touch | التحكم بالكرة واللمسة الأولى |
| Football Conditioning | لياقة كرة القدم |
| Football Movement & Agility | حركة ورشاقة كروية |
| Football Skills | مهارات كرة القدم |

The AR variants rotate the same time/class order mapped to these Arabic names. Recorded row statuses are `✓ مكتملة`, `● قيد التدريب`, `○ القادمة`, `○ القادمة` for rows 1–4, even in non-SAT day states.

**VERIFIED AR non-SAT defect:** in inspected AR Desktop and Mobile SUN–FRI variants, every clock time is replaced by `○ القادمة` (e.g., the `06:00` slot renders `○ القادمة`). On AR Mobile the status is also rendered inline under the class text, producing duplicate `○ القادمة` output. In the inspected AR Desktop SUN variant, row 2 still displays `● قيد التدريب` while its `accent/glow` row background condition is dropped. No AR non-SAT clock times are present in Figma. **OWNER DECISION** required on whether implementation should (a) follow the Figma defect literally, or (b) restore the fixed EN clock times and reset non-SAT status to all-upcoming/neutral styling. Recommended for usability: restore times and neutral upcoming statuses, but this is not yet approved.

### 3.3 Day-state node index — VERIFIED

| Locale / viewport | SUN | MON | TUE | WED | THU | FRI |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `206:25483` | `206:25516` | `206:25549` | `206:25582` | `206:25615` | `206:25648` |
| AR Desktop | `206:26539` | `206:26572` | `206:26605` | `206:26638` | `206:26671` | `206:26704` |
| EN Mobile | `206:25997` | `206:26034` | `206:26071` | `206:26108` | `206:26145` | `206:26182` |
| AR Mobile | `206:27053` | `206:27090` | `206:27127` | `206:27164` | `206:27201` | `206:27238` |

## 4. Motion and interactions

### 4.1 Section reveal — VERIFIED

| Locale / viewport | Initial/Home instance | Trigger(s) | Shown state | Transition |
| --- | --- | --- | --- | --- |
| EN Desktop | `193:20716` | Root `MOUSE_ENTER` and `AFTER_DELAY 5.00 s` | `193:20651` | `CHANGE_TO`, Smart Animate `1.10 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition=true` |
| AR Desktop | `196:23819` | Root `MOUSE_ENTER` and `AFTER_DELAY 5.00 s` | `196:23754` | Same |
| EN Mobile | `196:26762` | Root `AFTER_DELAY 0.40 s` | `196:26695` | Same |
| AR Mobile | `196:29744` | Root `AFTER_DELAY 0.40 s` | `196:29677` | Same |

- No mobile `MOUSE_ENTER` trigger was found. Desktop records both hover and 5 s delay; project rules require scroll-entry reveal once per visit, so the replay/trigger policy is **OWNER DECISION** at implementation.
- Initial state: story object `y=-150`; Content is shifted down `56` px on Desktop (`48` px on Mobile) relative to the Shown state; shown story object `y=0` and shown Content positions listed above. Opacity values of the initial state were not separately transcribed (**UNVERIFIED**).

### 4.2 Story object phases — VERIFIED

Story object `AFTER_DELAY 0.05 s` → `CHANGE_TO` later story-object phase, Smart Animate `3.40 s`, `EASE_IN_AND_OUT`, `resetScrollPosition=true`.

| Locale / viewport | Story object source → phase destination |
| --- | --- |
| EN Desktop | `I193:20716;206:27686` → `206:27679` |
| AR Desktop | `I196:23819;206:27740` → `206:27733` |
| EN Mobile | `I196:26762;206:27805` → `206:27798` |
| AR Mobile | `I196:29744;206:27848` → `206:27798` |

Story image/floodlight/pitch asset node IDs and local filenames for Journey 03 are **UNVERIFIED** in this pass; do not treat temporary MCP URLs as runtime sources.

### 4.3 Day-tab interaction — VERIFIED

- Every inactive day tab `ON_CLICK` → `CHANGE_TO` its day state, Smart Animate `0.50 s`, cubic-bezier `(0.22, 1, 0.36, 1)`.
- SAT is the default active state and has no click record on itself.
- The same day-state transition pattern exists for EN/AR Desktop and Mobile.
- Keyboard/focus/tab semantics and touch behavior are **UNVERIFIED**; Figma draws the active day as a `div`. Preserve semantic tabs/buttons, keyboard operation, and visible focus during implementation (**OWNER DECISION** on component semantics).

### 4.4 CTA destination — VERIFIED

`View full timetable` / `عرض الجدول الكامل` uses `ON_CLICK` → `NAVIGATE_TO`, `PUSH`, `0.70 s`, custom cubic-bezier `(0.22, 1, 0.36, 1)`:

| Locale / viewport | Destination | Direction |
| --- | --- | --- |
| EN Desktop | Timetable `184:4680` | LEFT |
| AR Desktop | Timetable `184:7478` | RIGHT |
| EN Mobile | Timetable `184:12434` | LEFT |
| AR Mobile | Timetable `184:14646` | RIGHT |

## 5. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| EN Desktop section height conflict | **OWNER DECISION** | Final UI `164:151` is `914` high; prototype instance/shown is `888` high while Content is `914`. Choose content-fit (`914`) or prototype crop (`888`). |
| AR non-SAT schedule defect | **OWNER DECISION** | AR SUN–FRI render `○ القادمة` in every time slot and keep Completed/In-training statuses; AR Mobile duplicates status text. Decide whether to restore clock times/neutral statuses matching EN. |
| AR non-SAT row-2 highlight | **OWNER DECISION / partially UNVERIFIED** | Inspected AR SUN drops `accent/glow` on row 2 while keeping `● قيد التدريب`; confirm intended non-SAT styling. |
| AR Mobile font assignment | **VERIFIED source / implementation check** | Day labels and subhead phrase are assigned JetBrains Mono Medium in Figma for Arabic text. Verify Arabic glyph rendering/fallback. |
| Reveal trigger and replay | **OWNER DECISION** | Prototype has Desktop `MOUSE_ENTER` + `AFTER_DELAY 5.00 s`, Mobile `AFTER_DELAY 0.40 s`; project engineering rules require scroll-entry reveal once per visit and reduced-motion support. |
| Progress bar meaning | **UNVERIFIED / OWNER DECISION** | Shown lengths are `615` desktop and `292.5` mobile; initial values are `410`/`195`. Whether this is static or scroll/story progress is not evidenced. |
| Story assets | **UNVERIFIED** | Exact Journey 03 story image/glow node IDs and approved local filenames were not mapped here; map from original Figma assets and `docs/design-system-assets.md` before implementation. |
| Day-tab accessibility | **UNVERIFIED / OWNER DECISION** | Active tab is a `div` in Figma. Use semantic keyboard-accessible controls and focus-visible styling consistent with project rules. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering adaptation only, derived from Desktop/Mobile. |
| Initial-state opacity/details | **UNVERIFIED** | Story/content positions were verified; exact initial opacity and easing details outside recorded transitions were not separately captured. |
