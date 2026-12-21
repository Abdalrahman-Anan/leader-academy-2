# Concept 2 Prototype Map

## Research status and source

**VERIFIED from the Concept 2 Figma prototype.** Source: LeaderAcademy Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`, page `153:7` (`C2 · 07 Prototype ▶`). The prototype contains four explicitly labeled flow-start sections: EN Desktop `200:32513`, EN Mobile `200:32514`, AR Desktop `200:32515`, and AR Mobile `200:32516`. All inspected nodes are from Concept 2.

The map records Figma screen frames and prototype destinations. These are not claims about production URLs or backend behavior. Status labels: **VERIFIED** is directly linked by a Figma node or interaction; **DERIVED** is a direct summary; **UNVERIFIED** is not determined by the prototype; **OWNER DECISION** requires product direction.

## Prototype entry points and screen inventory

All four flow sections are named “flow starts at Home.” Their full subtrees contain 579 interactions for each desktop language flow and 308 for each mobile language flow. Counts are Figma interaction occurrences, including repeated controls and state variants.

| Locale / viewport | Home start node | Screen frames in flow | Interaction count |
| --- | --- | --- | ---: |
| EN Desktop | `184:3394` | Home; About Us; Services; Classes; Timetable; Trainers; Shop; Contact; Sign in; Stadium Map; Product detail / Night; Service detail / Night; Cart (open) / Night | 579 |
| EN Mobile | `184:11344` | Home; About Us; Services; Classes; Timetable; Trainers; Shop; Contact; Sign in; Stadium Map; Product detail / Night; Service detail / Night; Cart (open) / Night | 308 |
| AR Desktop | `184:6192` | Home; About Us; Services; Classes; Timetable; Trainers; Shop; Contact; Sign in; Stadium Map; Product detail / Night; Service detail / Night; Cart (open) / Night | 579 |
| AR Mobile | `184:13545` | Home; About Us; Services; Classes; Timetable; Trainers; Shop; Contact; Sign in; Stadium Map; Product detail / Night; Service detail / Night; Cart (open) / Night | 308 |

Complete frame IDs by flow:

- **EN Desktop** (`200:32513`): About `184:3856`; Services `184:4186`; Classes `184:4439`; Timetable `184:4680`; Trainers `184:5007`; Shop `184:5209`; Contact `184:5536`; Sign in `184:5746`; Stadium Map `184:6026`; Product detail `331:65459`; Service detail `331:65832`; Cart open `331:66305`.
- **EN Mobile** (`200:32514`): Sign in `184:13254`; Services `184:12055`; About `184:11787`; Classes `184:12241`; Timetable `184:12434`; Trainers `184:12665`; Shop `184:12830`; Contact `184:13080`; Stadium Map `184:13424`; Product detail `331:66777`; Service detail `331:66994`; Cart open `331:67294`.
- **AR Desktop** (`200:32515`): About `184:6654`; Services `184:6984`; Classes `184:7237`; Timetable `184:7478`; Trainers `184:7805`; Shop `184:8007`; Contact `184:8334`; Sign in `184:8544`; Stadium Map `184:8824`; Product detail `331:67578`; Service detail `331:67951`; Cart open `331:68424`.
- **AR Mobile** (`200:32516`): Sign in `184:15466`; Services `184:14267`; About `184:13999`; Classes `184:14453`; Timetable `184:14646`; Trainers `184:14877`; Shop `184:15042`; Contact `184:15292`; Stadium Map `184:15636`; Product detail `331:68896`; Service detail `331:69115`; Cart open `331:69415`.

The Desktop Final UI and Mobile Final UI pages include representative home frames `162:2` (EN Desktop Home) and `178:2` (EN Mobile Home). These corroborate the final UI composition and dimensions; the Prototype page above is the source for connections and states.

## Connected flow map

### EN Desktop

The Home frame `184:3394` has verified click destinations:

- Hero **Start Now** → Sign in `184:5746`.
- Hero **View Services** and Home **View More** → Services `184:4186`.
- **About Us** → About `184:3856`.
- **View full timetable** → Timetable `184:4680`.
- **Shop all products** → Shop `184:5209`.
- **JOIN NOW** and plan-card **Get Started** controls → Sign in `184:5746`.
- Site links and numbered zone rail entries lead to About, Services, Classes, Timetable, Trainers, Shop, Contact, and Sign in frames. The logo leads to Home.
- **Map button** sets variables and navigates to Stadium Map `184:6026`.
- Language control navigates to the corresponding AR screen; the Home instance points to `184:6192`.
- Cart control navigates to Cart (open) `331:66305`.

Other evidenced destinations include Services **Meet the trainers** → Trainers `184:5007`; Classes **VIEW SCHEDULE** → Timetable `184:4680`; Timetable **JOIN NOW** → Sign in `184:5746`; Services **View More** → Service detail `331:65832`; Shop product links → Product detail `331:65459`. The repeated site navigation provides the same page destinations across the main desktop frames.

### EN Mobile

The Home start is `184:11344`. Its recorded actions include **Start Now** → Sign in `184:13254`; **View Services** and **View More** → Services `184:12055`; **About Us** → About `184:11787`; **View full timetable** → Timetable `184:12434`; **Get Started** and **JOIN NOW** → Sign in; **Shop all products** → Shop `184:12830`; site links to About, Services, Classes `184:12241`, Trainers `184:12665`, and Shop; Cart → `331:67294`; Map → `184:13424`; and the `Now` selector → Stadium Map while `Next` → About. **VERIFIED**. Do not copy desktop hit-target or navigation placement assumptions into mobile.

### AR Desktop and AR Mobile

The AR sections have the same named screen inventory and interaction totals, with locale-specific destination IDs listed above. Their start nodes are `184:6192` and `184:13545`.

- **AR Desktop Home** `184:6192`: **View Services** → `184:6984`; **Start Now**, **Get Started**, and **JOIN NOW** → Sign in `184:8544`; **About Us** → `184:6654`; **View More** → Services; **View full timetable** → `184:7478`; **Shop all products** → `184:8007`; site links and rail controls navigate to the corresponding AR screens; Map → `184:8824`; Cart → `331:68424`; Language → EN Desktop Home `184:3394`. **VERIFIED**.
- **AR Mobile Home** `184:13545`: **Start Now**, **Get Started**, and **JOIN NOW** → Sign in `184:15466`; **View Services** and **View More** → Services `184:14267`; **About Us** → `184:13999`; **View full timetable** → `184:14646`; **Shop all products** → `184:15042`; site links to About, Services, Classes `184:14453`, Trainers `184:14877`, and Shop; Cart → `331:69415`; Map and `Now` → Stadium Map `184:15636`; `Next` → About. **VERIFIED**.

Where screen-local actions were not individually inspected, use their Figma interaction records during implementation rather than inferring from EN.

### Flow interpretation

Figma `NAVIGATE_TO` connections describe the prototype’s screen transitions. They do not establish route paths, external links, authentication success, purchase completion, or service behavior. No production route names are inferred here.

## Verified interaction and state patterns

### Home hero intro

EN Desktop Hero intro component `193:20347` has three variants: `Step=0` (`193:20228`), `Step=1` (`193:20269`), and a subsequent step `193:20310`. The `Step=0` variant automatically changes to Step 1 after 0.3 s; Step 1 automatically changes to Step 2. The first transition is Smart Animate, 1.1 s, custom cubic-bezier `(0.22, 1, 0.36, 1)`, with scroll position reset. **VERIFIED**. The design-system motion board describes the sequence as floodlights → headline → CTA, plays once, then stays. Do not restart this sequence on every render without evidence.

On the EN Desktop Home start, **Start Now** navigates to Sign in and **View Services** navigates to Services. Those links are present in all three intro step variants. **VERIFIED**.

### Zone rail and navigation

`C2 / Zone Rail` variants document active page numbers 01–09 and open/closed states; EN/AR component IDs are in the design-system spec. Desktop prototype controls include named site links, numbered `Name / n` and `Zone / n` controls, map, language, cart, and logo. Click destinations are screen navigation, and map actions set multiple variables before navigation. **VERIFIED**. The exact semantic names assigned to all nine numbers are not stated in the board; use labels on the actual screen rather than assuming a fixed mapping beyond named interactions.

### Stateful content

The prototype overview contains 158 `CHANGE_TO` and 68 `SET_VARIABLE` interaction occurrences per desktop locale flow; mobile has 120 and 28 respectively. It includes:

- Home hero `Step=0/1/2` timed states.
- Journey section `State=Hidden/Shown` reveal states, with desktop mouse-enter and after-delay triggers evidenced on the prototype subtree.
- Plans calculator combinations for duration and player count (component family under EN desktop Home around `193:22829`). Multiple **Get Started** actions navigate to Sign in.
- Timetable and other page-local selection states; desktop has nine drag interactions and mobile has eight per locale flow.
- Product, service, and cart screen destinations.

These counts and labels are verified, but not every state transition is exhaustively transcribed here. The full Figma interaction reader reports no `OPEN_OVERLAY` or `CLOSE_OVERLAY` occurrences in the four inspected flow sections. Therefore, the Figma editor’s overlays are not product overlays, and no modal flow is asserted.

### Transitions and motion

- Shared page push: 0.7 s, matching layers, easing `cubic-bezier(0.22, 1, 0.36, 1)` per design-system board. A representative Home **Start Now** click uses a 0.7 s PUSH from the Home frame to Sign in. **VERIFIED**.
- Hero intro: 0.3 s delay to first change; 1.1 s Smart Animate transition to Step 1; custom cubic-bezier `(0.22, 1, 0.36, 1)`. **VERIFIED**.
- Board rules also specify 0.25–0.32 s nav glider/hover; 0.9 s reveals on desktop hover or mobile load; 0.8 s top-down colour pour; and front/back flips of 0.22 s in + 0.32 s out. **VERIFIED** in `200:16189`.
- Content such as prices, tables, and forms is specified not to move while reading. **VERIFIED**.

Do not substitute a browser-native route push for the specified transition unless the implementation stage explicitly chooses that behavior.

## Screen-specific evidence from final UI

- EN Desktop home `162:2`: 1440 px frame; 900 px hero (`162:3`), full-bleed football tunnel/field imagery, HUD frame marks, dark scrims, chip, 72 px Unbounded headline, supporting copy, primary/secondary CTA, then scoreboard and further editorial/service sections. **VERIFIED** in design context and screenshot.
- EN Mobile home `178:2`: 390 px frame; 780 px hero (`178:3`), image crop and vertical dark scrim, 14 px HUD inset, content at 24 px side inset, stacked full-width CTAs, followed by a two-column scoreboard. **VERIFIED**.
- These are evidence for those specific frames. Other screen content should be taken from its corresponding Figma frame and not extrapolated from Home.

## Open questions and implementation boundaries

- **UNVERIFIED:** actual application URL structure, routing framework behavior, external destinations, backend/data semantics, persistence of theme/language/cart, form validation and submission outcomes.
- **UNVERIFIED:** complete per-control mapping for all mobile and Arabic screens where the overview did not return readable interaction detail.
- **UNVERIFIED:** keyboard/focus transitions in the prototype. Preserve native keyboard behavior and semantic controls per project requirements; do not claim Figma evidence for those details.
- Screen counts and interaction totals are prototype artifact facts. They do not imply every state is production-required without product confirmation.
- This research document does not authorize route or UI implementation. Stop at the requested research stage.
