# Concept 2 Home — Journey 04 (Why Us / Why Leader Academy) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, geometry, states, motion, and prototype interactions for Home Journey 04 in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Content-child coordinates are relative to the Content region.

### Source frames and placements

| Locale / viewport | Prototype Home | Journey 04 initial/Home instance | Shown state | Final UI reference |
| --- | --- | --- | --- | --- |
| EN Desktop | `184:3394` | `193:20850`, `(96, 3428)`, `1344×820` | `193:20817` (`State=Shown`, `1344×820`) | Home `162:2`; Journey 04 `164:219`, `(96, 3478)`, `1344×820` |
| AR Desktop | `184:6192` | `196:23953`, `(0, 3466)`, `1344×820` | `196:23920` (`State=Shown`, `1344×820`) | No AR final UI frame inspected; prototype is the reference |
| EN Mobile | `184:11344` | `196:26899`, `(0, 3968)`, `390×1010` | `196:26865` (`State=Shown`, `390×1010`) | Home `178:2`; Journey 04 `178:224`, `(0, 3968)`, `390×1010` |
| AR Mobile | `184:13545` | `196:29881`, `(0, 3716)`, `390×969` | `196:29847` (`State=Shown`, `390×969`) | No AR final UI frame inspected; prototype is the reference |

Unlike Journey 03, Journey 04 has matching frame heights (`820` Desktop, `390×1010` EN Mobile, `390×969` AR Mobile) between initial, Shown, and final UI frames.

## 1. Shared section structure — VERIFIED

Desktop is a two-column horizontal split. Mobile places the Scene on top and Content below. The section contains no clickable controls in the inspected prototype; it is a static four-reason grid/list accompanied by the Scene reveal and story animation.

| Locale / viewport | Overall | Scene | Content | Alignment |
| --- | --- | --- | --- | --- |
| EN Desktop | `1344×820` | Right, `(784,0)`, `560×820` | Left, `(0,0)`, `784×820`, padding x `80`, y `110`, column gap `28` | Start/left aligned; vertically centered |
| AR Desktop | `1344×820` | Left, `(0,0)`, `560×820` | Right, `(560,0)`, `784×820`, padding x `80`, y `110`, column gap `28` | End/right aligned; vertically centered |
| EN Mobile | `390×1010` | Top, `(0,0)`, `390×320` | `(0,320)`, `390×690`, padding x `24`, top `8`, bottom `48`, column gap `18` | Start/left aligned |
| AR Mobile | `390×969` | Top, `(0,0)`, `390×320` | `(0,320)`, `390×649`, padding x `24`, top `8`, bottom `48`, column gap `18` | End/right aligned |

### Scene system — VERIFIED

- **Story object / Fade:** fills the Scene. Initial story object is at `y=130`; Shown state is at `y=0`. Desktop edge fade uses `bg-gradient-to-r` toward the content side (EN, scene on right) / `bg-gradient-to-l` (AR, scene on left), with transparent start and dark `#060a12d9` toward the content edge through approximately `70%`. Mobile uses a vertical fade. Exact generated gradient fallbacks should map to centralized tokens.
- **HUD ticks:** Desktop only, vector inset `24` px (`512×772` in a `560×820` scene). Mobile has no separate HUD ticks vector.
- **Chapter index:** chapter `04` and `/ 04`. Desktop at `(36,36)` EN; AR is right aligned at `(405,36)` inside the `560` scene. Mobile at `(24,24)` EN / right side `(267,24)` AR. Uses rounded dark translucent surface, backdrop blur, accent chapter number, muted denominator.
- **Progress track:** Desktop `2` px wide along the content-facing scene edge (EN `x=556`, AR `x=2`); Mobile `3` px high at `y=317`.

| State | EN Desktop (`2×…`) | AR Desktop (`2×…`) | EN Mobile (`…×3`) | AR Mobile (`…×3`) |
| --- | --- | --- | --- | --- |
| Initial / Home instance | `615` px at `(556,0)` | `615` px at `(2,0)` | `292.5` px at `(0,317)` | `292.5` px at `(0,317)` |
| Shown | `820` px at `(556,0)` | `820` px at `(2,0)` | `390` px at `(0,317)` | `390` px at `(0,317)` |

- In the Shown state, the progress bar spans the entire track height/width (`820` Desktop, `390` Mobile).
- **AR Mobile initial anchor note:** metadata reports the initial AR Mobile progress starting at `x=0` with length `292.5`; Journey 03 AR Mobile anchors its partial progress at the right edge (`x=97.5`). Confirm whether this is a source inconsistency (**OWNER DECISION**) if the initial partial state is visually exposed.

## 2. Content, copy, and typography

### 2.1 Copy — VERIFIED

Shared headings:

| Element | EN | AR |
| --- | --- | --- |
| Section label | `WHY US` | `لماذا نحن` |
| Title | `WHY LEADER ACADEMY IS YOUR IDEAL PARTNER` | `لماذا تُعد ليدر أكاديمي شريكك المثالي` |

Reason cards (numbered logical order `01`–`04`):

| No. | EN heading | EN body | AR heading | AR body |
| --- | --- | --- | --- | --- |
| `01` | `PERSONALIZED TRAINING` | `Workout plans designed for your goals, so every session moves you forward.` | `تدريب مخصّص` | `خطط تدريب مصممة لأهدافك، لتدفعك كل حصة للأمام.` |
| `02` | `FLEXIBLE SCHEDULES` | `Early morning to late night classes — pick the time that fits your life.` | `جداول مرنة` | `حصص من الصباح الباكر حتى آخر الليل — اختر الوقت الذي يناسب حياتك.` |
| `03` | `EXPERT COACHES` | `Certified trainers and nutrition guidance to support lasting results.` | `مدربون خبراء` | `مدربون معتمدون وإرشاد غذائي لنتائج تدوم.` |
| `04` | `MEMBERSHIP PLANS` | `Flexible packages with class access — buy online and start training.` | `خطط العضوية` | `باقات مرنة مع دخول الحصص — اشترِ أونلاين وابدأ التدريب.` |

### 2.2 EN Desktop content geometry and typography — VERIFIED

Reference: final UI `164:219`; prototype shown `193:20817`. Content at `(0,0)`, `784×820`. Initial content positions are shifted `56` px lower than shown.

| Block | Shown position / size | Typography and styling |
| --- | --- | --- |
| Section label | `(80,123)`, `66×17` | Dot `8×8` accent + `WHY US`, `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, accent |
| Title | `(80,168)`, `624×84` | `36px` Unbounded Medium, lh `1.16`, tracking `-1%`, primary; two lines |
| Reasons grid | `(80,280)`, `624×417` | Flex-wrap, gap `16`; four cards, each `300` wide. First card is `201` high due to text wrap; others `200`. Positions: `01` `(0,0)`, `02` `(316,0)`, `03` `(0,217)`, `04` `(316,217)` |
| Reason card shell | `300×200` (`01` `300×201`) | Background `bg/surface`, `1px` border `border/default`, radius `18`, padding `24`, column gap `12` |
| Number | Top of card | `01`–`04`, `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, accent |
| Heading | Below number | `17px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, primary |
| Body | Below heading | `14px` Space Grotesk Regular, lh `1.55`, muted |

### 2.3 AR Desktop content geometry and typography — VERIFIED

Reference: prototype initial `196:23953`; shown `196:23920`. Scene is left, Content right at `(560,0)`, `784×820`, `items-end`, right aligned. Shown positions below; initial state positions are shifted `56` px lower (`label y=199`, `title y=245`, `Reasons y=317`).

| Block | Shown position / size | Typography and styling |
| --- | --- | --- |
| Section label | `(635,143)`, `69×18` | Dot `8×8` accent on right + `لماذا نحن`, `12px` Readex Pro Medium, lh `1.5`, accent, right aligned |
| Title | `(80,189)`, `624×44` | `30px` Readex Pro SemiBold, lh `1.46`, primary, right aligned |
| Reasons grid | `(80,261)`, `624×416` | Flex-wrap, gap `16`, `items-start`, `justify-end`; four `300×200` cards |
| Reason card shell | `300×200` | Same surface/border/radius (`18`) and padding (`24`) as EN; content right aligned, column gap `12` |
| Number | In card, right/RTL flow | `01`–`04`, `12px` JetBrains Mono Medium, accent |
| Heading | In card | `17px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, primary |
| Body | In card | `13px` Readex Pro Regular, lh `1.75`, muted, right aligned |

**AR Desktop card placement anomaly — VERIFIED coordinates:** shown positions are `04` at `(8,0)`, `03` at `(324,0)`, `02` at `(8,216)`, `01` at `(324,216)` relative to Reasons. Visually this places `03`/`04` on the top row and `01`/`02` on the bottom row, rather than the natural RTL-mirrored English grid (where `01`/`02` would be top, `01` top-right, and `03`/`04` bottom). The coordinates are recorded as found; **OWNER DECISION** required whether to preserve them or fix the wrap order to logical `01`→`04` RTL reading order.

### 2.4 EN Mobile content geometry and typography — VERIFIED

Reference: final UI `178:224` / shown `196:26865`. Content at `(0,320)`, `390×690`, padding x `24`, top `8`, bottom `48`, gap `18`. Coordinates below are relative to Content. Initial state shifts blocks `48` px lower.

| Block | Shown position / size | Typography and styling |
| --- | --- | --- |
| Section label | `(24,8)`, `66×17` | Dot `8×8` accent + `WHY US`, `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, accent |
| Title | `(24,43)`, `342×99` | `28px` Unbounded SemiBold, lh `1.18`, tracking `-0.8%`, primary; wraps to 3 lines |
| Reason rows | `(24,160)` group, four full-width `342` rows at `y=160`, `285`, `410`, `535`; heights `107` each | Column stack gap `18`; each row shell background `bg/surface`, `1px` border `border/default`, radius `16`, padding `18`, gap `14`, horizontal layout |
| Row number | `(19,19)` inside row shell | `12px` JetBrains Mono Medium, accent |
| Row text column | `(49,19)`, `274` wide | Gap `6`; heading `15px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, primary; body `14px` Space Grotesk Regular, lh `1.55`, muted |

### 2.5 AR Mobile content geometry and typography — VERIFIED

Reference: prototype initial `196:29881`; shown `196:29847`. Content at `(0,320)`, `390×649`, padding x `24`, top `8`, bottom `48`, gap `18`, `items-end`, right aligned. Shown coordinates below; initial state is shifted `48` px lower (`label y=56`, `title y=92`, reason rows `y=182, 309, 436, 540` before subtracting 48).

| Block | Shown position / size | Typography and styling |
| --- | --- | --- |
| Section label | `(297,8)`, `69×18` | Dot on right + `لماذا نحن`, `12px` Readex Pro Medium, lh `1.5`, accent |
| Title | `(24,44)`, `342×72` | `25px` Readex Pro SemiBold, lh `1.45`, primary, right aligned; 2 lines |
| Reason rows | `(24,134)` group; four full-width `342` rows at `y=134` (`109` high), `261` (`109`), `388` (`86`), `492` (`109`) | Column stack gap `18`; row shell background `bg/surface`, `1px` border `border/default`, radius `16`, padding `18`, gap `14`, `items-end`, right aligned |
| Row number | Right side of row (local `x=307, y=19`) | `01`–`04`, `12px` JetBrains Mono Medium, accent |
| Row text column | Local `(19,19)`, `274` wide | Gap `6`, right aligned; heading `15px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, primary; body `13px` Readex Pro Regular, lh `1.75`, muted |

- AR Mobile card order is logical `01`→`04` top to bottom (unlike the AR Desktop wrap anomaly).
- Reason row heights vary by text wrapping (`109` for two-line bodies, `86` for the one-line `03` body).

## 3. Motion and interactions

### 3.1 Section reveal — VERIFIED

| Locale / viewport | Initial/Home instance | Trigger(s) | Shown state | Transition |
| --- | --- | --- | --- | --- |
| EN Desktop | `193:20850` | Root `MOUSE_ENTER` and `AFTER_DELAY 5.00 s` | `193:20817` | `CHANGE_TO`, Smart Animate `1.10 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `resetScrollPosition=true` |
| AR Desktop | `196:23953` | Root `MOUSE_ENTER` and `AFTER_DELAY 5.00 s` | `196:23920` | Same |
| EN Mobile | `196:26899` | Root `AFTER_DELAY 0.40 s` | `196:26865` | Same |
| AR Mobile | `196:29881` | Root `AFTER_DELAY 0.40 s` | `196:29847` | Same |

- No mobile `MOUSE_ENTER` trigger was found. Desktop records both hover and 5 s delay; project rules require scroll-entry reveal once per visit and reduced-motion support, so trigger/replay policy is **OWNER DECISION** at implementation.
- Initial state: story object `y=130`; Content is shifted down `56` px on Desktop (`48` px on Mobile) relative to Shown; Shown state restores story object `y=0` and the listed Shown content positions. Exact initial opacity values were not separately captured (**UNVERIFIED**).

### 3.2 Story object phases — VERIFIED

Story object `AFTER_DELAY 0.05 s` → `CHANGE_TO` later story phase, Smart Animate `3.40 s`, `EASE_IN_AND_OUT`, `resetScrollPosition=true`.

| Locale / viewport | Story object source → phase destination |
| --- | --- |
| EN Desktop | `I193:20850;206:27705` → `206:27698` |
| AR Desktop | `I196:23953;206:27748` → `206:27698` |
| EN Mobile | `I196:26899;206:27824` → `206:27817` |
| AR Mobile | `I196:29881;206:27856` → `206:27817` |

Story image/glow asset node IDs and local filenames for Journey 04 are **UNVERIFIED** in this pass; do not use temporary MCP URLs at runtime.

### 3.3 Interactive controls — VERIFIED

- No clickable or interactive controls (`button`, `tab`, `drag`, or navigation) were found inside Journey 04 in EN/AR Desktop or Mobile. The four reason cards are static content blocks with no click records and no separate destinations.
- Preserve static, non-interactive semantics; do not add hover/click affordances or focus targets that are not in the prototype.
- Only the section reveal and story-object animation occur.

## 4. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| AR Desktop reason-card order anomaly | **OWNER DECISION** | Verified coordinates place `03`/`04` on top row and `01`/`02` on bottom row. Choose whether to preserve Figma coordinates or correct to logical RTL wrap order (`01` top-right, `02` top-left, `03` bottom-right, `04` bottom-left). |
| Reveal trigger and replay | **OWNER DECISION** | Prototype has Desktop `MOUSE_ENTER` + `AFTER_DELAY 5.00 s`, Mobile `AFTER_DELAY 0.40 s`; project rules require scroll-entry reveal once per visit and reduced-motion support. |
| Progress bar meaning / AR Mobile initial anchor | **UNVERIFIED / OWNER DECISION** | Shown progress is full track (`820`/`390`); initial is `615`/`292.5`. AR Mobile initial partial bar is anchored at `x=0` rather than the right edge (compare Journey 03 `x=97.5`). Confirm whether initial partial state is user-visible and whether RTL anchoring should be corrected. |
| Story assets | **UNVERIFIED** | Exact Journey 04 story/glow node IDs and approved local filenames were not mapped here; map from original Figma assets and `docs/design-system-assets.md` before implementation. |
| Initial-state opacity/details | **UNVERIFIED** | Story/content positions are verified; exact initial opacity and any intermediate keyframes beyond transition records were not separately captured. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering adaptation only, derived from Desktop/Mobile. |
