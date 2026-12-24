# Concept 2 Trainers — Hero (`Hero — Players tunnel`) — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, content, typography, geometry, tokens, assets, and prototype interactions for the **Trainers Hero** band (section label, title, supporting sentence) in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop Final UI page `153:4`, Mobile Final UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals, font names, and temporary Figma asset hashes quoted below are source captures; runtime implementation must consume centralized CSS custom properties/tokens, the existing local font setup, and durable local assets.

### Source frames, instances, and section placement

| Locale / viewport | Prototype Trainers screen | Hero node on the screen | Size / placement |
| --- | --- | --- | --- |
| EN Desktop | `184:5007` — `EN / Desktop / Trainers` (`1440×2359`) | `184:5008` — `Hero — Players tunnel` | `1344×294` at `(96, 0)` |
| AR Desktop | `184:7805` — `AR / Desktop / Trainers` (`1440×2369`) | `184:7806` — `Hero — Players tunnel` | `1344×298` at `(0, 0)` |
| EN Mobile | `184:12665` — `EN / Mobile / Trainers` (`390×3213`) | `184:12666` — `Hero — Players tunnel` | `390×317` at `(0, 0)` |
| AR Mobile | `184:14877` — `AR / Mobile / Trainers` (`390×3163`) | `184:14878` — `Hero — Players tunnel` | `390×286` at `(0, 0)` |

- **Final UI Night frames (VERIFIED):** EN Desktop page `174:887` (hero `174:888`: copy `174:889`, label `174:890` with dot `174:891` and text `174:892`, title `174:893`, supporting copy `174:894`); AR Desktop page `176:2389` (hero `176:2390`: supporting copy `176:2396`, copy `176:2391`, label `176:2392` with dot `176:2393` and text `176:2394`, title `176:2395`); EN Mobile page `181:686` (hero `181:687`: label `181:688` with dot `181:689` and text `181:690`, title `181:691`, supporting copy `181:692`); AR Mobile page `182:3949` (hero `182:3950`: label `182:3951` with text `182:3953` and dot `182:3952`, title `182:3954`, supporting copy `182:3955`). **VERIFIED**.
- **Final UI Day frames (VERIFIED):** EN Desktop page `183:4853` (hero `183:4854`: copy `183:4855`, label `183:4856` with dot `183:4857` and text `183:4858`, title `183:4859`, supporting copy `183:4860`); AR Desktop page `183:6342` (hero `183:6343`: supporting copy `183:6344`, copy `183:6345`, label `183:6346` with text `183:6347` and dot `183:6348`, title `183:6349`); EN Mobile page `183:8125` (hero `183:8126`: label `183:8127` with dot `183:8128` and text `183:8129`, title `183:8130`, supporting copy `183:8131`); AR Mobile page `183:9758` (hero `183:9759`: label `183:9760` with text `183:9761` and dot `183:9762`, title `183:9763`, supporting copy `183:9764`). **VERIFIED**.
- **Prototype screen composition (VERIFIED):**
  - EN Desktop `184:5007` (`1440×2359`): hero `184:5008` (`1344×294` at `(96,0)`) → Tunnel instance `198:30772` (`1344×760` at `(96,294)`) → Final whistle — CTA `198:30889` (`1344×640` at `(96,1054)`) → Footer `184:5067` (`1344×665` at `(96,1694)`).
  - AR Desktop `184:7805` (`1440×2369`): hero `184:7806` (`1344×298` at `(0,0)`) → Tunnel instance `199:27374` (`1344×760` at `(0,298)`) → CTA `199:27485` (`1344×640` at `(0,1058)`) → Footer `184:7865` (`1344×671` at `(0,1698)`).
  - EN Mobile `184:12665` (`390×3213`): hero `184:12666` (`390×317` at `(0,0)`) → Tunnel block `199:31335` (`390×988` at `(0,317)`) → CTA `199:31450` (`390×560` at `(0,1305)`) → Footer `184:12722` (`390×1228` at `(0,1865)`).
  - AR Mobile `184:14877` (`390×3163`): hero `184:14878` (`390×286` at `(0,0)`) → Tunnel block `199:35215` (`390×972` at `(0,286)`) → CTA `199:35330` (`390×560` at `(0,1258)`) → Footer `184:14934` (`390×1225` at `(0,1818)`).
- **Section order:** Hero → Tunnel stage / Tunnel block → Final whistle CTA → Footer. The site header is global layout and is not a child of the hero or Trainers page frame. **DERIVED**.
- **Desktop RTL composition:** AR Desktop sections occupy `x=0…1344` inside the `1440` frame, mirroring EN Desktop's `x=96…1440` content placement (leaving the `96`-wide right rail region for RTL layout). **DERIVED** from verified EN/AR placement.

## 1. Structure and layout — VERIFIED

The Trainers Hero is a **typographic band** over `bg/page`: section label → title, accompanied by a single supporting sentence. It is transparent, with no background image, scrim, gradient, HUD ticks, decorative wrapper, button, or link. Desktop uses a two-column row (copy block + supporting sentence); Mobile stacks all three items in one column.

### 1.1 Desktop (`1344×294` EN / `1344×298` AR)

| Element | Node (EN / AR) | EN Desktop | AR Desktop |
| --- | --- | --- | --- |
| Root | `184:5008` / `184:7806` | row, `gap: 48`, `align-items: flex-end`, `padding: 150px 64px 48px`, width `1344`, transparent | row, `gap: 48`, `align-items: flex-end`, `justify-content: flex-end`, `padding: 150px 64px 48px`, width `1344`, transparent |
| Copy block | `184:5009` / `184:7808` | `(64,150)` `728×96`; column, `gap: 22`, `align-items: flex-start` | `(552,150)` `728×100`; column, `gap: 22`, `align-items: flex-end`; right edge `1280` |
| Section label | `184:5010` / `184:7809` | `(0,0)` inside Copy, `107×17`; row, `gap: 10`, `align-items: center`; dot `184:5011` `8×8` at `(0,4.5)`, text `184:5012` `89×17` at `(18,0)` | `(659,0)` inside Copy, `69×18`; right-aligned row; text `184:7810` `51×18` at `(0,0)`, dot `184:7811` `8×8` at `(61,5)` (physical **right** of the text) |
| Title | `184:5013` / `184:7812` | `(0,39)` inside Copy, `706×57` (1 line) | `(390,40)` inside Copy, `338×60` (1 line), right-aligned; right edge `728` |
| Supporting copy | `184:5014` / `184:7807` | `(840,186)` relative to hero (732 left / 48 right), `440×60`, 2 lines | `(64,219)` relative to hero, `440×31`, 1 line, right-aligned inside its column; physical mirror of EN (`440` column at inline-end) |

- EN row columns: Copy block `64…792` (`728`), gap `48`, supporting copy `840…1280` (`440`). AR row is the physical mirror: supporting copy `64…504` (`440`), gap `48`, Copy block `552…1280` (`728`). **VERIFIED**.
- Desktop height checks: EN `150 + 96 + 48 = 294`; AR `150 + 100 + 48 = 298`. Supporting copy bottoms align with Copy block bottom at `y=246` (EN) / `250` (AR) because the row is `align-items: flex-end`. **DERIVED**.
- The AR prototype/final-UI child order lists the supporting text node before the Copy block, but the verified physical frame places the Copy block on the physical right (inline-start) and supporting copy on the physical left (inline-end), matching the EN two-column mirror. Implementation should reproduce the physical RTL layout with logical ordering. **DERIVED**.

### 1.2 Mobile (`390×317` EN / `390×286` AR)

| Element | Node (EN / AR) | EN Mobile | AR Mobile |
| --- | --- | --- | --- |
| Root | `184:12666` / `184:14878` | column, `gap: 14`, `align-items: flex-start`, `padding: 136px 24px 16px`, width `390`, transparent | column, `gap: 14`, `align-items: flex-end`, `padding: 136px 24px 16px`, width `390`, transparent |
| Section label | `184:12667` / `184:14879` | `(24,136)` `107×17`; dot `184:12668` `8×8` at `(0,4.5)`, text `184:12669` `89×17` at `(18,0)` | `(297,136)` `69×18`; text `184:14880` `51×18` at `(0,0)`, dot `184:14881` `8×8` at `(61,5)` (physical **right** of text; frame right edge `366 = 390 − 24`) |
| Title | `184:12670` / `184:14882` | `(24,167)` `342×68` (2 lines) | `(24,168)` `342×34` (1 line), right-aligned; **assigned Unbounded SemiBold (font defect)** |
| Supporting copy | `184:12671` / `184:14883` | `(24,249)` `342×52` (2 lines) | `(24,216)` `342×54` (2 lines), right-aligned |

- Mobile height checks: EN `136 + 17 + 14 + 68 + 14 + 52 + 16 = 317`; AR `136 + 18 + 14 + 34 + 14 + 54 + 16 = 286`. **DERIVED**.
- Mobile content width is `342 = 390 − 2×24`; EN left-anchors at `x=24`, AR right-anchors at `x=366`. Title and supporting copy boxes span the full `342` content width on both locales so `text-align: start` works in RTL. **VERIFIED**.

### 1.3 Shared anatomy

| Element | Visual spec |
| --- | --- |
| Section label | Row of `8×8` dot (`radius: 2`, `accent/default`) + label text, `gap: 10`. Dot sits at inline-start (left in EN, right in AR). EN label is uppercase with `8%` tracking; AR label is `فريق ليدر`. |
| Title | Single-line desktop heading; EN uppercase `MEET YOUR TRAINERS`, AR `تعرّف على مدربينا`. |
| Supporting sentence | Secondary paragraph in `text/muted`, bottom-aligned to the copy block on desktop; full content width and stacked after title on mobile. |

- No borders, radii (other than the dot), fills, shadows, gradients, or blur are present in the hero. **VERIFIED** (absence).

## 2. Content and copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Section label | `LEADER TEAM` | `فريق ليدر` |
| Title | `MEET YOUR TRAINERS` | `تعرّف على مدربينا` |
| Supporting copy | `Get to know our trainers, their experience, qualifications and specializations.` | `تعرّف على مدربينا وخبراتهم ومؤهلاتهم ومجالات تخصصهم.` |

- All four locale/viewport reference frames and both Night/Day final UI frames display the same copy. There are no other visible labels, controls, links, chips, or legal lines in the hero. **VERIFIED**.
- EN label/title capitalization is present in the source text itself (`LEADER TEAM`, `MEET YOUR TRAINERS`), not only via CSS `text-transform`. **VERIFIED**.

## 3. Typography and styling — VERIFIED

### 3.1 Desktop

| Element | EN Desktop | AR Desktop |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` (`C2/EN/Label`) | Readex Pro Medium `12 / 1.5`, `text/accent` (`C2/AR/Label`) |
| Title | Unbounded SemiBold `52 / 1.1`, tracking `-1.5%`, `text/primary` (`C2/EN/H1`) | Readex Pro SemiBold `42 / 1.42`, `text/primary`, right-aligned (`C2/AR/H1`) |
| Supporting copy | Space Grotesk Regular `19 / 1.6`, `text/muted` (`C2/EN/Body-L`) | Readex Pro Regular `17 / 1.8`, `text/muted`, right-aligned (`C2/AR/Body-L`) |

### 3.2 Mobile

| Element | EN Mobile | AR Mobile |
| --- | --- | --- |
| Section label | JetBrains Mono Medium `12 / 1.4`, tracking `8%`, uppercase, `text/accent` | Readex Pro Medium `12 / 1.5`, `text/accent` |
| Title | Unbounded SemiBold `30 / 1.12`, tracking `-1%`, `text/primary` (wraps to 2 lines at `342` width) | **Unbounded SemiBold `30 / 1.12`, tracking `-1%` assigned to Arabic** (`184:14882`, `182:3954`, `183:9763`) — **font defect** |
| Supporting copy | Space Grotesk Regular `16 / 1.6`, `text/muted` (`C2/EN/Body`) | Readex Pro Regular `15 / 1.8`, `text/muted`, right-aligned (`C2/AR/Body`) |

- All colors map to existing design-system tokens (`text/accent`, `text/primary`, `text/muted`, `accent/default`); the hero introduces no new tokens. **VERIFIED**.
- Unbounded is a Latin display family with no Arabic coverage; assigning it to the AR mobile title is a source typography defect (same pattern as the Classes and Timetable hero defects). **DERIVED** (see §8).
- The EN mobile title (`30/1.12`) is a section-specific size/line-height distinct from `C2/EN/Mobile/H1` (`28/1.18`) and `C2/EN/Mobile/Display` (`34/1.12`); use the captured mobile title metrics. **VERIFIED**.

## 4. Prototype interactions — none recorded

- No `ON_CLICK`, `ON_HOVER`, focus, pressed, keyboard-specific, delay, scroll, or section-entry interaction exists on the hero root or any child (label, title, supporting copy) in EN/AR Desktop or Mobile. The hero contains no links, buttons, inputs, or toggles. **VERIFIED** (absence).
- Whether a scroll-entry reveal animation should be added to this hero is not specified by Figma and is **UNVERIFIED / OWNER DECISION** (see §8).

## 5. Assets — VERIFIED

- The hero uses **no raster images or exported SVG assets**. The only graphic is the section-label dot: an `8×8` rounded-rectangle vector with `radius: 2` filled `accent/default` (`184:5011` EN Desktop, `184:7811` AR Desktop, `184:12668` EN Mobile, `184:14881` AR Mobile). It is not an exported asset; implement it with tokens/markup. **VERIFIED** (absence of other assets).
- Trainers Hero assets are not yet listed in `docs/design-system-assets.md` or exported locally; no durable local export is required beyond conceptual dot + fonts. **VERIFIED** (absence).

## 6. Theme behaviour — VERIFIED for captured token values / UNVERIFIED for live parity

- Day and Night final UI frames contain the same hero structure, geometry, and copy; theme differences are token-only. **VERIFIED**.
- Captured Night tokens relevant to the hero: `bg/page #060a12` (transparent hero over page), `text/primary #eef3ff`, `text/muted #8b97ae`, `text/accent #c8ff2e`, `accent/default #c8ff2e`. **VERIFIED**.
- Captured Day tokens: `bg/page #eef2f6`, `text/primary #0a1220`, `text/muted #556175`, `text/accent #3e7a00`; `accent/default #c8ff2e` stays unchanged. Figma's generated Day-frame code keeps Night literals as CSS fallbacks in places; implementation must consume theme variables, not generated fallbacks. **VERIFIED** (captures + Design System) / **DERIVED** (mapping).
- Day frames are static captures; whether live theme switching has any hero-specific transition is **UNVERIFIED**. There is no theme-specific hero variant. **VERIFIED**.

## 7. Responsive and RTL behaviour — VERIFIED

### 7.1 Desktop → Mobile differences

| Aspect | Desktop | Mobile |
| --- | --- | --- |
| Root layout | TWO-column row, `gap: 48`, `align-items: flex-end`, `padding: 150px 64px 48px` | Single column, `gap: 14`, `padding: 136px 24px 16px` |
| Copy block width | `728`; supporting column `440`; `48` gap | Full content width `342` for all items |
| Section label | `8×8` dot + `12px` label, `gap: 10` | Same |
| Title | EN `52/1.1` tracking `-1.5%` 1 line; AR `42/1.42` 1 line | EN `30/1.12` tracking `-1%` 2 lines (`342×68`); AR `30/1.12` 1 line (`342×34`, font defect) |
| Supporting copy | EN `19/1.6` (2 lines, `440×60`); AR `17/1.8` (1 line, `440×31`) | EN `16/1.6` (2 lines, `342×52`); AR `15/1.8` (2 lines, `342×54`) |
| Root height | EN `294`; AR `298` | EN `317`; AR `286` |

### 7.2 RTL (AR) behaviour

- Desktop root is right-packed (`justify-content: flex-end`, `align-items: flex-end`): Copy block sits at physical right (`x=552…1280`), supporting copy column at physical left (`x=64…504`). This is the physical mirror of EN (Copy left / supporting right). **VERIFIED**.
- Inside the AR Copy block, Section label and Title anchor to the Copy block's right edge (`x=728` relative): label frame at `x=659` (`659+69=728`), title at `x=390` (`390+338=728`). The label dot is physically to the **right** of `فريق ليدر` (`text x=0`, `dot x=61`). **VERIFIED**.
- AR title and supporting copy are right-aligned (`text-right`); supporting copy is right-aligned within its `440`-wide left column, not left-aligned. **VERIFIED**.
- Mobile root uses `align-items: flex-end`; label sits at `x=297…366` with dot at physical right of the text; title and supporting copy use full `342`-wide boxes anchored `x=24…366` with right-aligned text. **VERIFIED**.
- Arabic title/body use Readex Pro except for the AR mobile title font defect (§8.1). **VERIFIED**.

## 8. Open items and owner decisions

1. **AR mobile hero title font defect.** `184:14882` (prototype; also `182:3954` Night and `183:9763` Day final UI) assigns `Unbounded SemiBold 30/1.12`, tracking `-1%`, to the Arabic title `تعرّف على مدربينا`, while AR Desktop (`184:7812`) uses Readex Pro SemiBold `42/1.42` and other AR text uses Readex Pro. Unbounded lacks Arabic coverage and would fall back to a system font. **OWNER DECISION:** confirm the Arabic mobile title should use Readex Pro SemiBold (recommended, consistent with AR sections and `C2/AR/Mobile/Display` `30/1.42` or `C2/AR/H2` `30/1.46`), and confirm exact mobile size/line-height. Switching from `30/1.12` to a `1.42` line-height increases the title box from `34px` to ~`43px` and the AR mobile hero height from `286px` to ~`295px`; re-verify surrounding spacing/CTA offset after the fix. **UNVERIFIED** until confirmed.
2. **Hero entry/reveal motion.** The prototype records no scroll-entry or load animation for the hero. Project rules require section entrance animations when the user reaches a section, but no hero-specific motion values exist in the inspected frames. **OWNER DECISION:** confirm whether to add a standard scroll-entry reveal (and its duration/easing) or keep the hero static as shown.
3. **AR Desktop two-column sanity check.** Verified layout places the supporting copy in the physical left column (`x=64`) right-aligned inside its own `440` box, while the title block is right-anchored at `x=1280`. **OWNER DECISION (only if this RTL mirror is not the desired reading order):** confirm keeping the mirrored two-column desktop layout (recommended; matches EN's title-first, supporting-second reading order and keeps all Arabic text right-aligned within its columns). No other RTL alignment defect was found in the hero except §8.1.
4. **Day-theme live parity.** Day frames are static and identical in geometry/copy; live theme switching behavior is **UNVERIFIED**.
5. **Assets.** No durable local assets are required for the hero beyond font files already managed by the project; the dot must be implemented with `accent/default` and `radius: 2`. **UNVERIFIED** until implementation.

## 9. Tablet adaptation notes (engineering, not Figma-verified)

No tablet Figma design exists for the Trainers Hero. Any tablet layout is an engineering adaptation that must preserve the verified Desktop and Mobile endpoints.

- **Recommended range:** `768–1199px`; verified desktop content width is `1344` with `64px` inline padding (content `1216`), mobile is `390` with `24px` inline padding (content `342`).
- **Column arrangement:** retain the two-column desktop structure (Copy block + supporting sentence bottom-aligned with `gap: 48` reduced to `32–40px` if needed) at landscape tablet widths (`1024–1199`), and consider a stacked single column (like mobile, but with `32–40px` inline padding and generous `24–32px` section padding) at portrait tablet widths if the `728 + 48 + 440 = 1216` desktop proportions cannot fit. These are engineering suggestions, not Figma-verified.
- **Typography:** fluidly scale the EN title between `30px` mobile and `52px` desktop (e.g., `clamp(36px, 4.5vw, 48px)`) while preserving Unbounded SemiBold and negative tracking; use Readex Pro for the AR title (never propagate the mobile Unbounded defect). Keep the label at `12px` and supporting copy between `16px` and `19px` EN / `15px` and `17px` AR. These are engineering suggestions, not Figma-verified.
- **RTL:** mirror the two-column layout exactly as desktop: Copy block at the right (inline-start), supporting copy at the left (inline-end); right-align all Arabic text in its own container; label dot at physical right of `فريق ليدر`; keep full available width on stacked mobile-like layout. These are engineering suggestions, not Figma-verified.
- **No invented controls:** do not add buttons, links, or decorative imagery to the hero on tablet; the section is typographic only.
- These choices are engineering judgement only and must not be described as Figma-verified.
