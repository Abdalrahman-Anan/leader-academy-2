# Concept 2 Contact — Press room — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This reference covers the Contact page's **Press room** section: introductory copy, registration-style contact form, three contact channels, and social icons. Despite the layer name, this is a contact/enquiry section, not a news or press archive. No application implementation is authorized by this document.

- **Source:** Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI `153:4`, Mobile Final UI `153:5`, Prototype `153:7`, and the section's shared field/button/icon dependencies on Design System `153:3`.
- **VERIFIED** — directly read from metadata, design context/screenshots, or prototype interaction records.
- **DERIVED** — interpretation or calculation from verified facts.
- **UNVERIFIED** — not determined by inspected evidence.
- **OWNER DECISION** — unresolved product/design requirement to settle before the affected implementation.
- **Tablet:** no Tablet Figma design exists. Tablet layout is an engineering adaptation, never Figma-verified.
- Measurements below are pixels relative to the stated parent. Source font/color literals describe Figma evidence; implementation must consume centralized tokens. Existing authoritative references are `implementation-specs/00-design-system.md` and `research/CONCEPT-2-PROTOTYPE-MAP.md`.

### Source frames and placement — VERIFIED

| Locale / viewport | Prototype Contact screen | Prototype section instance | Night Final UI screen → section | Day Final UI screen → section |
| --- | --- | --- | --- | --- |
| EN Desktop | `184:5536`, `1440×2233` | `198:31215`, `(96,0) 1344×928` | `175:1069` → `175:1070`, same section placement/size | `183:5208` → `183:5209`, same |
| AR Desktop | `184:8334`, `1440×2125` | `199:27787`, `(0,0) 1344×814` | `176:3056`, `1440×2243` → `176:3057`, `(0,0) 1344×932` | `183:6697` → `183:6698`, same as Night Final UI |
| EN Mobile | `184:13080`, `390×3215` | `199:31743`, `(0,0) 390×1307` | `182:966` → `182:967`, same section placement/size | `183:8428` → `183:8429`, same |
| AR Mobile | `184:15292`, `390×3191` | `199:35623`, `(0,0) 390×1286` | `182:4440` → `182:4441`, same section placement/size | `183:10061` → `183:10062`, same |

- Section order is Press room → shared Final whistle CTA → Footer. The shared CTA/Footer are outside this research scope; existing references are `research/layout-cta.md` and `research/layout-footer.md`.
- Prototype CTA begins at `y=928` EN Desktop, `814` AR Desktop, `1307` EN Mobile, `1286` AR Mobile. The AR Desktop prototype/Final UI height conflict is recorded in §8; it is not silently resolved here.
- Desktop global rail occupies the other `96px`: physical left in EN, physical right in AR. Mobile top bar and scoreboard navigation are global siblings, not children of this section. The section's top padding accommodates the header composition.

## 1. Structure and layout — VERIFIED

### 1.1 Desktop

Root is a two-column row, `gap:56`, top-aligned, `padding-block:150px 110px`, `padding-inline:64px`, width `1344`. Its surface is the page background; no scene photo, pitch artwork, scrim, hero ticks, or enclosing section card is present.

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Copy column | `(64,150) 560×630`; column `gap:26`, starts at physical left | `(720,150) 560×554`; column `gap:26`, right-aligned at physical right |
| Registration card | `(680,150) 600×668` | `(64,150) 600×672`; physical mirror of EN |
| Section label | `(0,0) 99×17` inside Copy | `(501,0) 59×18` inside Copy |
| Heading | `(0,43) 560×114`, two lines `START YOUR` / `JOURNEY` | `(0,44) 560×60`, one line `ابدأ رحلتك`, right-aligned |
| Supporting copy | `(0,183) 560×60`, two lines | `(0,130) 560×31`, one line |
| Channels group | `(0,269) 560×291`; column `gap:12` | `(0,187) 560×297`; column `gap:12` |
| Channel cards | `560×89`, starts `y=0,101,202` inside group | `560×91`, starts `y=0,103,206` |
| Social row | `(0,586) 206×44` inside Copy | `(354,510) 206×44` inside Copy, right-anchored |

Key Night nodes: EN Copy `175:1071`, label `175:1072`, title `175:1075`, body `175:1076`, channels `175:1077`, Social `175:1096`, card `175:1111`. AR Copy `176:3058`, label `176:3059`, title `176:3062`, body `176:3063`, channels `176:3064`, Social `176:3083`, card `176:3092`.

Shared channel shells: `bg/surface`, `1px border/default`, radius `18`, `padding:18`, row `gap:16`, vertically centered. EN icon is physically left at `x=19`, text starts `x=83`; AR icon is physically right at `x=493`, with the text block ending at `x=477`. Icon tile `48×48`; internal glyph `22×22` at `(13,13)`. Text column `gap:4`; labels muted, values primary. The exported desktop phone tile confirms radius `14`, accent fill at `22%` opacity, and accent icon stroke; retain the original supplied artwork rather than recreating it.

Section label: `8×8` accent dot, radius `2`, text gap `10`. EN dot is physically left; AR dot is physically right. Social shells: four `44×44` circles, radius `22`, `1px border/strong`, centered `18×18` original icons, row `gap:10`. No social-card fill or shadow is specified.

### 1.2 Mobile

Root is a single column, `gap:16`, `padding-block:136px 24px`, `padding-inline:24px`; content width `342`. Order is **label → heading → supporting copy → form → phone → email → location → social**. Unlike Desktop, channels/social follow the form rather than remaining beside it.

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Label | `(24,136) 99×17`, `182:968` | `(307,136) 59×18`, `182:4442`, right-anchored |
| Heading | `(24,169) 342×68`, `182:971`, two lines | `(24,170) 342×34`, `182:4445`, one line; source font defect (§8) |
| Body | `(24,253) 342×52`, `182:972`, two lines | `(24,220) 342×54`, `182:4446`, two lines, right-aligned |
| Form card | `(24,321) 342×614`, `182:973` | `(24,290) 342×618`, `182:4447` |
| Phone | `(24,951) 342×80`, `182:1012` | `(24,924) 342×82`, `182:4468` |
| Email | `(24,1047) 342×80`, `182:1018` | `(24,1022) 342×82`, `182:4474` |
| Location | `(24,1143) 342×80`, `182:1024` | `(24,1120) 342×82`, `182:4480` |
| Social | `(24,1239) 206×44`, `182:1030` | `(160,1218) 206×44`, `182:4486`, right-anchored |

Mobile channel shells use radius `16`, `padding:16`, row `gap:14`, text column `gap:3`. Icon tile `44×44`, glyph `20×20` at `(12,12)`. EN tiles start at local `x=17`, text at `x=75`. AR tiles start at `x=281`, text ends at `x=267`; location text is `(49,17) 218×48`. Social circle/icon sizes and `10px` gaps are unchanged from Desktop.

### 1.3 Registration card anatomy

| Element | Desktop | Mobile |
| --- | --- | --- |
| Card | `600` wide; `bg/surface`, `1px border/strong`, radius `28`, clipped contents; shadow `0 30px 80px 0 #00000066` | `342` wide; same fill/border, radius `22`, clipped contents; **no card shadow** in inspected mobile context |
| Header | inner `598×70`, at card `(1,1)`; `bg/raised`, `px:28 py:18`, row `justify-between` | inner `340×58`, at `(1,1)`; `px:18 py:14` |
| Logo group | gap `12`; white badge `34×34`, radius `17`; logo image `24×24` at `(5,5)` | gap `10`; white badge `30×30`, radius `15`; logo image `22×22` at `(4,4)` |
| Header arrangement | EN logo + registration label left, `LA · CARD` right; AR logo + Arabic registration label right, card marker left | same mirrored arrangement |
| Progress wrapper | `(1,71) 598×20`; `pt:16`, `px:28`, row `gap:6` | `(1,59) 340×18`; `pt:14`, `px:18`, row `gap:6` |
| Progress bars | four `131×4`, radius `2`, local x `28,165,302,439` | four `71.5×4`, radius `2`, local x `18,95.5,173,250.5` |
| Fields wrapper | `(1,91) 598×576` EN / `598×580` AR; `padding:28`, column `gap:18` | `(1,77) 340×536` EN / `340×540` AR; `padding:18`, column `gap:16` |
| Field width | `542` | `304` |
| Label/input gap | `8` | `8` |
| Single-line input | height `54`, radius `12`, `px:16`, centered vertically, `bg/surface` | same |
| Textarea box | height `132`, radius `12`, `pt:16 px:16`, content at top | height `120`, otherwise same |
| Send button | `542×54`, full field width; `accent/default`, `accent/on`, radius `999`, `px:26`, centered row `gap:12` | `304×54`, otherwise same |

- Default input border: `1px border/default`; placeholder `text/muted`. Focus: `1.5px accent/default`, focused single-line placeholder/value uses `text/primary`, source effect `drop-shadow(0 0 0 #c7ff2e2e)` (zero offset/blur, not evidence for a larger glow ring). Focused textarea keeps muted placeholder and gains the accent border; no matching shadow is present on it. **VERIFIED.**
- Single-line field overall height: EN `79 = 17 + 8 + 54`, AR `80 = 18 + 8 + 54`. Textarea overall height: Desktop EN `157` / AR `158`; Mobile EN `145` / AR `146`. **VERIFIED / DERIVED.**
- Field y positions inside Fields: Desktop EN `28,125,222,319`, Send `494`; Desktop AR `28,126,224,322`, Send `498`. Mobile EN `18,113,208,303`, Send `464`; Mobile AR `18,114,210,306`, Send `468`. **VERIFIED.**
- EN Send arrow points physically right after the label; AR arrow points physically left before the Arabic label in physical left-to-right order. The logical reading order remains label then directional arrow. Original arrow slot `15×14`; its export includes stroke overhang. **VERIFIED.**

## 2. Visible copy — VERIFIED

The same copy persists through all four form states and both themes. Asterisks are attached to all four field labels. There is no visible consent checkbox, privacy/legal sentence, attachment, select, password, Next/Back control, validation message, or success message inside this section.

| Element | EN | AR |
| --- | --- | --- |
| Section label | `LET'S TALK` | `لنتحدث` |
| Heading | `START YOUR JOURNEY` | `ابدأ رحلتك` |
| Supporting copy | `Tell us what you want to achieve. Our team will help you choose the right path.` | `أخبرنا بما تريد تحقيقه وسيساعدك فريقنا في اختيار الطريق المناسب.` |
| Registration label | `PLAYER REGISTRATION` | `تسجيل لاعب` |
| Card marker | `LA · CARD` | `بطاقة · LA` |
| Full-name label | `FULL NAME*` | `الاسم الكامل*` |
| Full-name placeholder | `Your full name` | `اسمك الكامل` |
| Phone label | `PHONE NUMBER*` | `رقم الهاتف*` |
| Phone placeholder | `+966 5X XXX XXXX` | `+966 5X XXX XXXX` |
| Email label | `EMAIL ADDRESS*` | `البريد الإلكتروني*` |
| Email placeholder | `you@example.com` | `you@example.com` |
| Message label | `HOW CAN WE HELP?*` | `كيف نستطيع مساعدتك؟*` |
| Message placeholder | `Tell us about your goals…` | `أخبرنا عن أهدافك…` |
| Send button | `Send message` | `إرسال الرسالة` |
| Phone channel label/value | `PHONE` / `+966 57 360 9846` | `الهاتف` / `+966 57 360 9846` |
| Email channel label/value | `EMAIL` / `info@anansky.net` | `البريد الإلكتروني` / `info@anansky.net` |
| Location channel label/value | `LOCATION` / `Riyadh, Saudi Arabia` | `الموقع` / `الرياض، المملكة العربية السعودية` |

Social icons have no visible text captions: Facebook, Instagram, YouTube, TikTok. Accessible control names and backend field schemas are not supplied by Figma. The ellipses in message placeholders are the single character `…`; preserve the source spelling and punctuation.

## 3. Typography and token mapping — VERIFIED

| Element | EN Desktop | AR Desktop | Mobile differences |
| --- | --- | --- | --- |
| Label | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase; `text/accent` | Readex Pro Medium `12/1.5`, zero tracking; `text/accent` | unchanged |
| Heading | Unbounded SemiBold `52/1.1`, source tracking `-1.5%`; `text/primary` | Readex Pro SemiBold `42/1.42`, zero tracking; `text/primary` | EN Unbounded SemiBold `30/1.12`, tracking `-1%`; AR incorrectly assigns that same Unbounded style |
| Supporting copy | Space Grotesk Regular `19/1.6`, `text/muted` | Readex Pro Regular `17/1.8`, `text/muted` | EN `16/1.6`; AR `15/1.8` |
| Channel label | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, muted | Readex Pro Medium `12/1.5`, muted | unchanged |
| Channel value | Space Grotesk Regular `19/1.6`, primary | Readex Pro Regular `17/1.8`, primary | EN `16/1.6`; AR `15/1.8` |
| Card header text | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase | Readex Pro Medium `12/1.5`, zero tracking | EN `11/1.4`, `8%`; AR incorrectly assigns JetBrains Mono Medium `11/1.4`, `8%`, uppercase to both Arabic strings |
| Field label | JetBrains Mono Medium `12/1.4`, tracking `8%`, uppercase, muted | Readex Pro Medium `12/1.5`, muted | unchanged |
| Input/textarea copy | Space Grotesk Regular `16/1.6` | Readex Pro Regular `15/1.8` | unchanged |
| Send button | Space Grotesk Bold `15/1`, `accent/on` | Readex Pro SemiBold `15/1.2`, `accent/on` | unchanged |

- Arabic Readex Pro contexts use `HEXP 0`, zero letter-spacing, right alignment. **VERIFIED.**
- Match existing families and semantic body/label/button/H1 tokens in `src/styles/theme.css`. Section-specific mobile `30/1.12` EN display and `11px` header text are captured overrides, not a reason to change the global typography scale. **DERIVED.**
- Figma's heading node reports percentage tracking (`-1.5%`), while the authoritative DS H1 spec records `-1.5px`. Preserve this distinction in implementation planning; percentage source tracking at `52px` corresponds to `-0.78px`, not `-1.5px`. Which convention to use for pixel fidelity is unresolved (§8).
- Card registration title is `text/primary`; card marker `text/muted`; progress active bars `accent/default`, inactive bars `border/strong`. Other surface/border/text mappings are specified in §1. No new brand palette is introduced.

## 4. Form states and prototype interactions — VERIFIED

### 4.1 State families and destinations

The component called “Registration card” includes the **whole section** in each variant, not just the card. All four fields remain visible in every state. These are focus/progress variants, not four separate form pages.

| Locale / viewport | Prototype component board | Step 1: name | Step 2: phone | Step 3: email | Step 4: message |
| --- | --- | --- | --- | --- | --- |
| EN Desktop | `198:31214` | `198:30907` | `198:30980` | `198:31059` | `198:31138` |
| AR Desktop | `199:27786` | `199:27503` | `199:27570` | `199:27643` | `199:27716` |
| EN Mobile | `199:31742` | `199:31467` | `199:31532` | `199:31603` | `199:31674` |
| AR Mobile | `199:35622` | `199:35347` | `199:35412` | `199:35483` | `199:35554` |

Desktop variant widths `1344`, heights EN `928` / AR `814`; Mobile widths `390`, heights EN `1307` / AR `1286`. The AR Desktop variant height repeats the prototype defect.

| State | Focused field | Accent progress bars | Other differences |
| --- | --- | --- | --- |
| Step 1 (screen initial instance) | Full name | Step 1 only | Other inputs/default textarea use muted placeholders |
| Step 2 | Phone | Steps 1–2 | Name returns to default styling |
| Step 3 | Email | Steps 1–3 | Name/phone default |
| Step 4 | Message | Steps 1–4 | All single-line fields default; textarea accent border, placeholder remains muted |

- EN bars advance physical left→right; AR physical right→left. Physical left→right bar names are `1,2,3,4` EN and `4,3,2,1` AR.
- Clicking any **non-current** field changes to its corresponding whole-section Step variant using `CHANGE_TO`, **Smart Animate `0.45s`, easing `cubic-bezier(0.22,1,0.36,1)`**. The same mapping exists in all four locale/viewport boards. There are three field-click records plus one inherited Send hover record per variant (`16` occurrences per board); the initial on-screen instance exposes `4` occurrences.
- Initial field trigger nodes: EN Desktop phone `198:30956`, email `198:30957`, message `198:30958`; AR Desktop `199:27518`, `199:27519`, `199:27520`; EN Mobile `199:31487`, `199:31488`, `199:31489`; AR Mobile `199:35367`, `199:35368`, `199:35369`. Full-name returns from other states target the Step 1 node in the table.
- **DERIVED:** cumulative bars represent the selected field's index, not verified completion/validation. Clicking backwards returns to that lower-index variant; nothing in the prototype requires earlier fields to be filled.
- **UNVERIFIED:** actual typing, saved input values, keyboard Tab/focus-to-state synchronization, blur behavior, autofocus/browser keyboard on entry, and whether progress persists after blur. Initial focus-like styling is not proof that the page should automatically move browser focus or open a mobile keyboard.

### 4.2 Send button

- Initial Send nodes: EN Desktop `198:30962`, AR Desktop `199:27524`, EN Mobile `199:31493`, AR Mobile `199:35373`.
- In all variants, `ON_HOVER → CHANGE_TO` shared Primary/Hover component: EN `159:18`, AR `159:40`; **Smart Animate `0.25s`, easing `cubic-bezier(0.22,1,0.36,1)`**. Mobile records include this same hover action; no mobile-specific tap/pressed action is recorded.
- Shared hover style: `accent/hover`, icon gap `16` instead of `12`, shadow `0 8px 14px #c7ff2e59`; height `54`, padding-inline `26`, pill radius retained. Shared intrinsic default/hover widths are EN `164/168`, AR `130/134`; section instances override width to the full field width. These intrinsic component samples use generic `Get Started` / `ابدأ الآن` copy, **not replacement Contact button copy**.
- No `ON_CLICK`, submission destination, success state, loading state, disabled state, error state, redirect, or external request is recorded for Send. The component provides visual hover only; this is not evidence of a working registration or message-delivery service.

### 4.3 Channels, social, and section motion

- No click/navigation/URL interactions are recorded on the three channel cards or four social circles in the inspected section variants/instances. Telephone/mail/maps/social destinations are **UNVERIFIED**; do not infer a specific map URL, account handle, or destination screen from icon appearance.
- No Press room `Hidden/Shown` pair, timed reveal, hover reveal, section-entry trigger, drag action, or page-navigation action is present in the inspected section's prototype records. Only Step 1–4 field selection and button hover are evidenced.
- The design-system motion board says forms must not move while being read. Project rules require any approved section entrance reveal to occur once on scroll arrival and honor reduced motion; they do not supply a Press room-specific duration or hidden pose. Keep those missing details explicitly unresolved rather than borrowing another section's reveal.

## 5. Original assets and provenance — VERIFIED

Export filenames below are **temporary Figma asset identifiers**, not independently calculated checksums or durable runtime URLs. No assets were downloaded or changed during this research. Desktop and Mobile icon tiles have distinct original exports; Day exports also differ from Night. Do not stretch a `48px` tile to substitute for the `44px` original.

| Asset | Night export identifier | Day export identifier | Source node / geometry |
| --- | --- | --- | --- |
| Phone tile, Desktop | `68b968e0390cb819.svg` | `161ccfa31554fd31.svg` | EN Night `175:1079`, glyph `175:1366`; Day `183:5218`/`183:5219`; AR Day `183:6731`/`183:6732`; `48×48` tile, `22×22` glyph |
| Email tile, Desktop | `b4adf38c2bcedb97.svg` | `39f725d9cf01b6e6.svg` | EN `175:1085`; Day `183:5224`/`183:5225`; AR Day `183:6737`/`183:6738`; same sizes |
| Location tile, Desktop | `3f051aa7dc3c3508.svg` | `b1901c9b20f7b882.svg` | EN `175:1091`; Day `183:5230`/`183:5231`; AR Day `183:6743`/`183:6744`; same sizes |
| Phone tile, Mobile | `3e7d88e806419623.svg` | `3ac423c1f1fe0ce1.svg` | EN Night `182:1013`/`182:1014`; Day `183:8457`/`183:8458`; AR Night `182:4469`/`182:4470`, Day `183:10093`/`183:10094`; `44×44` tile, `20×20` glyph |
| Email tile, Mobile | `d55e6757c50c8b5f.svg` | `8648bf4535ef972b.svg` | EN Night `182:1019`/`182:1020`; Day `183:8463`/`183:8464`; AR Day `183:10099`/`183:10100`; same sizes |
| Location tile, Mobile | `29b90f6b43f67b95.svg` | `a0d24e5c10fd2391.svg` | EN Night `182:1025`/`182:1026`; Day `183:8469`/`183:8470`; AR Day `183:10105`/`183:10106`; same sizes |
| Logo image | `0b4f7206c8f16a93.png` | same | EN Desktop `175:1115`; AR Desktop `176:3096`; EN Mobile `182:977`; AR Mobile `182:4451`; image slot `24×24` Desktop / `22×22` Mobile |
| EN Send arrow | `dd0e776832f1cee4.svg` | same | shared `159:17`, hover `159:20`; section example `I175:1143;159:17`; slot `15×14` |
| AR Send arrow | `150d78fad9129035.svg` | same | shared `159:39`, hover `159:42`; section example `I176:3112;159:39`; slot `15×14` |
| Facebook | `63ad450005f26738.svg` | `ceb7ea97806ff8c2.svg` | shared `159:2`, `18×18`; EN section shell `175:1097`, AR `176:3084` |
| Instagram | `8138c1821364afcc.svg` | `57281a61f976900b.svg` | shared `159:4`, `18×18`; EN shell `175:1100`, AR `176:3086` |
| YouTube | `55f13451fde9ad02.svg` | `375725ea3b70e301.svg` | shared `159:8`, `18×18`; EN shell `175:1105`, AR `176:3088` |
| TikTok | `639ff68feb979a34.svg` | `e4d3cd98d63adadc.svg` | shared `159:10`, `18×18`; EN shell `175:1108`, AR `176:3090` |

- Existing local shared files listed in `docs/design-system-assets.md` and confirmed present: `public/assets/figma/concept-2/{logo.png,arrow-en.svg,arrow-ar.svg,facebook.svg,instagram.svg,youtube.svg,tiktok.svg}`. Their recorded source roles match shared dependencies; exact byte/export identity and Day-theme handling must be checked when implementing. No Contact tile mapping is currently recorded there.
- No photography, background illustration, or new logo is needed. Label dot/progress bars/circle shells are native geometric nodes, distinct from original exported glyph artwork.
- A temporary export prefix belongs to its own design-context response. A filename from one response may return `404` when combined with another response's prefix; reacquire that node's complete asset manifest when implementation is authorized.

## 6. Night and Day themes — VERIFIED captures

Night and Day Final UI sections have matching layout, dimensions, order, and copy for each locale/viewport, including the mobile Arabic font defects. Theme differences are token-resolved surfaces, text, borders, and original icon exports. Both Desktop themes retain the `#00000066` card shadow; Mobile has no corresponding card shadow.

| Token | Night | Day |
| --- | --- | --- |
| `bg/page` | `#060A12` | `#EEF2F6` |
| `bg/surface` | `#0C1322` | `#FFFFFF` |
| `bg/raised` | `#121B2E` | `#E4EAF1` |
| `text/primary` | `#EEF3FF` | `#0A1220` |
| `text/muted` | `#8B97AE` | `#556175` |
| `text/accent` | `#C8FF2E` | `#3E7A00` |
| `border/default` | `#1C2740` | `#D3DBE5` |
| `border/strong` | `#2C3A58` | `#B3BFCE` |
| `accent/default` / `accent/on` | `#C8FF2E` / `#060A12` | same |
| `accent/hover` | `#DAFF6B` | `#B6F01A` |

The logo badge stays white; social glyphs switch from light Night to dark Day artwork. Channel glyph/tile exports also switch by theme. These static frames do not establish a section-local theme control or live theme-transition behavior. Shared theme behavior remains governed by project decisions; no new theme setting is introduced here.

## 7. Responsive and RTL behavior

### Verified endpoints

- Desktop is Copy/channels/social beside the card, with `560 + 56 + 600 = 1216` content width and `64px` inline insets. Mobile is a `342px` column with form preceding channels, `24px` insets, `16px` outer gaps, and smaller card/icon geometry. **VERIFIED / DERIVED.**
- AR Desktop places Copy physically right and form physically left. AR Mobile retains the same vertical order as EN, with label, headline, body, labels/placeholders, channel text, and Social row right-anchored. **VERIFIED.**
- AR label dot and channel icons are physically right; progress starts physically right. Social physical left→right order is EN **Facebook / Instagram / YouTube / TikTok**, AR **TikTok / YouTube / Instagram / Facebook**; Arabic logical order from the right remains Facebook first. **VERIFIED.**
- Arabic card header puts logo and `تسجيل لاعب` at physical right, card marker at physical left. Send arrow reverses direction and side. Non-directional brand/social/channel icons retain their original artwork rather than being arbitrarily mirrored. **VERIFIED / DERIVED.**
- Implement Arabic text with `dir="rtl"`, full available text-container width, and `text-align:start`; translate the source's physical `items-end` into correct logical RTL alignment. In a column under RTL, `align-items:flex-start` is physical right. Do not copy physical Figma alignment classes literally into an RTL flex context. Phone/email/Latin fragments need appropriate LTR isolation while their Arabic text groups remain at the right edge. **Project requirement / DERIVED.**
- Source widths and heights are endpoints, not verified CSS breakpoints or fixed responsive heights. The Arabic mobile location is a long, non-wrapping source line; narrower layouts must avoid overflow through appropriate wrapping without moving its Arabic start edge left. **DERIVED.**

### Tablet adaptation — engineering, not Figma-verified

No Tablet frame or breakpoint specification exists. Use fluid widths and content-driven breakpoints. A two-column treatment is viable only when the form and copy remain readable; at narrower tablet widths, adapt to the verified mobile content order with a comfortably bounded form width rather than shrinking the desktop's `600px` card indiscriminately. Scale insets/gaps/type within the verified endpoint styles, preserve mirrored Arabic composition, and let content determine section height. These are engineering recommendations, not approved additional Figma designs.

## 8. Open items and owner decisions

Research can be completed with the following uncertainties documented. No proposed correction below has been approved by this document; ask the owner with the built-in question tool before making the affected implementation decision.

1. **AR Desktop height conflict — OWNER DECISION.** Prototype instance `199:27787` and all four variants are `814px` high; card starts at `y=150` with height `672`, ending at `822` (an `8px` overflow) while the following CTA starts at `814`. Final UI Night `176:3057` / Day `183:6698` use `932 = 150 + 672 + 110`, preserving the stated bottom padding. Recommend using the Final UI content-driven height while preserving verified prototype interactions; approval is needed because geometry conflicts with the primary prototype reference.
2. **AR Mobile font defects — OWNER DECISION.** Heading Night `182:4445`, Day `183:10066`, prototype `199:35351` assigns **Unbounded SemiBold `30/1.12`, tracking `-1%`** to Arabic. Card labels Night `182:4452` / `182:4453`, Day `183:10072` / `183:10070`, prototype `199:35357` / `199:35355` assign **JetBrains Mono Medium `11/1.4`, tracking `8%`** to Arabic. These English families do not supply the intended Arabic typography; browser fallback is not an approved exact font. Recommend Readex Pro, consistent with the dedicated Arabic system, but exact heading/header size, line-height, tracking and resulting vertical geometry require confirmation.
3. **Submission contract — UNVERIFIED / OWNER DECISION.** No Send click action or backend behavior exists in inspected evidence. Confirm whether this is a contact enquiry or player-registration submission, delivery endpoint/recipient, validation rules, required-field handling, loading/success/error copy and presentation, and post-submit behavior before a functional implementation. The visible asterisks alone do not specify validation messages or a complete workflow.
4. **Contact destinations/content — UNVERIFIED / OWNER DECISION.** `info@anansky.net`, the phone number, and Riyadh copy are verified source strings, not confirmation that they are production contact data. Obtain approved external social URLs and a location/maps destination if these cards are to be links. No section-local navigation destination is recorded; do not substitute the global Stadium Map route without approval.
5. **Focus/progress lifecycle — UNVERIFIED / OWNER DECISION.** Prototype verifies click-based focus styling and cumulative index bars only. Confirm initial visual state versus actual autofocus, blur styling, keyboard-focus synchronization, and whether bars represent field position or intended validated completion. Preserve real semantic inputs/textarea and native keyboard behavior; generated prototype field buttons are not implementation semantics.
6. **Heading tracking discrepancy — OWNER DECISION.** Desktop EN node context records `-1.5%`; the centralized DS spec describes `-1.5px`. Confirm section-node tracking versus the existing global H1 token rather than silently treating them as equivalent.
7. **Entrance motion — UNVERIFIED / OWNER DECISION if requested for implementation.** No hidden pose, reveal trigger, delay, or timing is recorded for Press room. Follow the project scroll-once/reduced-motion rules for any approved entrance animation and keep the form stationary during reading; do not infer an automatic load animation from other sections.
8. **Unspecified states — UNVERIFIED.** No pressed, disabled, validation, loading, submitted, or success visual variants are supplied. Live Day-theme interaction parity and mobile touch feedback are not established by static Day captures or inherited hover records.

## 9. Research completion and implementation status

- EN/AR Desktop and Mobile Night/Day frames, all four focus/progress state families, original asset identifiers, and prototype destinations/timings are documented.
- Implementation status: **research complete; section UI and functional submission not implemented by this task**.
- Validation: documentation-only review of source evidence and workspace status; no build, tests, lint, standalone typecheck, browser checks, or manual UI testing run.
- Research blockers: none. The implementation decisions above remain unresolved for owner review.
