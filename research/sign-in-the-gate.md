# Concept 2 — Sign In / Sign In — Create Account — The gate — Research reference

## Scope and evidence

Research only: the `The gate` composition on the Sign In and Sign In — Create Account states, including the desktop gate scene/overlays/HUD/copy, the Sign In / Create Account access pass, the shared Access granted state, and all verified prototype behavior. Both account states are variants of one section composition; the owner approved documenting them in this single file.

Source: Concept 2 file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI page `153:4`, Mobile Final UI page `153:5`, Prototype page `153:7`. References: `research/README.md`, `research/CONCEPT-2-PROTOTYPE-MAP.md`, `implementation-specs/00-design-system.md`, `docs/design-system-assets.md`, `research/CONCEPT-2-NAVBAR-HERO.md`, `research/layout-cta.md`, `research/layout-footer.md`.

Labels: **VERIFIED** = directly read from Figma metadata/design context/interaction records; **DERIVED** = direct calculation or interpretation; **UNVERIFIED** = not established by inspected data; **OWNER DECISION** = requires approval before implementation. Measurements are pixels. Generated code/context is evidence, not production code. No Tablet design exists.

| Locale / viewport / state | Prototype screen | Night Final UI | Day Final UI | Final UI size |
| --- | --- | --- | --- | --- |
| EN Desktop — Sign in | `184:5746` | `175:1369` | `183:5331` | `1440×2185` |
| EN Desktop — Create account | same host `184:5746`, pass variant `191:20057` | `199:46518` | `199:46814` | `1440×2357` |
| AR Desktop — Sign in | `184:8544` | `176:3363` | `183:6820` | `1440×2191` |
| AR Desktop — Create account | same host `184:8544`, pass variant `191:20711` | `199:47110` | `199:47406` | `1440×2375` |
| EN Mobile — Sign in | `184:13254` | `182:1176` | `183:8546` | `390×2771` |
| EN Mobile — Create account | same host `184:13254`, pass variant `191:20388` | `199:47702` | `199:47844` | `390×2963` |
| AR Mobile — Sign in | `184:15466` | `182:4680` | `183:10179` | `390×2779` |
| AR Mobile — Create account | same host `184:15466`, pass variant `191:21038` | `199:47986` | `199:48128` | `390×2975` |

**VERIFIED:** The Prototype uses the Sign In screen frames for both states and swaps the pass component variant via `CHANGE_TO`; there is no separate Create Account screen frame in the prototype. The Final UI provides separate static frames for the Create Account state. **OWNER DECISION (resolved during research):** use Final UI frame geometry as the visual layout target, and use the Prototype for interactions and states. This resolves the prototype layout discrepancies recorded in §1.2 and §9.1.

**Prototype host frames — VERIFIED:** All four Sign In screen frames are vertical auto layout: EN Desktop `184:5746` `1440×2369`; AR Desktop `184:8544` `1440×2375`; EN Mobile `184:13254` `390×2843`; AR Mobile `184:15466` `390×2851`. Desktop prototype gate is `1344×1064` (EN `x=96`, AR `x=0`) with the pass as its child; mobile prototype gate is `390×360` with the `Access pass` wrapper directly below at `y=360` and CTA at `y=935` EN / `946` AR in the default Sign In host. Desktop prototype frames also contain a hidden `Classes dropdown` instance (`388:62751` EN / `388:62904` AR, `visible:false`) that is not part of the visible screen. The prototype has no Create Account host frame; Create Account changes the pass variant inside the Sign In host frame.

**Final UI page placement — VERIFIED:** Desktop: gate starts at `(96,0)` EN / `(0,0)` AR, width `1344`; CTA immediately follows at `y=gate height` (`880`/`1052`/`1064`) with height `640`; footer follows CTA with height `665` EN / `671` AR. Zone Rail `96×900` sits at the inline-start screen edge (`x=0` EN physical left, `x=1344` AR physical right); HUD top overlays the gate at `(777,28) 623×54` EN / `(40,28) 535×54` AR; Back overlays at `(160,32) 91×46` EN / `(1214,32) 90×46` AR. Mobile: gate `(0,0) 390×360`, pass `(0,360)` with height `503`/`695`/`514`/`710`, CTA immediately after the pass with height `560` (`y=863`/`1055`/`874`/`1070`), footer after CTA with height `1228` EN / `1225` AR, Nav spacer `h=120` at the page bottom; Top bar `390×116` overlays `(0,0)` and Scoreboard nav `390×108` overlays at `y=736`.

The page siblings outside this composition are shared components already researched elsewhere: Final whistle — CTA, Footer, Zone Rail, HUD top, and Back on desktop; Top bar, Scoreboard nav, CTA, Footer, and Nav spacer on mobile. They frame the page but are not children of the gate/pass composition. The Prototype Back control is a `BACK` action (`GO_BACK`); its no-history fallback is outside this task and remains as documented in the existing navigation research. **VERIFIED.**

## 1. Shared screen composition — VERIFIED

### 1.1 Desktop Final UI

- Page surface and gate background: `The gate` frame fills with `bg/page` (`155:3`); it clips content. EN frame starts at screen `x=96`, AR at `x=0`; width `1344`.
- Gate frame heights: Sign In EN/AR `880`; Create Account EN `1052`, AR `1064`.
- Layer order inside the gate: `Image / scene-gate` → horizontal gradient `Rectangle` → vertical gradient `Rectangle` → `HUD ticks` → `Copy` → `Access pass` instance.
- Scene: gate-local `(0, 0) 620×H` where H equals gate height (`880`, `1052`, or `1064`). Original image fill uses hash `964b1daa7e2c1f28447a2d01fd021fac3a3789c2`, `scaleMode: FILL`, identity transform, scaling factor `0.5`. It is fixed in Night and Day and in EN/AR; the Arabic frame does not flip or mirror the photograph. **VERIFIED.**
- Horizontal gradient `Rectangle`: gate-local `(0, 0) 620×H`; linear gradient with page color `#060A12`: alpha `0` at `0`, `0.2` at `0.6`, `1` at `1`; gradient transform `[[1,0,0],[0,1,0]]` (left transparent → right opaque). Native gradient, no image asset. **VERIFIED.**
- Vertical gradient `Rectangle`: gate-local `(0, 0) 620×H`; page color `#060A12`: alpha `0` at `0`, `0.15` at `0.55`, `0.97` at `1`; gradient transform `[[0,-1,1],[1,0,0]]` (bottom transparent → top dark). Native gradient. **VERIFIED.**
- `HUD ticks`: vector at gate-local `(28, 28)`, width `1288`, height `gate height − 56`: `824` for `880`-high gates; `996` for EN `1052`; `1008` for AR `1064`. No fill; stroke `accent/default` (`155:13`, `#C8FF2E`), `1.5px`. It sits after the overlays and before Copy/pass; it is pinned to Night mode in Day frames. **VERIFIED.**
- Gate `Copy` positions (gate-local):
  - EN Sign In `(64, 689) 440×107`; AR Sign In `(64, 689) 440×124`.
  - EN Create `(64, 861) 440×107`; AR Create `(64, 868) 440×124`.
  - The copy block is anchored at physical left inside the 620px scene column in both locales, preserving the non-mirrored scene composition; its text is left-aligned in EN / right-aligned within the block in AR. Copy and scene are pinned to Night-mode colors in Day frames. **VERIFIED.**
- Pass positions are gate-local: EN Sign In `(700, 123) 560×552`; EN Create `(700, 120) 560×750`; AR Sign In `(720, 123) 560×562`; AR Create `(720, 120) 560×762`. The pass sits over the right side of the gate; scene/overlays occupy the left 620px and the remaining gate background uses `bg/page`. **VERIFIED.**

### 1.2 Mobile Final UI

- Gate: full width `390`, height `360`, clips content; background fill `bg/page`. Scene is `(0, -60) 390×488`, same image hash and `FILL` mode as desktop. No HUD ticks, no gradient `Rectangle` pair, and no second dark overlay besides the Scrim. **VERIFIED.**
- `Scrim`: `(0, 0) 390×360`; linear gradient `#060A12` with stops alpha `0.98` at `0`, `0.588` at `0.5`, `0` at `1`; gradient transform `[[0,-1,1],[1,0,0]]` (bottom dark → top clear). **VERIFIED.**
- Mobile `Copy`: `(24, 245)`; EN `342×91`, AR `342×98`. In AR the copy block is anchored at the inline-start / physical-right side; label and heading lines sit at the physical right side of the available 342px area. **VERIFIED.**
- The mobile gate is a standalone `The gate` frame pinned to Night mode in Day frames; the pass is a page sibling directly below it, not a child of the gate.
- Mobile pass final-UI instance: page-local `(0, 360)`, width `390` full-bleed; heights EN Sign In `503`, EN Create `695`, AR Sign In `514`, AR Create `710`. Radius `22`, `bg/surface`, `1px border/strong`, clips content, no shadow. Internal `Tabs wrap` starts at `(1, 1)` and is `388` wide; `Form` starts at `(1, 66)` EN / `(1, 69)` AR. The mobile pass sits flush between the 360px gate and the following page CTA. **VERIFIED.**
- Prototype mobile presentation differs: the pass is wrapped in a `390`-wide `Access pass` frame with `24px` horizontal padding and a `342`-wide rounded `Pass card` inset at `(24, 16)`; wrapper height is `575` EN / `586` AR with padding top `16`, bottom `56`, gap `20`. Per the owner decision, Final UI full-bleed geometry is the visual target; prototype wrapper geometry remains interaction evidence only. **VERIFIED / OWNER DECISION.**

## 2. Gate copy and typography — VERIFIED

### 2.1 Copy and placement

- Section label:
  - EN: `LEADER ACADEMY`; dot `8×8`, radius `2`, fill `accent/default`; dot physically left of text; gap `10`.
  - AR: `ليدر أكاديمي` (exact source string; no fatha on the first word); dot `8×8`, radius `2`; dot physically right of text; gap `10`; text right-aligned.
- Two-line heading:
  - EN: `TRAIN WITH PURPOSE.` (line 1, `text/primary`) / `GROW WITH CONFIDENCE.` (line 2, `text/accent`).
  - AR: `تدرّب بهدف.` (line 1, `text/primary`) / `انمُ بثقة.` (line 2, `text/accent`).
- Desktop gate Copy frame uses vertical layout, gap `18`: section label at `y=0` (`17` high EN / `18` high AR); heading block at `y=35` EN or `y=36` AR. All gate Copy frames have `clipsContent:false`. EN heading block is `503×72`, extending beyond the 440 Copy box to gate-local `x=64+503=567` inside the 620px scene; AR heading block sits at Copy-local `x=276` width `164`, height `88`, right-aligned, with its second line at x=`49` width `115`.
- Mobile Copy uses vertical layout, gap `10`: section label then two direct heading text nodes; `clipsContent:false`. EN Copy `342×91`; AR Copy `342×98`, physical right-aligned. The mobile EN second heading line is `359` wide inside Copy, so it extends 17px past the 342 Copy box but ends at screen-local `x=383` inside the 390 viewport; tablet/narrow layouts must preserve containment without clipping or horizontal overflow.
- Copy color tokens: section label uses `text/accent` (`155:10`); line 1 uses `text/primary` (`155:7`); line 2 uses `text/accent` (`155:10`); dot uses `accent/default` (`155:13`). Because copy is pinned Night in Day frames, these resolve to Night values (`#C8FF2E`, `#EEF3FF`, `#C8FF2E`). **VERIFIED.**

| Role | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Section label | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase | Readex Pro Medium `12/1.5` | same as EN Desktop | same as AR Desktop |
| Heading | Unbounded Medium `31/1.16`, tracking `-1%` | Readex Pro SemiBold `30/1.46` | Unbounded Medium `22/1.24`, tracking `-0.5%` | Readex Pro SemiBold `20/1.5` |

**DERIVED:** The desktop gate heading uses a verified 31px Unbounded override rather than the DS H2 36px token; mobile uses the DS Mobile H2 size. The AR desktop heading matches DS AR H2; AR mobile uses a 20px Readex Pro SemiBold size matching DS AR Mobile H2 size but with `1.5` line-height. Verify intent against the centralized typography tokens at implementation; do not silently substitute the 36px H2.

## 3. Access pass shell — VERIFIED

### 3.1 Component sets and variants

| Component set | Sign in | Create account | Access granted |
| --- | --- | --- | --- |
| `C2 / Access pass / EN Desktop` `191:20224` | `191:19959` (`560×552`) | `191:20057` (`560×750`) | `191:20155` (`560×396`) |
| `C2 / Access pass / AR Desktop` `191:20874` | `191:20613` (`560×562`) | `191:20711` (`560×762`) | `191:20809` (`560×403`) |
| `C2 / Access pass / EN Mobile` `191:20474` | `191:20364` (`342×503`) | `191:20388` (`342×695`) | `191:20412` (`342×373`) |
| `C2 / Access pass / AR Mobile` `191:21124` | `191:21014` (`342×514`) | `191:21038` (`342×710`) | `191:21062` (`342×381`) |

**VERIFIED:** Mobile Final UI instances are stretched to the full `390` width, keeping internal content inset `18`; the component masters are `342` wide (prototype wrapper card width). Desktop Final UI instances keep the master `560` width.

### 3.2 Desktop pass shell

- Root vertical auto layout; border `1px border/strong`; clips content.
- Sign In / Create Account: radius `28`; fill `bg/surface`; stroke `1px border/strong`; drop shadow offset `(0, 30)`, radius `90`, color `#000000` at `50%` alpha, spread `0`.
- `Tabs wrap` at pass-local `(1, 1)`, width `558`; height `73` EN / `76` AR; inside it `Tabs` at wrap-local `(28, 24)`, width `502`, height `49` EN / `52` AR; pill container padding `4`, gap `4`, radius `999`, `1px border/strong`; two equal tab children `244` wide, height `39` EN / `42` AR at Tabs-local x `5` and `253`. EN physical order: Sign in left, Create account right. AR physical order: Create account left (`x=5`), Sign in right (`x=253`).
- Active tab fill `accent/default` (`155:13`), text `accent/on` (`155:15`); inactive tab transparent fill, text `text/muted` (`155:8`). Tab label typography: EN Space Grotesk Bold `15/1.0`; AR Readex Pro SemiBold `15/1.2`.
- `Form` starts at pass-local `y=74` EN / `77` AR, width `558`, vertical layout, padding `28` all around, gap `20`. Form-local child coordinates below (add Form origin for pass-local positions):

| State / locale | Welcome | Fields (x=28) | Hint / Forgot | Submit button | Footer links | Pass height |
| --- | --- | --- | --- | --- | --- | ---: |
| EN Sign in | `y=28 164×65` | Email `y=113`, Password `y=212`, both `502×79` | Forgot `y=311 502×22` | `y=353 502×54` | `y=427 502×22` | 552 |
| EN Create | `y=28 407×65` | Full name `y=113`, Email `y=212`, Password `y=311`, Confirm `y=452`, all `502×79` | Hint `y=410 502×22` | `y=551 502×54` | `y=625 502×22` | 750 |
| AR Sign in | `y=28 202×68`, x=328 | Email `y=116`, Password `y=216`, both `502×80` | Forgot `y=316 502×23` | `y=359 502×54` | `y=433 502×23` | 562 |
| AR Create | `y=28 168×68`, x=362 | Full name `y=116`, Email `y=216`, Password `y=316`, Confirm `y=459`, all `502×80` | Hint `y=416 502×23` | `y=559 502×54` | `y=633 502×23` | 762 |

**VERIFIED.**

### 3.3 Mobile pass shell

- Root: width `390` (final UI), radius `22`, fill `bg/surface`, stroke `1px border/strong`, clips content, no drop shadow. Internal coordinates below are pass-local; content inset `18`.
- `Tabs wrap` at pass-local `(1, 1)`: `388×65` EN / `68` AR; padding top `18`, inline `18`, bottom `0`; inside it `Tabs` at wrap-local `(18, 18)`: `352×47` EN / `352×50` AR; padding `4`, gap `4`, `1px border/strong`, radius `999`. Tab children `169` wide, height `37` EN / `40` AR, at Tabs-local x `5` and `178`. EN physical order: Sign in left, Create account right. AR physical order: Create account left (`x=5`), Sign in right (`x=178`). Active/inactive styling matches desktop.
- `Form` starts at pass-local `y=66` EN / `69` AR, width `388`, vertical layout, padding `18` all around, gap `18`. Form-local children:

| State / locale | Welcome | Fields (x=18) | Hint / Forgot | Submit button | Footer links | Pass height |
| --- | --- | --- | --- | --- | --- | ---: |
| EN Sign in | `y=18 129×54` | Email `y=90`, Password `y=187`, both `352×79` | Forgot `y=284 352×22` | `y=324 352×54` | `y=396 352×22` | 503 |
| EN Create | `y=18 298×52` | Full name `y=88`, Email `y=185`, Password `y=282`, Confirm `y=419`, all `352×79` | Hint `y=379 352×22` | `y=516 352×54` | `y=588 352×22` | 695 |
| AR Sign in | `y=18 169×58`, x=201 | Email `y=94`, Password `y=192`, both `352×80` | Forgot `y=290 352×23` | `y=331 352×54` | `y=403 352×23` | 514 |
| AR Create | `y=18 140×58`, x=230 | Full name `y=94`, Email `y=192`, Password `y=290`, Confirm `y=429`, all `352×80` | Hint `y=388 352×23` | `y=527 352×54` | `y=599 352×23` | 710 |

**VERIFIED.** Header/Welcome frames are split into eyebrow and title text nodes; fields and links are laid out in the Form's vertical flow. `Footer links` is a horizontal `SPACE_BETWEEN` row: EN help left / accent switch right; AR help physically right / accent switch physically left (the RTL mirror of EN).

## 4. Pass content, typography, and field details — VERIFIED

### 4.1 Text content

| Role | EN | AR |
| --- | --- | --- |
| Tabs (Sign in state) | `Sign in` (active), `Create account` | `تسجيل الدخول` (active, physical right), `إنشاء حساب` (physical left) |
| Tabs (Create state) | `Sign in`, `Create account` (active) | `تسجيل الدخول` (physical right), `إنشاء حساب` (active, physical left) |
| Sign In eyebrow | `WELCOME BACK` | `مرحبًا بعودتك` |
| Sign In title | `SIGN IN` | `تسجيل الدخول` |
| Sign In fields | `Email address` / `you@example.com`; `Password` / `Enter your password` | `البريد الإلكتروني` / `you@example.com`; `كلمة المرور` / `أدخل كلمة المرور` |
| Sign In link | `Forgot password?` | `نسيت كلمة المرور؟` |
| Sign In button | `Sign in` + right arrow | `تسجيل الدخول` + left arrow |
| Sign In footer help / switch | `Need help? Contact us` / `Create account` | `تحتاج مساعدة؟ تواصل معنا` / `إنشاء حساب` |
| Create eyebrow | `JOIN THE ACADEMY` | `انضم إلى الأكاديمية` |
| Create title | `CREATE ACCOUNT` | `إنشاء حساب` |
| Create fields | `Full name` / `Your full name`; `Email address` / `you@example.com`; `Password` / `Enter your password`; `Confirm password` / `Re-enter your password` | `الاسم الكامل` / `اسمك الكامل`; `البريد الإلكتروني` / `you@example.com`; `كلمة المرور` / `أدخل كلمة المرور`; `تأكيد كلمة المرور` / `أعد إدخال كلمة المرور` |
| Create hint | `Use at least 8 characters.` | `استخدم 8 أحرف على الأقل.` |
| Create button | `Create account` + right arrow | `إنشاء حساب` + left arrow |
| Create footer help / switch | `Need help? Contact us` / `Sign in` | `تحتاج مساعدة؟ تواصل معنا` / `تسجيل الدخول` |
| Access granted eyebrow | `ACCESS GRANTED` | `تم التحقق` |
| Access granted heading | `WELCOME BACK` | `مرحبًا بعودتك` |
| Access granted sentence | `Gate 09 is open — enjoy your session.` | `البوابة 09 مفتوحة — استمتع بحصتك.` |

**VERIFIED.** All source strings above preserve exact spelling and punctuation; AR strings include the diacritics shown (e.g. `مرحبًا`, `تدرّب`, `انمُ`) and the em dash `—` in the Access granted sentence.

### 4.2 Pass typography

| Role | EN Desktop | EN Mobile | AR Desktop | AR Mobile |
| --- | --- | --- | --- | --- |
| Eyebrow | JetBrains Mono Medium `12/1.4`, `8%`, uppercase, `text/accent` | same | Readex Pro Medium `12/1.5`, `text/accent` | same |
| Title (Sign in / Create) | Unbounded Medium `36/1.16`, `-1%`, `text/primary` | Unbounded SemiBold `28/1.18`, `-0.8%` for Sign in; `26/1.18`, `-0.8%` for Create | Readex Pro SemiBold `30/1.46`, `text/primary` | Readex Pro SemiBold `25/1.45`, `text/primary` |
| Tab labels | Space Grotesk Bold `15/1.0` | same | Readex Pro SemiBold `15/1.2` | same |
| Field labels | JetBrains Mono Medium `12/1.4`, `8%`, uppercase, `text/muted` | same | Readex Pro Medium `12/1.5`, `text/muted` | same |
| Field values/placeholders | Space Grotesk Regular `16/1.6` | same | Readex Pro Regular `15/1.8` | same |
| Forgot / hint / footer | Space Grotesk Regular `14/1.55` | same | Readex Pro Regular `13/1.75` | same |
| Submit label | Space Grotesk Bold `15/1.0` | same | Readex Pro SemiBold `15/1.2` | same |
| Access granted eyebrow | JetBrains Mono Medium `12/1.4`, `8%`, uppercase, `text/accent`, centered | same | Readex Pro Medium `12/1.5`, `text/accent`, centered | same |
| Access granted heading | Unbounded Medium `36/1.16`, `-1%`, `text/primary`, centered | Unbounded SemiBold `28/1.18`, `-0.8%`, centered | Readex Pro SemiBold `30/1.46`, centered | Readex Pro SemiBold `25/1.45`, centered |
| Access granted sentence | Space Grotesk Regular `16/1.6`, `text/muted`, centered | same | Readex Pro Regular `15/1.8`, `text/muted`, centered | same |

**VERIFIED.** Eyebrows/titles are split into separate text nodes inside `Welcome` (desktop `y=0` eyebrow and `y=23`/`24` title; mobile `y=0` eyebrow and `y=21`/`22` title). Links and hints use accent for actionable switch/forgot text and muted for help/hint text: `Forgot password?` and the footer `Switch link` use `text/accent`; `Need help? Contact us` and `Hint` use `text/muted`. `Forgot password?` and `Hint` are direct text children of `Form`, not inside fields. **VERIFIED.**

### 4.3 Fields

- Component sets: `C2 / Field` `159:81` (EN, `420×79`) and `C2 / Field AR` `159:106` (AR, `420×80`). Variants: Text Default `159:59`, Text Focus `159:63`, Password Default `159:67`, Password Focus `159:74`; AR Text Default `159:84`, Text Focus `159:88`, Password Default `159:92`, Password Focus `159:99`. No error, disabled, success, typing, autofill, or blur variants exist. **VERIFIED.**
- Structure: vertical auto layout gap `8`; label above; `Box` height `54`, radius `12`, fill `bg/surface` (`155:4`), stroke `1px border/default` (`155:11`). Box horizontal auto layout padding-inline `16`, gap `12`, vertically centered. Default value text `text/muted`; focus value text `text/primary`. Focus: box stroke `1.5px accent/default` (`155:13`), plus drop shadow offset `(0,0)`, radius `0`, spread `4`, color `#C7FF2E` at `18%` alpha (`#C7FF2E2E`). **VERIFIED.**
- Values/placeholders: EN left-aligned; AR right-aligned. Password fields include an `Eye` instance `20×20` from icon `159:12` inside the password `Box`: EN eye at Box-local `(465,17)` desktop / `(315,17)` mobile (physical right); AR eye at Box-local `(17,17)` desktop and mobile (physical left). Eye vector strokes bind to `text/muted` (`155:8`), `1.5px`; no show/hide state exists. **VERIFIED.**
- Final UI field geometry: desktop width `502`, mobile width `352` (component masters are `420`; prototype mobile `304`). Value nodes sit inside the `Box`: EN non-password value at `(17,14)` width `468` desktop / `318` mobile; EN password value at `(17,14)` width `436` desktop / `286` mobile. AR non-password value at `(17,13.5)` width `468` desktop / `318` mobile, right-aligned; AR password value at `(49,13.5)` width `436` desktop / `286` mobile, right-aligned, shifted after the left-side Eye. Labels sit above boxes; AR labels and Welcome frame are right-anchored inside the Form. **VERIFIED.**
- Prototype: clicking any field runs `CHANGE_TO` to its matching Focus variant (`159:63`/`159:74` EN; `159:88`/`159:99` AR), Smart Animate `0.25s`, `cubic-bezier(0.22,1,0.36,1)`, `resetScrollPosition: true`. Focus variants have no reactions; there is no blur, typing simulation, eye reaction, or validation. **VERIFIED reaction records; DERIVED:** multiple fields may remain visually focused because each instance independently switches and no reset/blur exists.

### 4.4 Submit button

- All submit buttons are instances of the primary button component: EN `159:15`, AR `159:37` from `C2 / Button` `159:33` / `C2 / Button AR` `159:55`. Full form width (`502` desktop, `352` mobile final; `304` prototype mobile); height `54`; pill radius `999`; fill `accent/default` (`155:13`); label and arrow stroke `accent/on` (`155:15`); horizontal layout centered with padding-inline `26`, gap `12`. EN arrow points right; AR arrow points left and precedes the label physically. Arrow vector node is `15×14`, stroke width `1.8`, round caps/joins; EN export `dd0e776832f1cee4.svg`, AR export `150d78fad9129035.svg`. **VERIFIED.**
- Design-system primary hover variants exist (`159:18` EN / `159:40` AR): fill `accent/hover` (`155:14`), glow drop shadow offset `(0,8)`, radius `28`, spread `0`, color fixed `#C7FF2E` (`rgb(199,255,46)`) at `35%` alpha, gap `16`. No hover/pressed interaction is recorded in the sign-in prototype and no disabled/loading state exists in the pass. **VERIFIED** for the DS component; pass hover application is an open item.
- **Source naming defect:** every submit instance is named `Button / Sign in` in Figma, including the Create account state whose visible label is `Create account` / `إنشاء حساب`. Do not infer action behavior or accessible naming from the Figma layer name. **VERIFIED.**

### 4.5 Links, hint, and footer

- `Forgot password?` / `نسيت كلمة المرور؟`: direct text node at full Form content width (`502` desktop, `304` prototype mobile / `352` final mobile), `text/accent`, no reaction. EN source `textAlign RIGHT` places the link at the physical right edge of the full-width row in LTR. **Source defect:** AR source node `368:48239` / `368:48241` uses `textAlign LEFT` on the full-width row; per the permanent RTL invariant this would render Arabic copy left-aligned and must be corrected to physical right / `text-align: start`, not copied. **VERIFIED source metadata; OWNER/PROJECT INVARIANT resolution.**
- `Hint` (Create state): direct text node full Form width, `text/muted`, no reaction; EN left-aligned, AR source `textAlign RIGHT` (right-aligned). **VERIFIED.**
- `Footer links`: horizontal full-width `SPACE_BETWEEN`; help text (`Need help? Contact us` / `تحتاج مساعدة؟ تواصل معنا`) is muted, the switch text (`Create account` / `Sign in`; AR `إنشاء حساب` / `تسجيل الدخول`) is accent. The switch text node carries the `ON_CLICK` `CHANGE_TO` reaction to the opposite state (see §6.1); footer help has no recorded reaction. EN help left / switch right; AR help physical right / switch physical left, with each Arabic text aligned right within its own box. **VERIFIED.**
- AR footer mirror keeps the EN two-endpoint row structure mirrored for RTL; the switch occupies the physical-left endpoint and help the physical-right endpoint, with right-aligned Arabic inside each box. Do not move the switch to the right edge or copy EN physical positions; verify each text box's physical alignment during implementation.

## 5. Access granted state — VERIFIED

- Component variants: EN Desktop `191:20155` `560×396`; AR Desktop `191:20809` `560×403`; EN Mobile `191:20412` `342×373`; AR Mobile `191:21062` `342×381`. Same `bg/surface`, `1px border/strong`, radius `28` desktop / `22` mobile, desktop drop shadow as Sign In; mobile no shadow.
- Layer structure: `Tabs wrap` at `(1,1)` with **opacity `0.35`** over the entire tabs row; `Tabs` remain visible with **Sign in** still the active pill in every locale/viewport (including after Create account submit). No form fields, links, hint, or footer remain. **VERIFIED.**
- `Check` frame: `88×88`, radius `44`, fill `accent/default` (`155:13`), drop shadow offset `(0,0)`, radius `40`, spread `6`, color fixed `#C7FF2E` (`rgb(199,255,46)`) alpha `0.45`. Inside it is original check vector `32×23` at local `(28, 32.5)`, stroke `accent/on` (`155:15`), stroke weight `4`, round cap/join; export `70e4ac43361d8388.svg`. **VERIFIED.**
- `Form` layout (desktop padding `48` top / `28` inline / `40` bottom, gap `20`, align center; mobile padding `48` / `18` / `40`, gap `18`, align center):
  - EN Desktop: Form `(1,74) 558×321`; Check `y=48`, eyebrow `y=156` (`17` high), heading `y=193` (`42`), sentence `y=255` (`26`).
  - AR Desktop: Form `(1,77) 558×325`; Check `y=48`, eyebrow `y=156` (`18`), heading `y=194` (`44`), sentence `y=258` (`27`).
  - EN Mobile: Form `(1,66) 340×306`; Check local `(126,48)`, eyebrow `y=154` (`17`), heading `y=189` (`33`), sentence `y=240` (`26`).
  - AR Mobile: Form `(1,69) 340×311`; Check local `(126,48)`, eyebrow `y=154` (`18`), heading `y=190` (`36`), sentence `y=244` (`27`).
  - Check, eyebrow, heading, and sentence are horizontally centered within Form; all text nodes use `CENTER`. **VERIFIED.**
- Prototype: Access granted root has `AFTER_TIMEOUT` trigger `3s` → `CHANGE_TO` the corresponding Sign In variant with Smart Animate `0.6s`, `cubic-bezier(0.22,1,0.36,1)`, `resetScrollPosition: true`. It has no clickable return, close, sign-out, or continue control. **VERIFIED.**
- No Final UI Access granted frame exists; the only references are component variants and prototype states. Applying the component to the Final UI mobile full-bleed pass width is **DERIVED/UNVERIFIED** visually; desktop remains 560 wide. Day-mode Access granted styling is token-derived only (**UNVERIFIED** as a rendered static frame).

## 6. Prototype behavior and motion — VERIFIED

### 6.1 Pass interactions

| Trigger | Action | Destination | Transition |
| --- | --- | --- | --- |
| Click inactive tab (`Tab / Create account` or `Tab / Sign in`) | `CHANGE_TO` opposite pass variant, same locale/viewport | Sign In ↔ Create Account component variant | Smart Animate `0.5s`, `cubic-bezier(0.22,1,0.36,1)`, `resetScrollPosition: true` |
| Click footer `Switch link` | `CHANGE_TO` opposite pass variant | Sign In ↔ Create Account component variant | Same Smart Animate `0.5s` |
| Click field | `CHANGE_TO` focus variant of that field (`159:63`/`159:74` EN; `159:88`/`159:99` AR) | Field Focus variant | Smart Animate `0.25s`, same curve, `resetScrollPosition: true` |
| Click submit button (`Button / Sign in` layer; label `Sign in` or `Create account`) | `CHANGE_TO` Access granted variant for that locale/viewport | Access granted component | Smart Animate `0.9s`, same curve, `resetScrollPosition: true` |
| Access granted `AFTER_TIMEOUT` | `CHANGE_TO` Sign In variant | Sign In component | Timeout `3s`; Smart Animate `0.6s`, same curve, `resetScrollPosition: true` |

**VERIFIED.** All four locale/viewport pass sets carry the same reaction graph with their own target component IDs; e.g. EN Desktop Sign In `191:19959` → Create `191:20057` → Access granted `191:20155` → after 3s `191:19959`; EN Mobile `191:20364` → `191:20388` → `191:20412` → `191:20364`; AR Desktop `191:20613` → `191:20711` → `191:20809` → `191:20613`; AR Mobile `191:21014` → `191:21038` → `191:21062` → `191:21014`. Submit actions work without validation and from any state; a Create Account submit reaches the same Access granted state, not a distinct create-success state. **DERIVED:** because the transitions are component `CHANGE_TO` actions inside the fixed prototype screen frames, the prototype does not navigate to a separate URL or screen; the host screen frame stays in place while the pass variant changes.

### 6.2 Ambient gate scene loop

- Prototype embeds `Image / scene-gate` as an instance of the ambient component set `C2 / Ambient / 964b1daa`: Desktop set `206:27951` (`620×1064` variants), Mobile set `206:27981` (`390×488` variants). Final UI static frames instead use a plain image-filled `Rectangle` with the same image hash and `FILL` mode, with no ambient component and no radial glow layers; its crop follows the static rectangle bounds (`620×gate height` desktop, `(0,-60) 390×488` mobile).
- Variants: `Phase=A` Desktop `206:27943` / Mobile `206:27973`; `Phase=B` Desktop `206:27947` / Mobile `206:27977`.
- Both phases auto-advance after `AFTER_TIMEOUT 0.05s` to the other phase using `CHANGE_TO`, Smart Animate `3.4s`, Figma easing `EASE_IN_AND_OUT`, `resetScrollPosition: true`. The loop is a continuous ping-pong `A → B → A` (no easing custom cubic-bezier specified). **VERIFIED.**
- `Photo` uses the same image hash `964b1daa...`:
  - Desktop: A at `(-10.2, -8.64) 632.4×1085.28`; B at `(-15.7, -43.24) 663.4×1138.48`.
  - Mobile: A at `(-7.9, -2.88) 397.8×497.76`; B at `(-7.65, -23.08) 417.3×522.16`.
- `Floodlight glow` radial ellipse (`SCREEN` blend):
  - Desktop A at `(-139.5, -122.76) 558×334.8`, stops `#FFFFEB1A` at 0, `#D9FF6609` at 0.45, `#FFFFFF00` at 1; Desktop B at `(201.5, -122.76)` same size, stops `#FFFFEB33` / `#D9FF6612` / `#FFFFFF00`.
  - Mobile A at `(-87.75, -77.22) 351×210.6` with A stops; Mobile B at `(126.75, -77.22)` with B stops.
- `Pitch glow` radial ellipse (`SCREEN` blend):
  - Desktop A at `(155, 766.08) 496×266`, stops `#FFFFEB0F` / `#D9FF6605` / `#FFFFFF00`; Desktop B at `(-31, 766.08)` same size, stops `#FFFFEB1F` / `#D9FF660B` / `#FFFFFF00`.
  - Mobile A at `(97.5, 351.36) 312×122` with A stops; Mobile B at `(-19.5, 351.36)` with B stops.
- All glows have gradient transform `[[1,0,0],[0,1,0]]`, `SCREEN` blend, no effects. Prototype scene placement: mobile gate embeds the ambient component at `(0,-60) 390×488`; desktop gate embeds it at `(0,0) 620×1064`. Final UI gates use static image rectangles at `(0,0) 620×gate height` desktop (`880`/`1052`/`1064`) and `(0,-60) 390×488` mobile. **VERIFIED.**
- **Motion scope:** no separate scroll-entry reveal animation is recorded for this gate; the recorded ambient motion is a scene loop. At implementation, any section entrance/reveal must still follow the project rule (trigger on scroll reach, once per visit, honor reduced-motion); the ambient loop should not auto-start while offscreen. Rendering approach (CSS transforms/crossfade vs asset sequence) is an implementation decision; reduced-motion fallback should preserve the static Final UI scene crop (same image/source framing without the loop). **DERIVED / OWNER DECISION before implementation.**

### 6.3 No-op controls and interaction gaps

- `Forgot password?`, `Need help? Contact us`, the eye icon, hint text, labels, and tab container have no ON_CLICK, hover, or other reaction on any inspected pass variant. Access granted has no reaction except its timed auto-return. **VERIFIED.**
- No prototype state exists for validation errors, disabled/loading submit, password visibility toggle, forgot-password flow, contact/help destination, account creation success, or backend authentication. **UNVERIFIED / OWNER DECISION.**

## 7. Theme, tokens, and original assets

Night and Day Final UI frames share the same gate/pass geometry and internal coordinates. Theme behavior is token/mode based; hardcoded generated fallback literals must not replace centralized tokens.

| Token | Night | Day | Usage |
| --- | --- | --- | --- |
| `bg/page` (`155:3`) | `#060A12` | `#EEF2F6` | gate background fill |
| `bg/surface` (`155:4`) | `#0C1322` | `#FFFFFF` | pass shell and field box |
| `text/primary` (`155:7`) | `#EEF3FF` | `#0A1220` | pass titles, heading line 1 (Night-pinned), field focus value |
| `text/muted` (`155:8`) | `#8B97AE` | `#556175` | labels, placeholders/default values, hint, help, eye stroke, Access granted sentence |
| `text/accent` (`155:10`) | `#C8FF2E` | `#3E7A00` | eyebrow, gate label, heading line 2 (Night-pinned), links/switch |
| `border/default` (`155:11`) | `#1C2740` | `#D3DBE5` | default field box stroke |
| `border/strong` (`155:12`) | `#2C3A58` | `#B3BFCE` | pass shell and Tabs container stroke |
| `accent/default` (`155:13`) | `#C8FF2E` | `#C8FF2E` | active tab, submit button, dot, focus stroke, gate HUD, Check circle |
| `accent/hover` (`155:14`) | `#DAFF6B` | `#B6F01A` | DS primary button hover only (not shown in pass prototype) |
| `accent/on` (`155:15`) | `#060A12` | `#060A12` | button label/arrow, active tab text, check vector |

**Theme behavior — VERIFIED:**
- Desktop Day gate frame resolves Day (`155:1`); its scene/overlay artwork is fixed, while `Copy` and `HUD ticks` are explicitly pinned to Night mode (`155:0`). The desktop Day pass resolves Day (`155:1`), so shell/fields/text/borders use Day tokens; eye exports differ for Day.
- Mobile Day gate frame is explicitly pinned to Night mode (`155:0`); the mobile Day pass instance resolves Day (`155:1`).
- Night frames resolve Night (`155:0`). `Copy` and scene overlays keep `#060A12`/accent colors on top of the dark scene regardless of page theme.
- Desktop pass shadow color is fixed black `#000000` at 50% alpha. The field focus ring, DS primary hover glow, and Check glow use the fixed literal color `#C7FF2E` (`rgb(199,255,46)`, slightly different from `accent/default` `#C8FF2E`): focus ring spread/blur `0 0 0 4px` at 18% alpha, hover glow at 35% alpha, Check glow at 45% alpha. **VERIFIED.**
- Day-mode visual rendering of Access granted is **UNVERIFIED** (no Day frame); token bindings derive Day surfaces/text. Live theme parity was not manually tested.

### Original assets (export identifiers are source references, not runtime URLs; nothing was downloaded or modified)

| Asset | Export identifier / source node | Placement and notes |
| --- | --- | --- |
| Gate scene image | `3f15be197a746c0b.png`; image hash `964b1daa7e2c1f28447a2d01fd021fac3a3789c2`; Final UI scene nodes `175:1371`, `176:3365`, `199:46520`, `199:47112`, `182:1178`, `182:4682`, `199:47704`, `199:47988`; ambient children `206:27944`, `206:27948`, `206:27974`, `206:27978` | Fixed scene photo; desktop `620×H` cover, mobile `(0,-60) 390×488` cover. Not present locally under `public/assets`. |
| Desktop HUD ticks | `5a9612da1748593f.svg` (`880` high gates); `71dd3892e1f16548.svg` (EN `1052`); `8660d48c9c10109b.svg` (AR `1064`); Final UI nodes `175:1374`, `199:46523`, `176:3368`, `199:47115`; prototype `184:5751`, `184:8549` | Original vector, rectangle inset `(28,28)`, `1.5px` `accent/default` stroke, pinned Night; no mobile HUD. Not present locally. |
| Password eye | Night `88eeb3cc123fbcb1.svg`; Day `39e3d7fe800d7142.svg`; icon component `159:12`; field instances e.g. `I159:71;159:13` | Original eye vectors `16.67×11.67` + `5.33×5.33` at `1.5px` `text/muted` stroke. Existing local `public/assets/figma/concept-2/eye.svg` is mapped to `159:12` but draws both paths with fixed stroke `#EEF3FF`; it does not reproduce the field instance's `text/muted` token binding or Day color. Re-export/theme-bind before reuse; verify geometry. |
| Submit arrow | EN `dd0e776832f1cee4.svg`; AR `150d78fad9129035.svg`; vector nodes e.g. `I191:19884;159:17`, `I191:20538;159:39` | `15×14` vector, `1.8px` `accent/on` stroke, round cap/join. Existing local `arrow-en.svg` / `arrow-ar.svg` are documented from `159:17` / `159:39` and use `16.8×15.8` viewBox paths with `#060A12` stroke; verify export equivalence before reuse. |
| Access granted check | `70e4ac43361d8388.svg`; vectors e.g. `191:20217`, `191:20867`, `191:20470`, `191:21120` | `32×23` stroke `4px` `accent/on`, round cap/join inside the 88px Check circle. Not present locally. |
| Label dot, overlays, gradients, shadow, focus ring | Native Figma shapes/effects; no image asset | Dot `8×8` radius `2`; gradient overlays native; pass border/radius/shadow and field focus ring native. |

## 8. RTL, responsive, and Tablet requirements

- **Arabic direction — VERIFIED structure plus project invariant corrections:**
  - Document `lang="ar"`/`dir="rtl"` from the validated locale; use logical CSS properties for layout mirroring. Do not mirror the scene photograph.
  - Gate copy in AR: label dot is physically right of the text, heading lines are right-aligned and anchored to the right side of the Copy area; keep `text-align: start`/right and full-width containers; preserve the second line's right alignment.
  - Pass AR: `Welcome`/eyebrow/title, field labels, values, hints, and headings use right/start alignment; eye icon is physically left; password value shifts to leave room; submit arrow points left and sits physically left of the label; tabs are mirrored physically (Create account left, Sign in right); footer row mirrors (help physical right, switch physical left). Preserve these while keeping Arabic text right-aligned within each box.
  - **Source defect to correct:** AR `Forgot password?` (`نسيت كلمة المرور؟`) is left-aligned in Figma (`textAlign LEFT` on a full-width row). Implement it at the physical right/start edge, not left; do not copy the Figma alignment. EN `Forgot password?` right alignment is intentional LTR placement.
  - Mixed-direction tokens: isolate `you@example.com`, `09`, `8`, and Latin/number content where needed (`<bdi>` / proper input/string direction) so RTL does not reorder or misalign values. Input direction behavior for email/password is **UNVERIFIED**; preserve native keyboard behavior and accessible semantics.
  - Access granted AR text is centered in the component; this is intentional centered success messaging, not a section-start alignment case.
- **Responsive endpoints:** Desktop uses a 1344-wide gate with scene/copy on the left 620px and a 560-wide pass positioned at gate-local x=`700` (EN) / `720` (AR), vertical positions in §1/§3; mobile uses a 390-wide full-bleed 360px gate stacked above a full-bleed 390px pass (radius 22) with internal 18px inset, no HUD. Do not copy mobile full-bleed geometry to desktop or shrink desktop into mobile.
- **Tablet — engineering adaptation only, no Figma Tablet design exists:** Derive from the verified desktop/mobile endpoints. Use content-driven layout thresholds and fluid widths; preserve at least the 24px mobile copy/page inset on compact layouts (desktop copy sits 64px inside the 1344 gate with a 96px page margin), keep a readable pass width, touch-friendly 54px fields/buttons, and avoid horizontal overflow or clipped Arabic copy. A reasonable derived strategy is to keep the stacked hero→pass flow on narrower tablets and transition to a two-column dark-scene/pass composition when width supports a 560px pass beside the scene; exact breakpoint and arrangement are **UNVERIFIED / OWNER DECISION** before implementation. Never claim Tablet was verified in Figma.
- **Interaction/responsive behavior:** preserve semantic form elements, real labels, keyboard focus, visible focus ring, real button/link semantics, and native RTL/LTR behavior; the prototype's click-only Focus simulation is not a substitute for native input focus/blur. Reduced-motion must retain a static scene crop.

## 9. Open items and owner decisions

These do not block recording research; resolve affected items before implementation.

1. **Visual layout reference — OWNER DECISION (resolved during research):** Final UI frame geometry is the visual target. Differences resolved: desktop Sign In gate is `880` tall with CTA at `y=880` in Final UI vs `1064` in the Prototype host; mobile Final UI pass is full-bleed `390` wide with `18` content inset vs prototype `342`-wide card inset `24` in a `390` wrapper. Use the Prototype for interactions/states. Access granted has no Final UI frame; adapting its component to the Final UI mobile full-bleed width is **DERIVED/UNVERIFIED** and should be visually reviewed when approved.
2. **Access granted auto-return and success state:** prototype auto-returns from Access granted to Sign In after `3s` with a `0.6s` Smart Animate and has no exit control. Confirm whether production should use this timed reset or require explicit continue/return behavior. Also confirm post-submit authentication/account-creation behavior, validation, and error states; none are specified in Figma. **OWNER DECISION.**
3. **Create Account success copy mismatch:** Create Account submit reuses Access granted with `WELCOME BACK` / `مرحبًا بعودتك` and “Gate 09 is open — enjoy your session.”, which reads as a Sign In success message after account creation. Decide whether to keep the shared state or author distinct Create Account success copy. **OWNER DECISION.**
4. **No-op links and password eye:** `Forgot password?`, `Need help? Contact us`, and eye icon have no verified reaction or destination; no password show/hide state exists. Decide whether implementation should link/route these, implement visibility toggle, or render them as non-functional presentation controls. **OWNER DECISION.**
5. **Form states and focus:** no error, disabled, loading, success, typing, or blur variants exist; prototype focus does not model exclusive focus or blur, and clicking fields independently can leave multiple highlighted. Implement real inputs with native focus/blur/keyboard semantics using the verified tokens; confirm validation rules, error copy, and submit loading/disabled behavior with the owner. **OWNER DECISION / UNVERIFIED.**
6. **Button state naming:** submit button layer is named `Button / Sign in` even in Create account; use action-specific semantic names in implementation. DS primary hover exists (`159:18`/`159:40`) but no pass prototype hover reaction; confirm applying the approved DS button hover treatment to pass buttons. **DERIVED / OWNER DECISION.**
7. **Arabic alignment defect:** correct AR `Forgot password?` from source `textAlign LEFT` to physical right/start under the project RTL invariant. Preserve Arabic right alignment in gate copy, Welcome, labels, values, hint, and footer help; keep the AR footer switch mirrored to physical left. Verify Arabic element bounding boxes at every breakpoint during implementation. **PROJECT INVARIANT.**
8. **Asset provenance/local mismatch:** no local gate scene, desktop HUD, Access granted check, or theme-specific eye assets exist yet. Local `eye.svg` uses fixed `#EEF3FF`, while field instances bind eye strokes to `text/muted` (`#8B97AE` Night, `#556175` Day); arrow assets should be verified byte/geometry equivalent before reuse. Export originals or theme-bind exact assets at implementation; never draw replacement icons or reuse mismatched local files silently. **VERIFIED mismatch; implementation blocker for exact icons.**
9. **Ambient loop rendering and reduced motion:** prototype specifies a continuous 3.4s A↔B Smart Animate loop; Final UI static frames show only a plain image-filled scene rectangle (no ambient component or glow overlays). Decide implementation rendering method and reduced-motion static behavior; do not start offscreen and follow the project's scroll-entry/reveal rule. **DERIVED / OWNER DECISION.**
10. **Global chrome and Back:** CTA, Footer, Zone Rail, HUD top, Back, mobile Top bar, Scoreboard nav, and page transition push are shared layout/interaction concerns documented in existing research; the gate research does not redefine them. Prototype Back uses `GO_BACK`; no-history fallback, focus restoration, and exact scroll behavior remain as previously documented. **UNVERIFIED / OWNER DECISION outside this section.**
11. **Theme execution:** Day Access granted is token-derived only and not visually verified; centralize tokens and respect Night default/localStorage theme decision from the design-system research. **UNVERIFIED visual parity; do not hardcode Night hex values into pass components.**

## Completion

EN/AR Desktop/Mobile Sign In and Create Account `The gate` composition, shared gate scene/overlays/HUD/copy, access pass shell, fields, links, button, Access granted state, prototype interactions, ambient loop, theme behavior, assets, source defects, and owner decisions are documented. Owner approved one research file for both states and selected Final UI geometry as the visual target. Research only: no application or Figma changes, no assets downloaded, and no build, lint, tests, browser, or manual UI checks run.
