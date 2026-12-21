# Concept 2 Home — Membership (Flexible Plans & Tickets) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, states, pricing logic, geometry, motion, and prototype interactions for the Home Membership section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals quoted below are Figma source captures; runtime implementation must consume centralized CSS custom properties/tokens.

### Source frames and component sets

| Locale / viewport | Prototype Home | Membership on Home / final UI | Component set |
| --- | --- | --- | --- |
| EN Desktop | `184:3394` | Prototype instance `193:22830` at `(96, 4248)`, `1344×1261`; final UI `162:2` → `165:77` at `(96, 4298)`, `1344×1261` | `193:22829` — `C2 · EN Desktop · Home · Plans calculator` |
| AR Desktop | `184:6192` | Prototype instance `196:25933` at `(0, 4286)`, `1344×1179` | `196:25932` |
| EN Mobile | `184:11344` | Prototype instance `196:28903` at `(0, 4978)`, `390×900`; final UI `178:2` → `179:12` at `(0, 4978)`, `390×900` | `196:28902` |
| AR Mobile | `184:13545` | Prototype instance `196:31885` at `(0, 4685)`, `390×815` | `196:31884` |

- Each component set contains **12 variants** `Duration=1|3|6|12` × `Players=1|2|3`.
- The Home page default instance displays `Duration=1`, `Players=1`.
- No AR final UI frame was inspected; the AR prototype frames are the reference.

## 1. Section structure and layout — VERIFIED

| Locale / viewport | Section root | Header | Controls | Tickets | Dots |
| --- | --- | --- | --- | --- | --- |
| EN Desktop | `1344×1261`, column flex, gap `48`, padding x `64`, y `120` | `(64,120)`, `1216×254`, `items-end justify-between`; Heading left, Controls right | `388×170`, gap `16`, right side | `(64,422)`, `1216×719`, gap `24`; 3 cards `389/390/389×719` | None |
| AR Desktop | `1344×1179`, column flex, gap `48`, `items-end`, padding x `64`, y `120` | `(64,120)`, `1216×172`; Controls left, Heading right `(local x=656, y=27)`, `560×145` | `297` wide, gap `16`, left side | `(64,340)`, `1216×719`, gap `24`; 3 cards `389/390/389×719` | None |
| EN Mobile | `390×900`, column flex, gap `20`, padding y `56` | `(0,56)`, `390×196`, padding x `24`, gap `14` | Plan duration at `y=272`; Players at `y=364`; full-width segments inside `x=24` | `(0,456)`, `390×360`, row flex gap `14`, `overflow-x-auto overflow-y-clip`, padding x `24`, y `8`; cards `310×344` | `(0,836)`, `100×8` |
| AR Mobile | `390×815`, column flex, gap `20`, `items-end`, padding y `56` | `(0,56)`, `390×109`, padding x `24`; label `(303,0)`, title `(24,32)`, sub `(24,82)` | Plan duration at `y=185`; Players at `y=278`; segments `(24,26)` `342×47` | `(0,371)`, `390×360`, row flex gap `14`, `overflow-x-auto overflow-y-clip`, padding x `24`, y `8`; cards `310×344` | `(290,751)`, `100×8` |

### 1.1 Header content and typography — VERIFIED

| Element | EN Desktop | EN Mobile | AR Desktop | AR Mobile |
| --- | --- | --- | --- | --- |
| Label | Dot `8×8` accent + `MEMBERSHIP`; `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, accent | Same label style | Dot `8×8` accent on right + `العضوية`; `12px` Readex Pro Medium, lh `1.5`, accent | Same label style |
| Title | `FLEXIBLE PLANS FOR EVERY BUDGET`; `52px` Unbounded SemiBold, lh `1.1`, tracking `-1.5%`, primary; width `560` | Same copy; `28px` Unbounded SemiBold, lh `1.18`, tracking `-0.8%`, primary; box `342×99` at local `(24,31)` | `خطط مرنة تناسب ميزانيتك`; `42px` Readex Pro SemiBold, lh `1.42`, primary; box `560×60` | Same AR title; `25px` Readex Pro SemiBold, lh `1.45`, primary; box `342×36` at `(24,32)` |
| Subtitle | `Choose a membership package and start training.`; `19px` Space Grotesk Regular, lh `1.6`, muted | Same copy; `16px` Space Grotesk Regular, lh `1.6`, muted; box `342×52` at `(24,144)` | `اختر باقة العضوية وابدأ التدريب.`; `17px` Readex Pro Regular, lh `1.8`, muted; box `560×31` | Same AR copy; `15px` Readex Pro Regular, lh `1.8`, muted; box `342×27` at `(24,82)` |

### 1.2 Controls — VERIFIED

**Control option copy:**

| Control | EN | AR |
| --- | --- | --- |
| Plan duration label | `Plan duration` | `مدة الباقة` |
| Plan duration options (logical order) | `1 month`, `3 months`, `6 months`, `1 year` | `شهر`, `3 أشهر`, `6 أشهر`, `سنة` |
| Number of players label | `Number of players` | `عدد اللاعبين` |
| Players options (logical order) | `Individual`, `2 siblings`, `3 siblings` | `فردي`, `أخوان`, `3 إخوة` |

**Control geometry and styles:**

- **EN Desktop:** label `12px` JetBrains Mono Medium, lh `1.4`, muted. Plan duration segment `388×52`; number of players segment `321×52`; both border `border/strong`, radius `999`, padding `4`, gap `4`. Options `14px` Space Grotesk Medium, lh `1.55`, padding x `18`, y `10`, radius `999`. Active option `accent/default` + `accent/on`; inactive transparent + `text/muted`. Default active: `1 month`, `Individual`.
- **EN Mobile:** label `12px` JetBrains Mono Medium, lh `1.4`, muted. Both segments `342×47`, border `border/strong`, radius `999`, padding `4`, gap `2`. Options flex-1, padding x `8`, y `9`, radius `999`, `12px` Space Grotesk Regular, lh `1.55`. Default active: `1 month`, `Individual`.
- **AR Desktop:** label `12px` Readex Pro Medium, lh `1.5`, muted, right aligned. Plan duration segment `297×52`; number players `225×52`; border `border/strong`, radius `999`, padding `4`, gap `4`. Options `14px` Space Grotesk Medium, lh `1.55`, padding x `18`, y `10` (Arabic option text is assigned Space Grotesk in Figma). Visual left-to-right order:
  - Duration: `سنة`, `6 أشهر`, `3 أشهر`, `شهر` (active `شهر` at right).
  - Players: `3 إخوة`, `أخوان`, `فردي` (active `فردي` at right).
- **AR Mobile:** labels as above. Segments `342×47` at `(24,26)` within each control; border `border/strong`, radius `999`, padding `4`, gap `2`. Options `12px` Space Grotesk Regular, lh `1.55` (Arabic option text assigned Space Grotesk). Visual left-to-right order:
  - Duration: `سنة` (`x=5`), `6 أشهر` (`x=88.5`), `3 أشهر` (`x=172`), `شهر` active (`x=255.5`).
  - Players: `3 إخوة` (`x=5`), `أخوان` (`x=116.3`), `فردي` active (`x=227.7`).

## 2. Ticket content — VERIFIED

### 2.1 Plan copy

| Element | Basic | Pro | Elite |
| --- | --- | --- | --- |
| EN plan name | `BASIC` | `PRO` | `ELITE` |
| AR plan name | `أساسي` | `احترافي` | `نخبة` |
| EN badge | `LA · PASS` | `LA · PASS` | `LA · PASS` |
| AR badge | `تذكرة · LA` | `تذكرة · LA` | `تذكرة · LA` |
| Pro recommendation chip | — | EN `Recommended`; AR `موصى بها` | — |
| Default EN price | `⃁ 199` | `⃁ 399` | `⃁ 699` |
| Default AR price | `199 ⃁` | `399 ⃁` | `699 ⃁` |
| EN description | `Start a regular training routine with club access and basic support.` | `Train with a varied plan and enhanced guidance for faster progress.` | `A comprehensive performance package including personalized training.` |
| AR description | `ابدأ روتينًا تدريبيًا منتظمًا مع دخول النادي والدعم الأساسي.` | `تدرّب بخطة متنوعة وإرشاد أكثر للوصول إلى تقدم أسرع.` | **Source defect:** `تشمل لاعبًا واحدًا` (duplicates the player-included chip; English description not translated) |
| CTA | EN `Get Started`; AR `ابدأ الآن` | Same | Same |

### 2.2 EN features

- **Basic**
  - Access to pitch facilities and fitness area during designated hours.
  - Attendance at group skill training sessions (2 times a week).
  - Basic training kit (shirt and shorts).
  - Initial physical assessment upon registration.
- **Pro**
  - Unlimited access to club facilities and training pitches.
  - Attendance at intensive group training sessions (4 times a week).
  - Specialized technical skills, tactical, and fitness sessions.
  - Two complete training kits + official club sports bag.
  - Bimonthly progress evaluations.
- **Elite**
  - 1-on-1 personal training sessions with a certified coach.
  - Priority pitch booking and full access to all open/advanced classes.
  - Full official club kit + smart water bottle and branded towel.
  - Personalized nutrition coaching with a sports nutritionist.
  - Recovery sessions, physical therapy, and sports massage.

### 2.3 AR features

- **أساسي (Basic)**
  - `دخول النادي واستخدام ملاعب التدريب ومرافق اللياقة البدنية في الأوقات المحددة.`
  - `حضور حصص التدريب الجماعي وتطوير المهارات (مرتان أسبوعيًا).`
  - `طقم تدريب أساسي (قميص وشورت).`
  - `تقييم بدني مبدئي عند التسجيل.`
- **احترافي (Pro)**
  - `دخول غير محدود لمرافق النادي وملاعب التدريب.`
  - `حضور حصص التدريب الجماعي المكثّف (4 مرات أسبوعيًا).`
  - `جلسات تخصصية في المهارات الفنية والتكتيك واللياقة البدنية.`
  - `طقمان تدريبيان كاملان + حقيبة النادي الرياضية الرسمية.`
  - `تقييم للتقدم كل شهرين.`
- **نخبة (Elite)**
  - `حصص تدريبية فردية ومخصّصة مع مدرب معتمد.`
  - `أولوية حجز الملاعب والوصول الكامل لجميع الحصص المفتوحة والمتقدمة.`
  - `الطقم الرسمي الكامل للنادي + زجاجة مياه ذكية ومنشفة رياضية.`
  - `استشارات تغذية مخصّصة مع أخصائي تغذية رياضية.`
  - `جلسات استشفاء وعلاج طبيعي ومساج رياضي.`

## 3. Ticket geometry and styling

### 3.1 Shared ticket structure — VERIFIED

Each ticket has:

1. **Stub** containing plan top row, price row, formula, and description.
2. **Perforation** strip with a horizontal line and two circular notches clipped by the card edge.
3. **Features** region with section label, feature rows, and bottom-anchored meta chips + full-width CTA.

Ticket shell has `overflow-clip`. Pro is the emphasized card: `bg/raised`, `1.5px` border `accent/default`, accent glow shadow `0px 20px 60px 0px #c7ff2e29` (Desktop; mobile shadow not reported). Basic and Elite use `bg/surface` and `1px` (desktop) / default (mobile) `border/default`.

### 3.2 EN Desktop tickets — VERIFIED

- Tickets row `(64,422)`, `1216×719`, gap `24`. Cards: Basic `389×719`, Pro `390×719`, Elite `389×719`, radius `24`. Left-to-right order: Basic, Pro, Elite.
- **Stub:** padding x `28`, top `28`, bottom `24`, gap `14`.
  - Plan name `22px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, primary.
  - Badge `LA · PASS`, `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, muted.
  - Pro chip `Recommended`, `115×33`, accent bg, `accent/on`, radius `8`, padding x `12`, y `7`, `12px` JetBrains Mono Medium.
  - Price row height `48`: currency glyph `⃁` (U+20C1) in `48px` Roboto Bold, primary, `fontVariationSettings: '"wdth" 100'`; amount in `48px` Unbounded Medium, primary, tracking `-1%`; `total` label `14px` Space Grotesk Regular, lh `1.55`, muted.
  - Formula `12px` Roboto Bold, lh `1.55`, accent.
  - Description `14px` Space Grotesk Regular, lh `1.55`, muted.
- **Perforation:** height `24`; `1px` line at `x=20`, width `349`; `24×24` notches at `x=-12` and `x=377` (relative inner card width, half-clipped by shell).
- **Features:** padding x `28`, gap `12`; label `FEATURES`, `12px` JetBrains Mono Medium, tracking `8%`, muted; feature rows gap `10`; check `20×20`, bg `accent/glow`, radius `10`, `✓` `12px` accent; text `14px` Space Grotesk Regular, lh `1.55`, primary.
- **Bottom:** `justify-end`, gap `12`; Meta chips gap `8`, border `border/strong`, radius `8`, padding x `12`, y `7`, `12px` JetBrains Mono Medium, primary. Default chips: `1-month plan`, `1 player included`. Button full width `54` high, radius `999`, `15px` Space Grotesk Bold + arrow `15×14`. Basic/Elite: secondary `1.5px` border `border/strong`, primary text. Pro: `accent/default` bg, `accent/on`.
- Bottom group is anchored inside Features; heights vary with content, with no desktop clipping reported.

### 3.3 AR Desktop tickets — VERIFIED

- Tickets `(64,340)`, `1216×719`, gap `24`; left-to-right card order mirrors EN: Elite `(0)`, Pro `(413)`, Basic `(827)`, widths `389/390/389×719`; right aligned.
- **Stub:** padding x `28`, top `28`, bottom `24`, gap `14`, right aligned.
  - Plan name `20px` Readex Pro Medium, lh `1.5`, primary.
  - Badge `تذكرة · LA`, `12px` Readex Pro Medium, muted.
  - Pro chip `موصى بها`, `80×34`; accent bg, `accent/on`; radius `8`, `12px` Readex Pro Medium.
  - Price row right aligned: amount + currency glyph in `48px` Roboto Bold, primary, tracking `-1%` (both numerals and `⃁` use Roboto Bold in AR captures); label `إجمالي`, `13px` Readex Pro Regular, lh `1.75`, muted.
  - Formula `14px` Roboto Bold, accent. Default: `{price} ⃁ × شهر × لاعب واحد`.
  - Description `13px` Readex Pro Regular, lh `1.75`, muted, right aligned. **Elite uses defect copy** `تشمل لاعبًا واحدًا`.
- **Perforation:** height `24`, mirrored notches/line.
- **Features:** right aligned; label `المزايا`, `12px` Readex Pro Medium, lh `1.5`, muted; check `20×20` bg `accent/glow` radius `10` with accent `✓`; feature text `13px` Readex Pro Regular, lh `1.75`, primary.
- **Bottom:** Meta `227×34`, chips `116×34` and `103×34` (border `border/strong`, radius `8`, padding x `12`, y `7`, `12px` Readex Pro Medium, primary), default labels `باقة لمدة شهر` and `تشمل لاعبًا واحدًا`. Full-width button `331×54`, `ابدأ الآن`, `15px` Readex Pro SemiBold, lh `1.2`; Basic/Elite secondary border/primary text; Pro accent bg/on.

### 3.4 EN Mobile tickets — VERIFIED

- Tickets scroller `(0,456)`, `390×360`, gap `14`, `overflow-x-auto overflow-y-clip`, padding x `24`, y `8`. Cards `310×344`, radius `22`, `overflow-clip`. Visible left-to-right positions in inspected default: Pro at `x=24`, Basic at `x=348`, Elite at `x=672`.
- **Stub:** padding top `22`, x `22`, bottom `18`, gap `10`.
  - Plan name `22px` Unbounded Medium, lh `1.3`, tracking `-0.5%`.
  - Badge and Pro chip as desktop style (`Recommended` `115×33`).
  - Price height `38`: `38px` Roboto Bold glyph `⃁`; `38px` Unbounded Medium amount; `total` label `14px` Space Grotesk Regular, muted.
  - Formula `12px` Roboto Bold, accent.
  - Description `14px` Space Grotesk Regular, lh `1.55`, muted.
- **Perforation:** height `20`; line at `x=20`, width `270`; `20×20` notches at `x=-10` and `x=300` (on the ~`307`-wide inner Pro card).
- **Features:** padding x `22`, top `14`, bottom `22`, gap `10`; `FEATURES` `12px` JetBrains Mono Medium, tracking `8%`, muted; checks `18×18`, radius `9`, bg `accent/glow`, `✓` `10px` accent; feature text `13px` Space Grotesk Regular, lh `1.55`, primary.
- **Bottom:** chips same border/padding/radius, `12px` JetBrains Mono Medium, primary; default `1-month plan`, `1 player included`. Full-width button `54` high, radius `999`, `15px` Space Grotesk Bold; Basic/Elite secondary; Pro accent.
- **Verified mobile clipping conflict:** card shell is fixed at `344` high and `overflow-clip`, while Stub (`~200–222` high including Pro `204`), Perforation `20`, and Features (`~100–142` high) leave only `~100–142` for all rows + meta + button. Captured Pro metadata places four `40`-high feature rows at `y=41, 91, 141, 191` inside a `117`-high Features region, with Bottom around `y=271`, far beyond Features and past the `344` card clip. Basic (4 features) and Elite (5 features) have the same conflict. See open items.

### 3.5 AR Mobile tickets — VERIFIED

- Tickets scroller `(0,371)`, `390×360`, gap `14`, `overflow-x-auto overflow-y-clip`, padding x `24`, y `8`. Cards `310×344`, radius `22`, `overflow-clip`, right aligned. Captured initial x positions: Elite `(-592,8)`, Basic `(-268,8)`, Pro `(56,8)` — Pro is the visible card.
- **Stub:** padding top `22`, x `22`, bottom `18`, gap `10`, `items-end`, right aligned.
  - Plan name `20px` Readex Pro Medium, lh `1.5`.
  - Badge `تذكرة · LA`, `12px` Readex Pro Medium, muted; Pro chip `موصى بها`, `12px` Readex Pro Medium, accent/on.
  - Price height `38`: `38px` Roboto Bold, primary, right aligned (`699 ⃁` / `399 ⃁` / `199 ⃁`); `إجمالي` `13px` Readex Pro Regular, lh `1.75`, muted.
  - Formula `12px` Roboto Bold, accent.
  - Description `13px` Readex Pro Regular, lh `1.75`, muted, right aligned. Elite still uses defect copy `تشمل لاعبًا واحدًا`.
- **Perforation:** height `20`, mirrored; `20×20` notches (captured right notch at `x=-12`, left notch around `297–298` relative inner width).
- **Features:** padding x `22`, top `14`, bottom `22`, gap `10`, right aligned; label `المزايا`, `12px` Readex Pro Medium, lh `1.5`, muted; checks `18×18`, radius `9`, bg `accent/glow`, `✓` `10px` JetBrains Mono Medium accent; **feature text is assigned `Space Grotesk Regular`, `13px`, lh `1.55`, primary** in AR Mobile Figma (source font inconsistency vs AR Desktop `Readex Pro Regular`).
- **Bottom:** Meta `225×34`, chips `116×34` and `103×34`, border `border/strong`, radius `8`, padding x `12`, y `7`, `12px` Readex Pro Medium, primary; labels `باقة لمدة شهر` and `تشمل لاعبًا واحدًا`. Full-width `54`-high button `ابدأ الآن`, `15px` Readex Pro SemiBold, lh `1.2`; Basic/Elite primary text secondary border; Pro accent bg/on.
- **Mobile clipping conflict applies here too.**

### 3.6 Mobile dots — VERIFIED

- **EN Mobile:** Dots frame `(0,836)`, `100×8`; child rectangles: active bar `24×8` at `x=24`, dot `8×8` at `x=54`, dot `8×8` at `x=68`. Active bar aligns with the leading/left card edge (`x=24`) and represents Pro / logical first position.
- **AR Mobile:** Dots frame `(290,751)`, `100×8`; child rectangles: dot `8×8` at `x=24`, dot `8×8` at `x=38`, active bar `24×8` at `x=52`. Visually the active bar is rightmost (logical first in RTL) and its right edge lands at `x=366`, aligned to the right content inset `24`.
- No `ON_CLICK` interaction records exist on either dots group or its rectangles.

## 4. Pricing, formulas, and notification chips — VERIFIED

### 4.1 Currency and display rules

- Currency is the Saudi Riyal symbol `⃁` (U+20C1).
- **EN:** symbol precedes amount (`⃁ 199`); glyph uses Roboto Bold, amount uses Unbounded Medium (desktop `48px`, mobile `38px`).
- **AR:** amount precedes symbol (`199 ⃁`); both glyph and amount render in Roboto Bold in the inspected AR Desktop/Mobile contexts (desktop `48px`, mobile `38px`).
- **Formula always displays the unit/base price, not the computed total:** `{unit price} × duration × players`.
- Total price = `unit price × duration months × number of players` (DERIVED rule; verified against sampled combined variants below).

### 4.2 Default values

| Plan | Unit/base price | Default formula EN | Default formula AR | Default chips EN | Default chips AR |
| --- | ---: | --- | --- | --- | --- |
| Basic | `199` | `⃁ 199 × 1 month × 1 player` | `199 ⃁ × شهر × لاعب واحد` | `1-month plan`, `1 player included` | `باقة لمدة شهر`, `تشمل لاعبًا واحدًا` |
| Pro | `399` | `⃁ 399 × 1 month × 1 player` | `399 ⃁ × شهر × لاعب واحد` | Same | Same |
| Elite | `699` | `⃁ 699 × 1 month × 1 player` | `699 ⃁ × شهر × لاعب واحد` | Same | Same |

### 4.3 Formula and chip patterns by state — VERIFIED

**Duration labels:**

| Duration state | EN formula segment | EN duration chip | AR formula segment | AR duration chip |
| --- | --- | --- | --- | --- |
| 1 month | `1 month` | `1-month plan` | `شهر` | `باقة لمدة شهر` |
| 3 months | `3 months` | `3-month plan` | `3 أشهر` | `باقة لمدة 3 أشهر` |
| 6 months | `6 months` | `6-month plan` | `6 أشهر` | `باقة لمدة 6 أشهر` |
| 1 year (12 months) | `12 months` | `1-year plan` | `12 شهرًا` | `باقة لمدة سنة` |

**Player labels:**

| Players state | EN formula segment | EN player chip | AR formula segment | AR player chip |
| --- | --- | --- | --- | --- |
| 1 | `1 player` | `1 player included` | `لاعب واحد` | `تشمل لاعبًا واحدًا` |
| 2 | `2 players` | `2 players included` | `لاعبان` | `تشمل لاعبَين` |
| 3 | `3 players` | `3 players included` | `3 لاعبين` | `تشمل 3 لاعبين` |

- Combined states show both chips (for example `3-month plan` + `2 players included`; AR `باقة لمدة 3 أشهر` + `تشمل لاعبَين`).
- Verified combined formula examples:
  - EN 1 month × 2: `⃁ 199 × 1 month × 2 players`.
  - EN 1 month × 3: `⃁ 199 × 1 month × 3 players`.
  - EN 3 months × 2: `⃁ 199 × 3 months × 2 players`.
  - EN 12 months × 3: `⃁ 199 × 12 months × 3 players`.
  - AR 1 month × 2: `199 ⃁ × شهر × لاعبان`.
  - AR 1 month × 3: `199 ⃁ × شهر × 3 لاعبين`.
  - AR 3 months × 2: `199 ⃁ × 3 أشهر × لاعبان`.
  - AR 12 months × 3: `199 ⃁ × 12 شهرًا × 3 لاعبين`.

### 4.4 Total price matrix (currency `⃁` omitted in cells)

Base prices are VERIFIED. Single-axis states are VERIFIED. Sampled combined states (`3 months × 2 players`, `12 months × 3 players`) are VERIFIED across the inspected locale/viewport pairs. Remaining combined cells are **DERIVED** from `unit × months × players` and should be confirmed against each variant or owner-approved pricing logic before production use.

| Duration | Players | Basic | Pro | Elite |
| --- | ---: | ---: | ---: | ---: |
| 1 month | 1 | 199 | 399 | 699 |
| 1 month | 2 | 398 | 798 | 1,398 |
| 1 month | 3 | 597 | 1,197 | 2,097 |
| 3 months | 1 | 597 | 1,197 | 2,097 |
| 3 months | 2 | 1,194 | 2,394 | 4,194 |
| 3 months | 3 | 1,791 | 3,591 | 6,291 |
| 6 months | 1 | 1,194 | 2,394 | 4,194 |
| 6 months | 2 | 2,388 | 4,788 | 8,388 |
| 6 months | 3 | 3,582 | 7,182 | 12,582 |
| 1 year (12 months) | 1 | 2,388 | 4,788 | 8,388 |
| 1 year (12 months) | 2 | 4,776 | 9,576 | 16,776 |
| 1 year (12 months) | 3 | 7,164 | 14,364 | 25,164 |

### 4.5 State variant node index — VERIFIED

| Duration / Players | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| 1 / 1 | `193:20885` | `196:23988` | `196:26934` | `196:29916` |
| 1 / 2 | `193:21047` | `196:24150` | `196:27098` | `196:30080` |
| 1 / 3 | `193:21209` | `196:24312` | `196:27262` | `196:30244` |
| 3 / 1 | `193:21371` | `196:24474` | `196:27426` | `196:30408` |
| 3 / 2 | `193:21533` | `196:24636` | `196:27590` | `196:30572` |
| 3 / 3 | `193:21695` | `196:24798` | `196:27754` | `196:30736` |
| 6 / 1 | `193:21857` | `196:24960` | `196:27918` | `196:30900` |
| 6 / 2 | `193:22019` | `196:25122` | `196:28082` | `196:31064` |
| 6 / 3 | `193:22181` | `196:25284` | `196:28246` | `196:31228` |
| 12 / 1 | `193:22343` | `196:25446` | `196:28410` | `196:31392` |
| 12 / 2 | `193:22505` | `196:25608` | `196:28574` | `196:31556` |
| 12 / 3 | `193:22667` | `196:25770` | `196:28738` | `196:31720` |

## 5. Interactions and motion — VERIFIED

### 5.1 Duration and player switching — VERIFIED

- Each of the 12 variants contains **8 interaction records**: five inactive option switches + three `Get Started`/`ابدأ الآن` navigations.
- Clicking an inactive duration or player option triggers `ON_CLICK` → `CHANGE_TO` the corresponding variant, using Smart Animate:
  - Duration: `0.45 s`.
  - Easing: custom cubic-bezier `(0.22, 1, 0.36, 1)`.
- The active option has no click record on itself.
- Verified mapping examples:
  - EN Desktop `3 months / 1 player` (`193:21371`): `1 month` → `193:20885`; `6 months` → `193:21857`; `1 year` → `193:22343`; `2 siblings` → `193:21533`; `3 siblings` → `193:21695`.
  - EN Desktop `1 month / 2 players` (`193:21047`): `3 months` → `193:21533`; `6 months` → `193:22019`; `1 year` → `193:22505`; `Individual` → `193:20885`; `3 siblings` → `193:21209`.
  - Corresponding state changes exist in AR Desktop, EN Mobile, and AR Mobile; the target is always the variant with the newly selected axis value and unchanged other axis.
- Only one axis changes per click; active states remain coordinated across both segments and ticket data.

### 5.2 Plan buttons — VERIFIED

Every `Get Started` / `ابدأ الآن` button in every variant uses `ON_CLICK` → `NAVIGATE_TO`, `PUSH`, `0.70 s`, custom cubic-bezier `(0.22, 1, 0.36, 1)` to Sign in:

| Locale / viewport | Destination | Direction |
| --- | --- | --- |
| EN Desktop | Sign in `184:5746` | LEFT |
| AR Desktop | Sign in `184:8544` | RIGHT |
| EN Mobile | Sign in `184:13254` | LEFT |
| AR Mobile | Sign in `184:15466` | RIGHT |

- No cart/add-to-cart, checkout, payment, or purchase-completion interactions are recorded in this component family. Prototype behavior for all plan buttons is navigation to Sign in.

### 5.3 Mobile ticket strip and dots — VERIFIED

- No `ON_DRAG`, `ON_CLICK`, or scroll-snap interaction records exist on the mobile Tickets container, ticket cards, or Dots rectangles.
- The Tickets container uses `overflow-x-auto` and `overflow-y-clip` with a row flex layout, so native horizontal overflow is present; carousel behavior (snap, active dot update, swipe gesture, looping, programmatic scroll, and whether Basic/Elite are reachable) is **UNVERIFIED** by prototype interactions.

## 6. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| Mobile fixed `344` px ticket height clips content | **OWNER DECISION** | Card shell is fixed `310×344` with `overflow-clip`; 4–5 feature rows, Meta chips, and CTA extend beyond Features height and beyond the shell. Decide whether cards must grow to fit all content, scroll internally, or intentionally clip/tease. For usability, content-fit height is recommended but not approved. |
| AR Elite description defect | **OWNER DECISION** | AR Elite description in both Desktop and Mobile reads `تشمل لاعبًا واحدًا` (repeats player chip) instead of translating `A comprehensive performance package including personalized training.` Owner must supply approved Arabic copy or approve a corrected translation; do not invent final copy silently. |
| AR Mobile feature-font inconsistency | **OWNER DECISION / implementation check** | AR Desktop feature text uses Readex Pro Regular `13px`; AR Mobile assigns Space Grotesk Regular `13px` to Arabic feature text. Decide whether to mirror AR Desktop's Readex Pro or preserve the source assignment; verify Arabic rendering. |
| AR option-label font | **VERIFIED source / implementation check** | AR Desktop and Mobile options assign Space Grotesk Medium/Regular to Arabic labels (`شهر`, `سنة`, etc.). Confirm acceptable Arabic glyph rendering or normalized Arabic font per owner/design-system rules. |
| Combined-state formula typography | **OWNER DECISION** | Default formula uses Roboto Bold (`14px/12px`, lh `1.55`); sampled combined states (`3 months × 2 players` EN Desktop and Mobile) switch formula to Space Grotesk Regular with `leading-[0]`. Other combined states not individually inspected. Standardize formula typography before implementation. |
| Combined pricing totals | **DERIVED / partially UNVERIFIED** | Base and sampled combined state totals match `unit × months × players`; remaining combined cells are derived and not individually transcribed. Confirm formula, rounding/formatting, and every state amount before wiring pricing. |
| “Siblings” vs “players” wording | **OWNER DECISION** | Selector options EN `2 siblings` / `3 siblings`; AR `أخوان` / `3 إخوة`, while formula/chips say players (`2 players included`, `تشمل لاعبَين`). Confirm whether source wording is intentional or should be normalized. |
| Mobile carousel and dots behavior | **UNVERIFIED / OWNER DECISION** | No drag/click records on tickets, cards, or dots. Source leaves tickets horizontally overflowing and dots static. Decide native horizontal scroll, snap carousel, swipe, dot interaction, and initial rest position (EN Pro at `x=24`; AR Pro at `x=56`). |
| Active-dot / card ordering | **VERIFIED visual / partially UNVERIFIED behavior** | EN active bar is leftmost (Pro first, `24×8`), AR active bar is rightmost (logical first); however no logic binds dots to scroll position. |
| Keyboard/focus/semantics | **UNVERIFIED** | Options and CTAs are button-like in Figma, but focus-visible, keyboard arrow/tab semantics for segmented selectors, and pressed/selected ARIA states are not documented in the prototype. Preserve native semantics and visibility per project rules. |
| Sign-in flow / production cart | **UNVERIFIED** | Prototype navigation only reaches Sign in. No add-to-cart or payment behavior is evidenced; production behavior requires separate product direction. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering adaptation only, derived from Desktop and Mobile. |
| AR Mobile initial ticket offset | **UNVERIFIED** | Metadata places Pro at `x=56` with others off-canvas at `-268` and `-592`; EN places Pro at `x=24`. Exact intended RTL resting offset is not documented by a prototype interaction. |
