# Concept 2 Classes — Hero (`Hero — Tactics room`) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, tokens, and prototype interactions for the **Classes Hero** section in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames and section instances

| Locale / viewport | Prototype Classes screen | Hero section node on the screen | Size / placement |
| --- | --- | --- | --- |
| EN Desktop | `184:4439` (`1440×2308`) | `184:4440` — `Hero — Tactics room` | `1344×361` at `(96, 0)` |
| AR Desktop | `184:7237` (`1440×2317`) | `184:7238` — `Hero — Tactics room` | `1344×336` at `(0, 0)` |
| EN Mobile | `184:12241` (`390×3329`) | `184:12242` — `Hero — Tactics room` | `390×450` at `(0, 0)` |
| AR Mobile | `184:14453` (`390×3163`) | `184:14454` — `Hero — Tactics room` | `390×362` at `(0, 0)` |

- Final UI Night frames: EN Desktop `173:402` (hero `173:403`); AR Desktop `176:1693` (hero `176:1694`); EN Mobile `181:217` (hero `181:218`); AR Mobile `182:3459` (hero `182:3460`). **VERIFIED**.
- Final UI Day frames: EN Desktop `183:4473` (hero `183:4474`); AR Desktop `183:5962` (hero `183:5963`); EN Mobile `183:7827` (hero `183:7828`-series); AR Mobile `183:9460` (hero `183:9461`). **VERIFIED**.
- Section order on the Classes page: **Hero → Tactics board → Final whistle — CTA → Footer**. Verified siblings inside the EN Desktop prototype screen `184:4439`: `184:4440` (hero, `y=0`), `198:28160` (tactics board, `y=361`), `198:28272` (CTA, `y=1003`), `184:4526` (footer, `y=1643`); AR Desktop `184:7237`: hero `y=0`, board `199:24762` `y=336`, CTA `199:24874` `y=1006`, footer `184:7324` `y=1646`; EN Mobile `184:12241`: hero `y=0`, board wrap `199:29353` `y=450`, CTA `199:29454` `y=1421`, footer `184:12314` `y=1981`; AR Mobile `184:14453`: hero `y=0`, board wrap `199:33233` `y=362`, CTA `199:33334` `y=1258`, footer `184:14526`. **VERIFIED**.
- The hero is the first element in the page frame at `y=0`; the site header is not a child of the page frame, so header overlay behaviour is handled by the global layout, not this section. **VERIFIED** (structure) / header spacing **UNVERIFIED** here.

## 1. Structure and layout — VERIFIED

The Classes hero is a **typographic-only band**: no imagery, no background layer, no scrim, no HUD ticks, and no decorative wrapper. It is transparent over `bg/page`. Its content is a two-part desktop layout (copy block + body/segment column) and a single stacked column on mobile.

### 1.1 Desktop (`1344×361` EN / `1344×336` AR)

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `184:4440` / `184:7238` | `flex`, `gap: 48`, `align-items: flex-end`, `padding: 150px 64px 56px`, width `1344`, transparent | `flex`, `gap: 48`, `align-items: flex-end`, `justify-content: flex-end`, `padding: 150px 64px 56px`, width `1344`, transparent |
| Copy block | `184:4441` / `184:7246` | `(64,150)` `728×155`; column, `gap: 24`, `align-items: flex-start` | `(552,178)` `728×102`; column, `gap: 24`, `align-items: flex-end`; `text-align: right` |
| Section label | `184:4442` / `184:7247` | `156×17`; `8×8` dot at `(0,4.5)` + label text at `(18,0)`; `gap: 10` | `(625,0)` `103×18`; `justify-content: flex-end`, `gap: 10`; label text `85×18`, dot `8×8` at `(95,5)` to the **right** of the text |
| Title | `184:4445` / `184:7250` | `(0,41)` `728×114` (3 lines) | `(0,42)` `728×60` (1 line), right-aligned |
| Side column | `184:4446` / `184:7239` | `(840,150)` `440×155`; column, `gap: 20`, `align-items: flex-start` | `(64,150)` `440×130`; column, `gap: 20`, `align-items: flex-end` |
| Body | `184:4447` / `184:7240` | `440` wide, 3 lines (height `78`) | `440` wide, 2 lines (height `62`), right-aligned |
| Segment | `184:4448` / `184:7241` | `(0,110)` inside side column; `188×45` | `(273,82)` inside side column; `167×48` |

- Desktop layout order in the DOM is **Copy** (label + title) then **Side** (body + segment); in EN they sit on opposite ends of the content box (`x=64` and `x=840`), vertically bottom-aligned. In AR the same DOM order is preserved with `justify-content: flex-end`, so the **Side column is on the left (`x=64`)** and the **Copy block is on the right (`x=552`)**. **VERIFIED**.
- Height is content-driven: EN `150 + 155 + 56 = 361`; AR `150 + 130 + 56 = 336`. **DERIVED**.
- The header is not part of this frame; there is no top HUD or border. **VERIFIED**.

### 1.2 Mobile (`390×450` EN / `390×362` AR)

| Element | Node (EN / AR) | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Root | `184:12242` / `184:14454` | column, `gap: 16`, `align-items: flex-start`, `padding: 136px 24px 24px`, width `390` | column, `gap: 16`, `align-items: flex-end`, `padding: 136px 24px 24px`, width `390` |
| Section label | `184:12243` / `184:14455` | `(24,136)` `156×17`; `gap: 10`, `items-center`; dot `184:12244`, label `184:12245` | `(263,136)` `103×18`; `justify-content: flex-end`, `gap: 10`; label `184:14456` `85×18`, dot `184:14457` at `(95,5)` |
| Title | `184:12246` / `184:14458` | `(24,169)` `342×102` (3 lines) | `(24,170)` `342×34` (1 line), right-aligned |
| Body | `184:12247` / `184:14459` | `(24,287)` `342×78` (3 lines) | `(24,220)` `342×54` (2 lines), right-aligned |
| Segment | `184:12248` / `184:14460` | `(24,381)` `188×45` | `(199,290)` `167×48` |

- Mobile stacks label → title → body → segment in DOM order with `gap: 16`; EN left-aligned, AR right-aligned (`align-items: flex-end`). **VERIFIED**.
- Segments keep the desktop sizes and option order on mobile; only the position changes. **VERIFIED**.
- Height check: EN `136 + 17 + 16 + 102 + 16 + 78 + 16 + 45 + 24 = 450`; AR `136 + 18 + 16 + 34 + 16 + 54 + 16 + 48 + 24 = 362`. **DERIVED**.

### 1.3 Gender segment control anatomy

| Part | EN Desktop & Mobile | AR Desktop & Mobile |
| --- | --- | --- |
| Container | `188×45`; transparent fill; `1px border/strong #2c3a58`; radius `999`; `padding: 4`; `gap: 4`; row | `167×48`; same fill/border/radius/padding/gap; `justify-content: flex-end` |
| Active option | `bg accent/default #c8ff2e`; radius `999`; `padding: 22px 10px`; label `Space Grotesk Bold 15px`, `line-height: none`, `accent/on #060a12` | same fill; radius `999`; `padding: 22px 10px`; label `Readex Pro SemiBold 15px / 1.2`, `accent/on` |
| Inactive option | transparent; label `Space Grotesk Bold 15px`, `text/muted #8b97ae` | transparent; label `Readex Pro SemiBold 15px / 1.2`, `text/muted` |
| `Option / Men` | `76×35` at `(5,5)` — initially active | `78×38` at `(84,5)` — initially active |
| `Option / Women` | `98×35` at `(85,5)` | `75×38` at `(5,5)` |

- The segment is a plain frame in the prototype, not an exported component variant set; its options are frames (`184:4449`, `184:4451`, `184:7242`, `184:7244`, `184:12249`, `184:12251`, `184:14461`, `184:14463`). **VERIFIED**.
- Both locales keep the same physical option order (`Women`/`نساء` on the left, `Men`/`رجال` on the right); AR uses `justify-content: flex-end` so the active `رجال` sits at the right end. **VERIFIED**.
- Final UI frames name the segment `Segment — Men/Women — Men` (e.g. `173:411`, `183:4482`, `176:1702`, `183:9467`) and contain hidden duplicate `Segment — Men/Women — Women` nodes (AR Desktop `326:9113` at `(273,150)`, AR Mobile `326:12754` at `(199,354)`); they are invisible in rendering. **VERIFIED**.

## 2. Content and copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Section label | `FOOTBALL TRAINING` | `تدريب كرة القدم` |
| Title | `FOOTBALL CLASSES FOR EVERY PLAYER` | `حصص كرة قدم لكل لاعب` |
| Body | `Choose football training that focuses on skills, tactical awareness, match fitness and player development.` | `اختر تدريب كرة القدم الذي يركّز على المهارات والوعي التكتيكي ولياقة المباريات وتطوير اللاعبين.` |
| Segment option 1 (left) | `Men` (initially active) | `نساء` (Women, inactive) |
| Segment option 2 (right) | `Women` | `رجال` (Men, initially active) |

- The EN label is uppercase Latin; the AR label is Arabic with no uppercase transformation. The AR body contains Arabic text with an Arabic comma (`،`). **VERIFIED**.
- The EN title breaks across 3 lines in the `728`-wide desktop copy block and 3 lines in the `342`-wide mobile block; the AR title fits on one line at both viewports. The EN body wraps to 3 lines on both viewports; the AR body wraps to 2 lines on both viewports. **VERIFIED**.

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12px / 1.4`, tracking `8%`, uppercase, `text/accent #c8ff2e` | Readex Pro Medium `12px / 1.5`, `text/accent` |
| Label dot | `8×8`, `accent/default`, rounded-rectangle vector, radius `2` (not an exported asset) | same, positioned right of the label |
| Title | Unbounded SemiBold `52px / 1.1`, tracking `-1.5%`, `text/primary #eef3ff` | Readex Pro SemiBold `42px / 1.42`, `text/primary`, right-aligned |
| Body | Space Grotesk Regular `19px / 1.6`, `text/muted #8b97ae` | Readex Pro Regular `17px / 1.8`, `text/muted`, right-aligned |
| Segment container | `1px border/strong #2c3a58`, radius `999`, padding `4`, gap `4` | same |
| Segment active label | Space Grotesk Bold `15px`, `line-height: none`, `accent/on #060a12` | Readex Pro SemiBold `15px / 1.2`, `accent/on` |
| Segment inactive label | Space Grotesk Bold `15px`, `line-height: none`, `text/muted` | Readex Pro SemiBold `15px / 1.2`, `text/muted` |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12px / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12px / 1.5`, `text/accent` |
| Title | Unbounded SemiBold `30px / 1.12`, tracking `-1%`, `text/primary` | **Unbounded SemiBold `30px / 1.12`, tracking `-1%` assigned to Arabic** (`184:14458`) — **font defect**, same as Services Hero (see §6) |
| Body | Space Grotesk Regular `16px / 1.6`, `text/muted` | Readex Pro Regular `15px / 1.8`, `text/muted` |
| Segment | identical to desktop (`188×45`; options `76×35` / `98×35`) | identical to desktop (`167×48`; options `75×38` / `78×38`) |

- All colours map to existing design-system tokens (`bg/page`, `text/primary`, `text/muted`, `text/accent`, `border/strong`, `accent/default`, `accent/on`). No new tokens are introduced by this section. **VERIFIED**.
- The label dot is a vector, not an exported icon; do not add an image asset for it. **VERIFIED**.

## 4. Prototype interactions — VERIFIED

| Locale / viewport | Trigger | Action |
| --- | --- | --- |
| All four (EN/AR Desktop/Mobile) | `ON_CLICK` on `Option / Men` | `SET_VARIABLE`: BOOLEAN `VariableID:325:3217` = `true`; BOOLEAN `325:3218` = `false`; FLOAT `372:42155` = `0` |
| All four (EN/AR Desktop/Mobile) | `ON_CLICK` on `Option / Women` | `SET_VARIABLE`: BOOLEAN `VariableID:325:3217` = `false`; BOOLEAN `325:3218` = `true`; FLOAT `372:42155` = `100` |

- There is **no** `ON_HOVER`, `ON_LOAD`, or timeline/animation record on the hero; the hero has no section entry state and no ambient motion. **VERIFIED** (absence).
- Neither option has a `CHANGE_TO` or `NAVIGATE_TO` action; the toggle only sets variables. **VERIFIED**.
- Unlike Services Pathways, the Classes page has **no gender-conditioned board variants** — the Tactics board component varies only by `Class=1..4`. The visible effect of the gender variables on the Classes page is therefore **UNVERIFIED**; either the variables drive nothing on Classes, or a link outside the inspected section consumes them. **OWNER DECISION** (see §6).
- Variable names for `325:3217`, `325:3218`, `372:42155` were not resolved from the inspected data; only IDs, types, and values are verified. **UNVERIFIED**.
- No hover, pressed, focus, or keyboard-specific interactions are recorded for the two options in this frame. **OWNER DECISION** at implementation (use shared focus-visible styling).

## 5. Assets — VERIFIED

- No image, SVG, or icon assets are used by the Hero. The section label dot is a `rounded-rectangle` vector (`8×8`, radius `2`, `accent/default`). The arrows seen in other sections' buttons are not part of this hero. **VERIFIED** (absence).
- No asset exports are required for this section beyond the shared design-system token/typography infrastructure.

## 6. Theme behaviour — VERIFIED for captured token values / UNVERIFIED for interaction parity

- Both Day and Night final UI frames contain the same hero structure and geometry; only token values change. **VERIFIED**.
- Captured token values on Night frames: `bg/page #060a12`, `text/primary #eef3ff`, `text/muted #8b97ae`, `text/accent #c8ff2e`, `border/strong #2c3a58`, `accent/default #c8ff2e`, `accent/on #060a12`. **VERIFIED**.
- Captured token values on Day frames: `text/primary #0a1220`, `text/muted #556175`, `text/accent #3e7a00`, `border/strong #b3bfce`; `accent/default #c8ff2e` and `accent/on #060a12` are unchanged. Per the approved Design System (§Color tokens, `implementation-specs/00-design-system.md`), Day `bg/page` is `#eef2f6` (Night `#060a12`); Figma's generated code keeps the Night literal as a CSS fallback even on Day frames, so implementation must consume the theme variables, not the generated fallback literals. **VERIFIED** (design context) / **DERIVED** (token mapping).
- The Day frames are static captures; whether the segment click/variable interactions behave identically in the Day app mode is **UNVERIFIED**.
- No theme-specific variant exists in the hero; it is token-only theming. **VERIFIED**.

## 7. Responsive and RTL behaviour — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Root layout | row: Copy + Side, `gap: 48`, bottom-aligned (`items-end`) | single column, `gap: 16`, `items-start` / `items-end` |
| Padding | `150px 64px 56px` | `136px 24px 24px` |
| Label → title gap | `24` | `16` |
| Body → segment gap | `20` | `16` |
| Title | EN `52/1.1`; AR `42/1.42` | EN `30/1.12`; AR `30/1.12` (defect) |
| Body | EN `19/1.6`; AR `17/1.8` | EN `16/1.6`; AR `15/1.8` |
| Segment | EN `188×45`; AR `167×48` | same sizes as desktop |
| Section height | EN `361`; AR `336` | EN `450`; AR `362` |

### 7.2 RTL (AR) behaviour

- Desktop root uses `justify-content: flex-end`: the Side column (body + segment) sits on the **left** (`x=64`) and the Copy block (label + title) on the **right** (`x=552`); both text blocks are right-aligned. **VERIFIED**.
- Section label is right-aligned with the dot on the **right** of the text (`dot` at `x=95` in the `103`-wide label frame). **VERIFIED**.
- Mobile root uses `align-items: flex-end`; label, title, body, and segment all anchor to the right edge (`segment` at `x=199`, right edge `366` = `390 - 24`). **VERIFIED**.
- Segment options remain `نساء` (left) and `رجال` (right), with the active option `رجال` at the right end; the inactive/active styling matches EN. **VERIFIED**.
- Arabic copy uses `dir="auto"` / right alignment and Readex Pro where applied; the AR mobile title is the only Arabic node assigned the Latin display font (defect). **VERIFIED**.

## 8. Open items and owner decisions

1. **AR mobile hero title font defect.** `184:14458` assigns `Unbounded SemiBold 30/1.12` to the Arabic title `حصص كرة قدم لكل لاعب`, while AR desktop (`184:7250`), AR mobile label/body, and AR Services Hero all use Readex Pro. Unbounded has no Arabic coverage; it would fall back to a system font. **OWNER DECISION:** confirm the intended Arabic mobile title should use Readex Pro SemiBold at the equivalent mobile size (recommended, consistent with `C2/AR` typography tokens), and which exact size/line-height to apply.
2. **Gender segment variables have no visible Classes-page effect.** `Option / Men` and `Option / Women` only `SET_VARIABLE` `325:3217`, `325:3218`, `372:42155`; there is no `CHANGE_TO` or Classes-page destination, and the Tactics board has only `Class=1..4` (no `Gender` variant). **OWNER DECISION:** confirm whether the Classes hero segment is purely a shared header control whose state is consumed elsewhere (e.g., a global gender preference or future content swap), should be non-functional/decorative on Classes, or should swap some section content not present in the current prototype. **UNVERIFIED** until confirmed.
3. **Variable names unresolved.** IDs `325:3217`, `325:3218` (BOOLEAN) and `372:42155` (FLOAT) have no resolved names; the float values `0`/`100` look like a percentage or index. **UNVERIFIED** — plan should replace these with explicit gender state in implementation.
4. **Hidden duplicate segment layer.** Final UI frames include a hidden `Segment — Men/Women — Women` duplicate under the visible `Segment — Men/Women — Men` layer (AR Desktop `326:9113`, AR Mobile `326:12754`). Invisible in render; code generation/export from these frames must not duplicate the toggle. **VERIFIED (source layer anomaly)**.
5. **Focus/keyboard/hover states.** No hover, active/pressed, or keyboard focus states are represented for the segment options. **OWNER DECISION** at implementation time (use the shared focus-visible treatment).
6. **Day-theme interaction parity.** Day frames are static captures; verify interaction parity in the Day build when implementing. **UNVERIFIED**.
7. **Day token fallback literals.** Generated code on Day frames keeps Night hex as CSS fallbacks (e.g. `bg/page` fallback `#060a12`); implementation must bind to theme variables so the approved Day palette (`bg/page #eef2f6`) applies. **DERIVED** from Design System.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Classes Hero. Any tablet layout is an engineering adaptation that must keep the verified desktop and mobile endpoints.

- **Recommended range:** `768–1199px`; verified desktop content width is `1344` (`padding: 64`), mobile is `390` (`padding: 24`).
- **Two-column reference:** at tablet landscape (`≥ ~1024px`), the desktop structure — copy block on the inline start, body + segment column on the inline end, bottom-aligned with `gap: 48` — can be retained with inline padding reduced to `32–40px`. Use fluid type between the mobile and desktop endpoints (e.g. title `clamp` from `30px` to `52px` at landscape, `32–40px` at portrait) and let the EN title wrap to 2–3 lines instead of forcing the desktop `728px` width. These sizes are engineering suggestions, not Figma-verified values.
- **Portrait tablet / narrow widths:** stack label → title → body → segment like mobile, increase vertical padding to `~120px 32px 48px`, and keep the copy column within a readable max width (`~620–680px`) so the EN body does not stretch to full `768–834px`.
- **RTL:** mirror the same structure — copy block at the right, body + segment at the left in landscape; stacked and right-aligned in portrait; keep the label dot to the right of the label and the segment options (`نساء` left, `رجال` right) with the active state still on the right end.
- **Segment:** keep the `188×45` / `167×48` touch targets unchanged; they already meet comfortable touch sizing and should not be scaled.
- **Spacing:** keep the top padding proportional to the fixed global header height used by the project; the measured `150px` desktop / `136px` mobile top padding should interpolate at tablet based on the site header, not be copied blindly.
- These choices are engineering judgement only and must not be described as Figma-verified.
