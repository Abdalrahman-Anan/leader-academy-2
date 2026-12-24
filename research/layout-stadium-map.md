# Concept 2 — Stadium Map — Research reference

## Scope and evidence

Research only: the shared full-screen Stadium Map navigation surface, including its heading, zone list, desktop pins, Close control, and mobile settings. These belong to one navigation composition, not separate page sections. No application or Figma implementation is authorized.

Source: Concept 2 file `a8Q68zhOmVIBh9Lx4Nqr0C`; Prototype `153:7`, Desktop Final UI `153:4`, Mobile Final UI `153:5`. References: `research/CONCEPT-2-PROTOTYPE-MAP.md`, `implementation-specs/00-design-system.md`, `docs/design-system-assets.md`.

**VERIFIED** means directly present in inspected metadata/design context/interaction records; **DERIVED** means calculation or interpretation; **UNVERIFIED** means insufficient evidence; **OWNER DECISION** requires approval before affected implementation. Measurements are pixels, relative to the screen unless noted. Generated context is evidence, not production code. No Tablet design exists.

| Reference | Prototype | Night Final UI | Day Final UI | Size |
| --- | --- | --- | --- | --- |
| EN Desktop | `184:6026` | `175:1709` | `183:5507` | `1440×900` |
| AR Desktop | `184:8824` | `176:3717` | `183:6996` | `1440×900` |
| EN Mobile | `184:13424` | `182:1355` | `183:8643` | `390×844` |
| AR Mobile | `184:15636` | `182:4893` | `183:10276` | `390×844` |

Final UI Desktop frames are at `(16520,200)` within their parent boards; Mobile at `(5220,200)`. No standard Zone Rail, scoreboard navigation, CTA, or Footer appears inside these screens. Mobile includes iOS status/home-indicator presentation layers. **VERIFIED.**

## 1. Desktop composition — VERIFIED

- Page surface: `bg/page`. Layer order: stadium scene → Dim → directional Scrim → heading/list/pins/Close → HUD ticks.
- Scene: EN `(250,0) 1440×900`, AR `(-250,0) 1440×900`; original image fitted with cover. AR repositions the image; inspected context does not apply a horizontal image flip.
- Dim: full `1440×900`. **Final UI Day and Night raw paint opacity is `15%`**, page-color fill above the scene. Scrim: `760×900`, EN x=`0`, AR x=`680`; page-color gradient toward the scene, page color retained through `55%`, then transparent. EN gradient travels right, AR left. **Prototype discrepancy:** its corresponding full-screen Dim fill is `100%` opaque, obscuring the photograph. Owner selected Final UI (`15%`) as the implementation target for visual treatment; use Prototype for its verified flows/interactions.
- Header: EN `(72,72) 563×132`; AR `(1109,72) 259×137`, physical right edge `1368`. Vertical gap `14`.
- Label: EN `107×17`; AR `96×18`; accent dot `8×8`, radius `2`, gap `10`. Dot on physical left EN, right AR.
- Heading: EN header-local `(0,31) 563×57`; AR `(29,32) 230×60`. Supporting sentence: EN `(0,102) 376×30`; AR `(0,106) 259×31`.
- Zones: EN `(72,300) 520×530`; AR `(848,300) 520×537`; column gap `6`.
- Row: padding-inline `16`, padding-block `12`, child gap `16`, vertically centered; outer radius `14`. The timetable child row increases inline-start padding to `38`.
- EN normal rows height `54`, timetable `50`; row y offsets `0,60,120,180,240,296,356,416,476`.
- AR normal rows height `55`, timetable `49`; row y offsets `0,61,122,183,244,299,360,421,482`.
- EN row order: number → flexible page name → zone description. AR physical order: description → flexible Arabic page name → number. Main Arabic page text ends at local x=`472`; numbers occupy x=`488..504`. Timetable page text ends x=`457`, arrow x=`473..482`.
- Active row overlay: full row, radius `12`, `1px accent/default` border, `accent/glow` fill. Home active in the inspected initial state. Each row's Active bg and Active num visibility are bound to its own `map/z1`…`map/z9` Boolean.
- EN active overlay recolors the number; AR layer named “Active num” duplicates the zone description instead. AR initial Home number and description both carry accent text. This is a source binding discrepancy, not an approved alternate interaction.
- Close: EN `(1312,56) 56×56`; AR `(72,56) 56×56`; original X glyph `16×16` at local `(20,20)`.
- HUD ticks: `(28,28) 1384×844`, original SVG. No mobile HUD ticks.

### Desktop pins

All nine pins are `44×44`, radius `22`, centered `12px` numeric labels. Inactive: `glass/fill`, `1px glass/stroke`, `text/primary`. Home active: `accent/default` fill/border, `accent/on` text, shadow `0 0 12px #C7FF2E80`. No blur is evidenced by the generated pin context.

| Pin label | EN x | AR x | y | EN prototype node | AR prototype node |
| --- | ---: | ---: | ---: | --- | --- |
| 01 | 968 | 428 | 424 | `184:6073` | `184:8871` |
| 02 | 968 | 428 | 124 | `184:6075` | `184:8873` |
| 03 | 1243.77 | 152.23 | 211.87 | `184:6077` | `184:8875` |
| 04 | 1358 | 38 | 424 | `184:6079` | `184:8877` |
| 05 | 1243.77 | 152.23 | 636.13 | `184:6081` | `184:8879` |
| 06 | 968 | 428 | 724 | `184:6083` | `184:8881` |
| 07 | 692.23 | 703.77 | 636.13 | `184:6085` | `184:8883` |
| 08 | 578 | 818 | 424 | `184:6087` | `184:8885` |
| 09 | 692.23 | 703.77 | 211.87 | `184:6089` | `184:8887` |

Pins mirror physically; labels do not reverse their digits. Pin 08 overlaps the edge of the list's bounding box by `14px` horizontally; preserve the evidence and review actual hit-target geometry during implementation rather than inventing a different arrangement.

## 2. Mobile composition — VERIFIED

- Background scene: EN `(-121,60) 633×422`, AR `(-122,60) 633×422`; full-screen page-color Rectangle above it at `100%` fill opacity in both Night and Day, hiding the scene. Prototype Mobile also uses `100%` opaque page color. The owner-selected Desktop Final UI override does not affect this matching Mobile treatment.
- Top row `(24,62) 342×44`, space-between. EN label left, Close right at x=`322`; AR Close left at x=`24`, label right at x=`270`. Close original glyph `14×14` at `(15,15)` inside `44×44` control.
- EN heading `(24,200) 306×33`. AR heading `(60,200) 137×36`, ending at x=`197`, rather than the content right edge `366`: **source alignment defect**. Day AR `183:10286` repeats right offset `193`.
- Desktop support sentence is absent on Mobile. No numbered map pins, map drag/zoom controls, or HUD overlay appears.
- Zones `(24,250)`, width `342`; EN height `407`, AR `416`; gap `2`.
- Rows: radius `12`, padding-inline `14`, padding-block `9`, gap `12`; timetable inline-start padding `36`.
- EN normal row height `44`, timetable `39`; local y offsets `0,46,92,138,184,225,271,317,363`.
- AR normal row height `45`, timetable `40`; local y offsets `0,47,94,141,188,230,277,324,371`.
- EN main page text starts local x=`42`; timetable x=`57`. AR main page text ends x=`300`, numbers x=`312..328`; timetable page ends x=`285`, arrow x=`297..306`.
- Toggles `(24,746) 342×48`, gap `10`, two equal `166×48` controls, radius `24`, `1px border/strong`. EN Theme physically left, Language right; AR Language left, Theme right.
- Theme buttons `40×40`, y=`4`, local x=`31` and `95`, inner icons `20×20`; gap `24`. EN physical Day then Night; AR Night then Day. Language label is `عربي` on EN, `English` on AR.
- Status bar `390×54` at `(0,0)`: `9:41`, Inter Semi Bold `17`, and `78×13` indicator artwork. Home indicator wrapper `(0,810) 390×34`, centered bar `139×5`, radius `3`, bottom inset `8`. These are source device-chrome layers, not authorization to draw fake device chrome in the website.

## 3. Complete content and navigation mapping — VERIFIED

Header label: `STADIUM MAP` / `خريطة الملعب`. Heading: `WHERE TO NEXT?` / `إلى أين الآن؟`. Desktop sentence: `Pick a zone — the camera flies you there.` / `اختر منطقة وستنقلك الكاميرا إليها.`

| List marker / pin | EN page — zone | AR page — zone | EN Desktop destination | AR Desktop destination | EN Mobile destination | AR Mobile destination |
| --- | --- | --- | --- | --- | --- | --- |
| 01 / 01 | Home — Kick-off | الرئيسية — صافرة البداية | `184:3394` | `184:6192` | `184:11344` | `184:13545` |
| 02 / 02 | About — Clubhouse | من نحن — مقر النادي | `184:3856` | `184:6654` | `184:11787` | `184:13999` |
| 03 / 03 | Services — Training ground | الخدمات — ملعب التدريب | `184:4186` | `184:6984` | `184:12055` | `184:14267` |
| 04 / 04 | Classes — Tactics room | الفئات التدريبية — غرفة التكتيك | `184:4439` | `184:7237` | `184:12241` | `184:14453` |
| ↳ / 05 | Timetable — Scoreboard | الجدول التدريبي — لوحة النتائج | `184:4680` | `184:7478` | `184:12434` | `184:14646` |
| 05 / 06 | Trainers — Players' tunnel | المدربون — نفق اللاعبين | `184:5007` | `184:7805` | `184:12665` | `184:14877` |
| 06 / 07 | Shop — Locker room | المتجر — غرفة الملابس | `184:5209` | `184:8007` | `184:12830` | `184:15042` |
| 07 / 08 | Contact — Press room | تواصل معنا — المركز الإعلامي | `184:5536` | `184:8334` | `184:13080` | `184:15292` |
| 08 / 09 | Sign in — The gate | تسجيل الدخول — البوابة | `184:5746` | `184:8544` | `184:13254` | `184:15466` |

The ninth list row is named `Zone / 9` but displays `08`; internal node numbering is not the displayed numbering. Timetable is visually subordinate to Classes, but remains an independent destination. The desktop pin numbers diverge from list markers starting at Timetable. Do not infer destinations from visible numbers.

Prototype list nodes, in the table's order:
- EN Desktop: `184:6037,6041,6045,6049,6053,6057,6061,6065,6069`.
- AR Desktop: `184:8835,8839,8843,8847,8851,8855,8859,8863,8867`.
- EN Mobile: `184:13436,13440,13444,13448,13452,13456,13460,13464,13468`.
- AR Mobile: `184:15648,15652,15656,15660,15664,15668,15672,15676,15680`.
All comma-shortened suffixes retain their preceding `184:` prefix.

## 4. Typography — VERIFIED

| Role | EN Desktop | AR Desktop | Mobile |
| --- | --- | --- | --- |
| Heading | Unbounded SemiBold `52/1.1`, context tracking `-1.5%` | Readex Pro SemiBold `42/1.42`, zero tracking | EN Unbounded SemiBold `28/1.18`, context `-0.8%`; AR Readex Pro SemiBold `25/1.45` |
| Section label | JetBrains Mono Medium `12/1.4`, `8%`, uppercase | Readex Pro Medium `12/1.5` | same locale styles |
| Support / normal page name | Space Grotesk Regular `19/1.6` | Readex Pro Regular `17/1.8` | page names EN `16/1.6`, AR `15/1.8`; no support |
| Timetable page name | Space Grotesk Regular `16/1.6` | Readex Pro Regular `14/1.8` | EN `13/1.6`; AR `12/1.8` |
| Zone description | JetBrains Mono Medium `12/1.4`, `8%`, uppercase | Readex Pro Medium `12/1.5` | EN and incorrectly AR: JetBrains Mono Medium `10/1.4`, `8%`, uppercase |
| Numbers / ↳ / pins | JetBrains Mono Medium `12/1.4`, `8%` | same | same, no pins |
| Language control | absent | absent | Readex Pro SemiBold `15/1.2`, both labels |

Map to existing H1/Mobile H1, Body-L/Body, Label, and AR Button tokens. Heading/page text `text/primary`; support/inactive markers/descriptions `text/muted`; label and active number overlays `text/accent`. Arabic Readex contexts specify `HEXP 0`. The DS heading tracking is recorded in px, while generated context prints percentage values: exact tracking units remain unresolved, not equivalent by assumption.

## 5. Interactions and states — VERIFIED unless qualified

- Each list row and desktop pin: `ON_CLICK → NAVIGATE_TO` destination above, `PUSH`, EN `LEFT`, AR `RIGHT`, duration `0.7s`, `matchLayers:true`, `resetScrollPosition:true`, easing `cubic-bezier(0.22,1,0.36,1)`. Destination pages' Map entry buttons set the matching `map/z1`…`map/z9` Boolean true and the other eight false before opening the locale/viewport map, so the correct **list row** highlight is driven by the current destination.
- Close: `ON_CLICK → GO_BACK`, no explicit transition or fixed Home destination. Nodes EN Desktop `184:6091`, AR Desktop `184:8889`, EN Mobile `184:13432`, AR Mobile `184:15641`.
- Mobile Language: EN `184:13475` → AR Map `184:15636`; AR `184:15685` → EN Map `184:13424`; `DISSOLVE 0.4s`, same easing, reset scroll.
- Mobile Day: EN `368:27228`, AR `368:27244`; sets collection `VariableCollectionId:155:2` to mode `155:1`, boolean `VariableID:190:3=true`, `VariableID:190:4=false`.
- Mobile Night: EN `368:27236`, AR `368:27252`; mode `155:0`, booleans above `false/true`. No animation duration is recorded for these variable actions. Project decisions independently require localStorage persistence and Night initial theme.
- Counts: `19` interactions per Desktop screen (nine rows, nine pins, Close); `13` per Mobile (nine rows, Close, Language, Day, Night). Records were untruncated.
- Home row and Home pin are initially active. Active list overlays bind to the `map/zN` variables updated by destination Map buttons. **Pin active-state synchronization remains UNVERIFIED:** pin fills are token-bound and prototype clicks set zone variables, but evidence inspected so far does not establish that inactive pin fills change with those variables. Do not claim both list and pin state synchronize.
- No row/pin hover, pressed, keyboard focus, disabled/loading, drag, zoom, tooltip, or timed camera-flight transition occurs in these records. No separate Stadium Map motion component was found in the inspected Motion Components metadata. The camera sentence is not evidence of a 3D camera path; the verified action is a page push.
- Global map-entry destinations are documented in the Prototype Map. Exact entry-variable bindings, direct-entry Close fallback, Escape handling, focus restoration, and scroll preservation on Back remain **UNVERIFIED**. Preserve semantic links/buttons and native keyboard behavior in a future implementation.

## 6. Theme and original assets

Night and Day frame inventories and Day design contexts confirm the same principal layout anchors, including the misplaced Arabic Mobile heading. Consume centralized Night/Day tokens; do not hardcode generated fallback literals as the theme implementation.

| Token | Night | Day |
| --- | --- | --- |
| bg/page | `#060A12` | `#EEF2F6` |
| text/primary | `#EEF3FF` | `#0A1220` |
| text/muted | `#8B97AE` | `#556175` |
| text/accent | `#C8FF2E` | `#3E7A00` |
| border/strong | `#2C3A58` | `#B3BFCE` |
| accent/default / on | `#C8FF2E` / `#060A12` | same |
| accent/glow | `#C8FF2E38` | `#C8FF2E73` |
| glass/fill | `#0C13229E` | `#FFFFFFB8` |
| glass/stroke | `#FFFFFF1A` | `#0A12201A` |

Desktop Dim is `15%` paint opacity in Night and Day; Desktop Scrim changes to Day page color fading to `#EEF2F600`. Mobile Rectangle is a full-opacity page-color fill in both contexts. Live theme parity was not manually tested.

Asset identifiers are Figma export filenames, not independently calculated checksums or permanent runtime URLs. No asset was downloaded or modified by this task.

| Asset | Night export | Day export | Source nodes / slot |
| --- | --- | --- | --- |
| Stadium scene | `a585e38aadca7784.png` | same | Desktop `175:1710`, `176:3718`, `183:5508`, `183:6997`; Mobile `182:1356`, `182:4894`, `183:8644`, `183:10277`; sizes in §§1–2 |
| Desktop Close | `8ab001ac6392d9e9.svg` | `388df0c150ed85dc.svg` | `175:1774`, `176:3782`, `183:5572`, `183:7061`; `56×56` |
| Desktop HUD | `e393098e0424662e.svg` | same | `175:1776`, `176:3784`, prototype `184:6093`, `184:8891`; `1384×844` |
| Mobile Close | `5e6ce01437350161.svg` | `1c3f440c9b92ca25.svg` | `182:1373`, `182:4901`, `183:8651`, `183:10281`; `44×44` |
| Mobile Day icon/button | `6d071f34951b5f87.svg` | `9bc01ac52d2a1334.svg` | prototype `368:27228`, `368:27244`; `40×40` |
| Mobile Night icon/button | `32a723218dadbc1e.svg` | `ca9f7454926ba804.svg` | prototype `368:27236`, `368:27252`; `40×40` |
| Status indicators | `a15dbbc680aaadca.svg` | `3b865d3972386c7a.svg` | shared `177:14`; `78×13` |

Existing asset documentation includes global map-open icons and theme icons, but these do not prove byte/geometry equivalence to Stadium Map exports. Reuse only verified exact matches. Original Close/HUD/scene artwork must be exported locally at implementation; do not draw replacements. Pins, label dot, row overlays and home-indicator bar are native geometric nodes.

## 7. RTL and responsive requirements

- Desktop Arabic physically mirrors header/list, scene placement, Scrim, pins and Close. Arabic text remains RTL; numbers need isolation rather than digit reversal. Mobile top controls/settings mirror, while vertical zone order is unchanged.
- Project invariant overrides the misplaced Arabic heading: its content must begin at the physical right edge of the available content area. Use `text-align:start` under RTL and full-width wrappers; in column flex layouts, RTL `align-items:flex-start` anchors right. Do not reproduce `right:193px` or transplant Figma's physical `items-end` literally.
- Keep Arabic page names and descriptions right-aligned within their assigned columns. Preserve the source's column hierarchy while correcting text anchoring. The `↳` glyph is unchanged in the Arabic source; any directional replacement requires approval.
- Desktop map pins disappear at the Mobile endpoint; it is not simply a scaled desktop map. Mobile reduces list spacing/type, omits support, adds settings and uses a shallower scene crop.
- **Tablet: engineering adaptation only.** Use content-driven layout thresholds, fluid scene positioning and readable navigation widths derived from these endpoints. Allow vertical scrolling on short screens; do not fix all devices to `900` or `844` pixels or shrink controls until unusable. No exact breakpoint, tablet pin arrangement, or sticky setting position was verified.

## 8. Open items and owner decisions

These do not prevent recording research; resolve before the affected implementation.

1. **Numbering conflict:** list has eight numbered top-level destinations and subordinate Timetable; pins number all nine. Confirm a unified numbering scheme or explicit acceptance of the mismatch. Preserve recorded destination IDs regardless.
2. **Arabic Mobile description font:** JetBrains Mono is assigned to Arabic zone descriptions, unlike Readex Pro on Desktop. Recommend the Arabic family; exact small-text size/line-height/tracking needs approval. Do not silently accept font fallback.
3. **Arabic Mobile heading:** verified physical-right alignment defect is corrected under the permanent project RTL invariant, not treated as a valid alternate Arabic layout.
4. **Active layers and pins:** list overlay visibility is verified against `map/z1`…`map/z9` and incoming destination buttons set those variables. However, Arabic `Active num` duplicates zone-description text, and EN Timetable's active marker is positioned at the normal number inset rather than the indented arrow. Desktop pin active-state updates remain unverified. Preserve correct active row state while avoiding duplicate accessible text; confirm pin behavior and marker geometry before implementing them.
5. **Background opacity:** raw Final UI confirms Desktop `15%` vs Prototype `100%`; Mobile is `100%` opaque. Owner approved Final UI for Desktop visual treatment. This Desktop-only choice is recorded as a research resolution, not as a claim that Prototype matches it.
6. **Tracking units:** heading tracking is verified by Figma raw properties as percentage (`-1.5%` Desktop EN; `-0.8%` Mobile EN), while the design-system specification expresses tracking in px. Resolve the cross-reference before exact typography implementation; do not equate the units by assumption.
7. **Back/direct entry and focus:** GO_BACK is verified; no-history fallback and keyboard dismissal/focus lifecycle are unspecified. Ask before making important navigation architecture decisions.
8. **Camera copy/motion:** implement the documented push when authorized; any actual camera-flight animation requires an approved additional specification. No scroll-entry reveal is recorded for this full-screen navigation surface.
9. **Presentation chrome and short screens:** iOS chrome is source presentation evidence; website handling follows existing project conventions. Any unresolved inclusion decision, or tablet behavior not reasonably derivable from endpoints, requires owner approval.

## Completion

EN/AR Desktop/Mobile structure, copy, typography, assets, Night/Day references and prototype destinations/actions are documented. Research only; no application implementation. Owner resolved Desktop background treatment to the 15% Final UI dim. Pin active synchronization and source-layer discrepancies remain explicit evidence gaps. No build, tests, lint, browser checks or manual UI testing run for this documentation task.
