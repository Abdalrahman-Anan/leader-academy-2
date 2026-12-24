# Concept 2 Global Layout — Final Whistle CTA — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, global placement, content, geometry, states, motion, assets, and prototype interactions for the shared **Final whistle — CTA** layout component in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals and font names quoted below are Figma source captures; runtime implementation must consume centralized CSS custom properties/tokens and existing local font setup.

### Source frames and state variants

| Locale / viewport | Prototype Home placement | Prototype component/state frame | Hidden state | Shown state | Final UI reference |
| --- | --- | --- | --- | --- | --- |
| EN Desktop | `184:3394` → `193:23228` at `(96, 6309)`, `1344×640` | `193:23228` | `193:23205` (`1344×640`) | `193:23216` (`1344×640`) | `162:2` → `165:295` at `(96, 6359)`, `1344×640` |
| AR Desktop | `184:6192` → `196:26331` at `(0, 6265)`, `1344×640` | `196:26330` | `196:26308` (`1344×640`) | `196:26319` (`1344×640`) | No AR final UI frame inspected; prototype is the reference |
| EN Mobile | `184:11344` → `196:29314` at `(0, 6695)`, `390×560` | `196:29313` | `196:29291` (`390×560`) | `196:29302` (`390×560`) | `178:2` → `179:259` at `(0, 6695)`, `390×560` |
| AR Mobile | `184:13545` → `196:32296` at `(0, 6326)`, `390×560` | `196:32295` | `196:32273` (`390×560`) | `196:32284` (`390×560`) | No AR final UI frame inspected; prototype is the reference |

## 1. Global placement and reuse — VERIFIED

- The CTA is a **global shared layout component**, not a Home-only section. In each of the four Concept 2 prototype flows (13 screen frames per flow, 52 screen frames total), a CTA instance is present on **12 of 13 screens**; the only screen without it is **Stadium Map** (`184:6026` EN Desktop, `184:13424` EN Mobile, `184:8824` AR Desktop, `184:15636` AR Mobile). **VERIFIED** from prototype metadata.
- Every prototype screen that has a CTA places it immediately before the Footer, with no vertical gap: for Home, CTA bottom equals Footer top in all four flows (`6309+640=6949`, `6265+640=6905`, `6695+560=7255`, `6326+560=6886`). **VERIFIED**.
- CTA dimensions are uniform across every prototype screen where present:
  - EN Desktop and AR Desktop: `1344×640`, inset `96` px from the `1440` frame edges on Desktop.
  - EN Mobile and AR Mobile: `390×560`, full frame width.
- Representative repeated instances: EN Desktop Home `193:23228`, About `198:26999`, Services `198:27885`; EN Mobile Home `196:29314`, About `199:28540`; AR Desktop Home `196:26331`, About `199:23601`; AR Mobile Home `196:32296`, About `199:32406`.
- Content is identical across inspected Home/About/Services/Product/Contact/Sign-in representative instances: `LEADER ACADEMY`, `READY TO KICK THINGS OFF WITH LEADER ACADEMY?`, `Reserve your spot today`, `JOIN NOW` (and AR equivalents below). No page-specific CTA copy was found in the inspected instances. **VERIFIED for inspected instances**.
- The component is named `Final whistle — CTA` in Figma. The CTA button's prototype destination is **Sign in**, not a separate checkout/join page. **VERIFIED**.

## 2. Structure and layers — VERIFIED

All four variants share the same layer order:

1. **Root:** `bg/page` (`#060a12` fallback) full-bleed section.
2. **Scene image:** `Image / scene-floodlights`, full-bleed `object-fit: cover`.
3. **Scrim:** full-bleed vertical gradient from `#060a1233` at top, through `#060a1299` at `55%`, to `#060a12f2` at bottom.
4. **Content:** centered column (`items-center`) containing Section label → Title → Subtitle → `Button / JOIN NOW`.
5. **HUD ticks:** original vector overlay inset `28` px on Desktop, `16` px on Mobile.

- Background root fallback captured as `--bg/page: #060a12`; text/button tokens `--text/primary: #eef3ff`, `--text/muted: #8b97ae`, `--text/accent: #c8ff2e`, `--accent/default: #c8ff2e`, `--accent/on: #060a12`. **VERIFIED raw captures**; use approved theme tokens at runtime.

### Copy — VERIFIED

| Element | EN | AR |
| --- | --- | --- |
| Section label | `LEADER ACADEMY` | `ليدر أكاديمي` |
| Title | `READY TO KICK THINGS OFF WITH LEADER ACADEMY?` | `جاهز تبدأ رحلتك مع ليدر أكاديمي؟` |
| Subtitle | `Reserve your spot today` | `احجز مكانك اليوم` |
| Button | `JOIN NOW` | `انضم الآن` |

- EN label appears after an accent dot; AR label appears before the accent dot on the right. **VERIFIED**.
- EN button places the arrow after the label; AR button places the arrow before the label. **VERIFIED**.

## 3. Typography and styling — VERIFIED

| Element | EN Desktop | EN Mobile | AR Desktop | AR Mobile |
| --- | --- | --- | --- | --- |
| Section label dot | `8×8`, radius `2`, `accent/default` | Same | Same, to the right of label | Same, to the right of label |
| Section label | `12px` JetBrains Mono Medium, lh `1.4`, tracking `8%`, uppercase, `text/accent`; gap `10` | Same | `12px` Readex Pro Medium, lh `1.5`, `text/accent`, `fontVariationSettings: "HEXP" 0`; gap `10` | Same |
| Title | `52px` Unbounded SemiBold, lh `1.1`, tracking `-1.5%`, `text/primary`, centered | `28px` Unbounded SemiBold, lh `1.18`, tracking `-0.8%`, `text/primary`, centered | `42px` Readex Pro SemiBold, lh `1.42`, `text/primary`, centered, `HEXP 0` | `25px` Readex Pro SemiBold, lh `1.45`, `text/primary`, centered, `HEXP 0` |
| Subtitle | `19px` Space Grotesk Regular, lh `1.6`, `text/muted`, centered | `16px` Space Grotesk Regular, lh `1.6`, `text/muted`, centered | `17px` Readex Pro Regular, lh `1.8`, `text/muted`, centered, `HEXP 0` | `15px` Readex Pro Regular, lh `1.8`, `text/muted`, centered, `HEXP 0` |
| Button | `accent/default` bg, `accent/on` text, radius `999`, height `54`, padding x `26`, gap `12`; `15px` Space Grotesk Bold, lh `1`; arrow `15×14` after label | Same | Same shell; `15px` Readex Pro SemiBold, lh `1.2`, `HEXP 0`; arrow `15×14` **before** label | Same as AR Desktop |
| HUD ticks inset | `28` px | `16` px | `28` px | `16` px |

## 4. Geometry — VERIFIED

Coordinates below are relative to the section root for root children and relative to Content for Content children. Hidden content is at the same x/width/height as Shown but shifted `48px` down and `opacity-0`.

### 4.1 Shown geometry

| Locale / viewport | Root | Content | Section label | Title | Subtitle | Button | HUD ticks |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `1344×640` | `(222,206.5)`, `900×287`, gap `24` | `(384,0)`, `132×17`; Dot `(0,4.5) 8×8`; Label `(18,0) 114×17` | `(0,41)`, `900×114` | `(336.5,179)`, `227×30` | `(375,233)`, `150×54` | `(28,28)`, `1288×584` |
| AR Desktop | `1344×640` | `(222,206.5)`, `900×235`, gap `24`, right aligned | `(408.5,0)`, `83×18`; Label `(0,0) 65×18`; Dot `(75,5) 8×8` | `(0,42)`, `900×60` | `(385,126)`, `130×31` | `(378.5,181)`, `143×54` | `(28,28)`, `1288×584` |
| EN Mobile | `390×560` | `(24,178.5)`, `342×283`, gap `18` | `(105,0)`, `132×17`; Dot `(0,4.5) 8×8`; Label `(18,0) 114×17` | `(0,35)`, `342×132` | `(75.5,185)`, `191×26` | `(96,229)`, `150×54` | `(16,16)`, `358×528` |
| AR Mobile | `390×560` | `(24,178.5)`, `342×225`, gap `18`, right aligned | `(129.5,0)`, `83×18`; Label `(0,0) 65×18`; Dot `(75,5) 8×8` | `(0,36)`, `342×72` | `(114,126)`, `114×27` | `(99.5,171)`, `143×54` | `(16,16)`, `358×528` |

### 4.2 Hidden geometry — VERIFIED

| Locale / viewport | Content top / state |
| --- | --- |
| EN Desktop, AR Desktop | Hidden `top=254.5`, `opacity-0`; Shown `top=206.5`, `opacity-1` (`48px` rise + fade) |
| EN Mobile, AR Mobile | Hidden `top=226.5`, `opacity-0`; Shown `top=178.5`, `opacity-1` (`48px` rise + fade) |

- Scene image, scrim, and HUD ticks remain in place across Hidden/Shown; only Content moves and fades. **VERIFIED**.

## 5. Assets — VERIFIED source exports

Temporary Figma export filenames identify the originals; they are not runtime URLs. Document local filenames/provenance when exporting for implementation.

| Figma export file | Use |
| --- | --- |
| `564fc094502afe01.png` | `Image / scene-floodlights` background scene, all variants |
| `dd0e776832f1cee4.svg` | EN button arrow (`15×14`) |
| `150d78fad9129035.svg` | AR button arrow (`15×14`) |
| `817fc9d6cab14a0d.svg` | Desktop HUD ticks (`1288×584` at inset `28`) |
| `7983349411aedbec.svg` | Mobile HUD ticks (`358×528` at inset `16`) |

- Reuse existing Concept 2 local scene/arrow/tick assets only after verifying the exported bytes match; do not recolor or redraw. **DERIVED / implementation check**.

## 6. Motion and transitions — VERIFIED

### 6.1 Reveal state change

- **EN Desktop / AR Desktop:** root has both `MOUSE_ENTER` (delay `0`) and `AFTER_DELAY` `4 s` triggers, each performing `CHANGE_TO` the Shown state with **Smart Animate `0.90 s`** and cubic-bezier `(0.22, 1, 0.36, 1)`. **VERIFIED**.
- **EN Mobile / AR Mobile:** root has `AFTER_DELAY` `0.35 s` triggering `CHANGE_TO` the Shown state with the same **Smart Animate `0.90 s`** and cubic-bezier `(0.22, 1, 0.36, 1)`; no `MOUSE_ENTER` trigger is present. **VERIFIED**.
- Hidden and Shown variants both carry the button click navigation; no other state transitions exist in the inspected records. **VERIFIED**.

### 6.2 Button navigation

| Locale / viewport | Trigger | Destination | Transition |
| --- | --- | --- | --- |
| EN Desktop | `ON_CLICK` on `Button / JOIN NOW` | Sign in `184:5746` | `PUSH` `LEFT`, `0.70 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `matchLayers: true` |
| AR Desktop | Same | Sign in `184:8544` | `PUSH` `RIGHT`, `0.70 s`, same easing, `matchLayers: true` |
| EN Mobile | Same | Sign in `184:13254` | `PUSH` `LEFT`, `0.70 s`, same easing, `matchLayers: true` |
| AR Mobile | Same | Sign in `184:15466` | `PUSH` `RIGHT`, `0.70 s`, same easing, `matchLayers: true` |

- Prototype destinations are Concept 2 screen frames; production route behavior is defined by the project prototype map/owner decisions, not by these Figma IDs. **DERIVED**.

## 7. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| Reveal trigger vs project scroll-entry rule | **OWNER DECISION** | Figma uses Desktop `MOUSE_ENTER` plus `4 s` timer and Mobile `0.35 s` after load. Project rules require scroll-entry reveal once per visit and reduced-motion support. Recommended: reveal once when the CTA scrolls into view, with reduced-motion final state; confirm before implementation. |
| Global CTA copy vs page-specific CTA | **OWNER DECISION** | Inspected repeated instances use the same `LEADER ACADEMY` / `READY TO KICK THINGS OFF...` copy and `JOIN NOW` destination on all pages except Stadium Map. Confirm whether the CTA should remain identical globally on every screen or vary by page in production. |
| `JOIN NOW` destination semantics | **VERIFIED prototype / OWNER DECISION for production** | Prototype `JOIN NOW` always navigates to Sign in, not a separate registration/join flow. Confirm production destination/authentication behavior; do not invent a new route from the prototype frame alone. |
| Reveal "Final whistle" timing vs section order | **DERIVED / implementation check** | CTA is placed directly before Footer and uses `AFTER_DELAY` + `MOUSE_ENTER`; when implemented as a scroll-entry reveal, ensure it does not restart on refresh/theme change and respects reduced motion. |
| Source asset reuse and Day theme | **UNVERIFIED** | Inspected CTA frames are Night/default captures with always-dark scene. Confirm Day-theme text/button token behavior through the approved design system; verify scene/arrow/tick assets match existing local Concept 2 files before reuse. |
| Keyboard/focus/ARIA behavior | **UNVERIFIED** | Prototype records only hover/click transitions. Preserve native button/anchor semantics, keyboard activation, and visible focus styles per project rules; do not invent hover/pressed visuals not specified by approved components. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering must adapt the `1344×640` Desktop and `390×560` Mobile endpoints intentionally; do not label Tablet as Figma-verified. |
| Local asset mapping | **UNVERIFIED / implementation pending** | Temporary Figma export identifiers are recorded above. Local filenames and source node IDs must be documented when exporting during implementation. |
