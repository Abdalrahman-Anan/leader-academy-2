# Concept 2 Global Layout — Footer — Verified Implementation Reference

## Scope, source, and status labels

**Research only.** This document records the verified Concept 2 Figma structure, global placement, content, geometry, typography, assets, states, and prototype interactions for the shared global **Footer** in EN/AR Desktop and Mobile. It does not authorize website UI implementation.

- **Source:** LeaderAcademy Concept 2 Figma file `a8Q68zhOmVIBh9Lx4Nqr0C`; Desktop UI page `153:4`, Mobile UI page `153:5`, Prototype page `153:7`. All inspected nodes belong to Concept 2.
- **Status labels:**
  - **VERIFIED** — read directly from Figma metadata, design context, or interaction records.
  - **DERIVED** — direct summary or interpretation of verified values.
  - **UNVERIFIED** — not determined by the inspected data.
  - **OWNER DECISION** — product/design decision required before implementation.
- **Tablet:** no tablet Figma design exists. Tablet behavior is **UNVERIFIED** and must be an engineering adaptation from Desktop and Mobile, not described as Figma-verified.
- Geometry is in pixels relative to the stated parent unless noted. Raw hex literals and font names quoted below are Figma source captures; runtime implementation must consume centralized CSS custom properties/tokens and existing local font setup.

### Source frames

| Locale / viewport | Prototype Home placement | Final UI reference |
| --- | --- | --- |
| EN Desktop | `184:3394` → Footer `184:3801` at `(96, 6949)`, `1344×665` | `162:2` → Footer `166:107` at `(96, 6999)`, `1344×665` |
| AR Desktop | `184:6192` → Footer `184:6599` at `(0, 6905)`, `1344×671` | No AR final UI frame inspected; prototype is the reference |
| EN Mobile | `184:11344` → Footer `184:11735` at `(0, 7255)`, `390×1228` | `178:2` → Footer `179:272` at `(0, 7255)`, `390×1228` |
| AR Mobile | `184:13545` → Footer `184:13936` at `(0, 6886)`, `390×1225` | No AR final UI frame inspected; prototype is the reference |

## 1. Global placement and reuse — VERIFIED

- The Footer is a **global shared layout component** named `Footer`, not a Home-only section. In each of the four Concept 2 prototype flows (13 screen frames per flow, 52 screen frames total), a Footer instance is present on **12 of 13 screens**; the only screen without it is **Stadium Map** (`184:6026` EN Desktop, `184:13424` EN Mobile, `184:8824` AR Desktop, `184:15636` AR Mobile). **VERIFIED** from prototype metadata.
- On every screen where both are present, the Footer sits immediately after the `Final whistle — CTA` with no vertical gap, occupying the bottom of the prototype screen frame (`CTA bottom = Footer top`). **VERIFIED**.
- Footer dimensions are uniform across prototype screens by locale/viewport:
  - EN Desktop: `1344×665`; AR Desktop: `1344×671`.
  - EN Mobile: `390×1228`; AR Mobile: `390×1225`.
  - English and Arabic Desktop heights differ by `6` px and Mobile heights differ by `3` px due to captured font/line-height wrapping. Preserve the captured responsive structure; exact RTL/LTR metric differences are **VERIFIED** captures.
- Representative repeated Footer instances in the prototype: EN Desktop Home `184:3801`, About `184:4026`, Services `184:4293`, Classes `184:4526`; EN Mobile Home `184:11735`; AR Desktop Home `184:6599`; AR Mobile Home `184:13936`. Repeated instances match the same shared layout structure and content catalog. **VERIFIED for inspected frames; exact copy of every repeated instance not individually transcribed**.

## 2. Structure and geometry — VERIFIED

### 2.1 Root layout

| Locale / viewport | Root | Root styling and padding | Columns region | Divider | Bottom region | Wordmark wrap |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `1344×665` | `bg/surface` `#0c1322`; `1px` top border `border/default` `#1c2740`; padding top `80`, bottom `40`, x `64`; column gap `56`; `items-start` | `(64,81)`, `1216×229`; row flex, gap `48`, `items-start` | `(64,366)`, `1216×1` | `(64,423)`, `1216×38`; row, `items-center`, `justify-between` | `(64,517)`, `1216×108`; centered row |
| AR Desktop | `1344×671` | Same surface/border; padding top `80`, bottom `40`, x `64`; column gap `56`; `items-end` | `(64,81)`, `1216×235`; row flex, gap `48`, `items-start`, `justify-end` | `(64,372)`, `1216×1` | `(64,429)`, `1216×38`; row, `items-center`, `justify-between` | `(64,523)`, `1216×108`; centered row |
| EN Mobile | `390×1228` | Same surface/border; padding top `48`, bottom `40`, x `24`; column gap `36`; `items-start` | `(24,49)`, `342×919`; column flex, gap `32`, `items-start` | `(24,1004)`, `342×1` | `(24,1041)`, `342×82`; column, `items-start`, `justify-between` | `(24,1159)`, `342×29`; centered row |
| AR Mobile | `390×1225` | Same surface/border; padding top `48`, bottom `40`, x `24`; column gap `36`; `items-end` | `(24,49)`, `342×914`; column flex, gap `32`, `items-end` | `(24,999)`, `342×1` | `(24,1036)`, `342×84`; column, `items-end`, `justify-between` | `(24,1156)`, `342×29`; centered row |

- Captured root/content starts at `y=81` Desktop and `y=49` Mobile because the root `80/48` px top padding follows the `1px` top border. **VERIFIED**.

### 2.2 Desktop columns

| Locale | Column order left-to-right | Column geometry relative to Columns |
| --- | --- | --- |
| EN Desktop | Brand → Explore → Contact → Newsletter | Brand `(0,0) 250×146`; Explore `(298,0) 150×229`; Contact `(496,0) 250×229`; Newsletter `(794,0) 422×175` |
| AR Desktop | Newsletter → Contact → Explore → Brand (mirrored) | Newsletter `(0,0) 422×178`; Contact `(470,0) 250×235`; Explore `(768,0) 150×235`; Brand `(966,0) 250×147` |

### 2.3 Mobile stacked columns

All Mobile columns are `342` wide and full-width within the `24` px inline padding:

| Locale | Brand | Explore | Contact | Newsletter |
| --- | --- | --- | --- | --- |
| EN Mobile | `y=0`, `342×146` | `y=178`, `342×229` | `y=439`, `342×229` | `y=700`, `342×219` |
| AR Mobile | `y=0`, `342×147` | `y=179`, `342×235` | `y=446`, `342×235` | `y=713`, `342×201` |

### 2.4 Brand, Social, and logo geometry

- **Brand column:** column flex, gap `14`, `items-start` on EN and `items-end` on AR.
- **Logo badge:** `52×52` white container, radius `26`; inner `36×36` image at local `(8,8)` on EN (right `8px` in RTL captures). **VERIFIED**.
- **Brand description:** sits below logo (`y=66` in EN Desktop; AR Desktop `y=66` relative Brand; Mobile positions follow 52px logo + 14px gap). **VERIFIED**.
- **Social row:** `206×44` with `4` circular buttons, each `44×44`, radius `22`, `1px` border `border/strong` `#2c3a58`, gap `10`; each icon is `18×18` centered at `(13,13)`. **VERIFIED**.
  - EN Desktop: Social at Brand `(0,102)`; children left-to-right at x `0`, `54`, `108`, `162`: **Facebook, Instagram, YouTube, TikTok**.
  - EN Mobile: Social at Brand `(0,102)`; same order and child x positions.
  - AR Desktop: Social at Brand `(44,103)`; source children at x `0`, `54`, `108`, `162` in order **TikTok, YouTube, Instagram, Facebook** — visually mirrored from EN so TikTok is leftmost and Facebook is rightmost/leading in RTL.
  - AR Mobile: Social at Brand `(136,103)`; same mirrored child order/positions.
- **Explore column:** heading + 5 links; column flex, gap `14`, `items-start` (EN) / `items-end` (AR), width `150` Desktop and `342` Mobile.
- **Contact column:** heading + 6 text rows; column flex, gap `14`, `items-start` (EN) / `items-end` (AR), width `250` Desktop and `342` Mobile.
- **Newsletter column:** heading + intro + email row + agree row; column flex, gap `14`, `items-start` (EN) / `items-end` (AR); Desktop width `422`, Mobile `342`.

### 2.5 Newsletter geometry

| Locale / viewport | Newsletter box | Email row | Subscribe button (inside Email row) | Agree row | Checkbox (inside Agree row) |
| --- | --- | --- | --- | --- | --- |
| EN Desktop | `(794,0) 422×175` | `(0,79) 422×60` | `(263,6) 152×48` | `(0,153) 422×22` | `(0,3) 16×16` |
| AR Desktop | `(0,0) 422×178` | `(0,81) 422×60` | `(7,6) 126×48` | `(0,155) 422×23` | `(406,3.5) 16×16` |
| EN Mobile | `(0,700) 342×219` | `(0,101) 342×60` | `(183,6) 152×48` | `(0,175) 342×44` | `(0,14) 16×16` |
| AR Mobile | `(0,713) 342×201` | `(0,104) 342×60` | `(7,6) 126×48` | `(0,178) 342×23` | `(326,3.5) 16×16` |

- **Email row:** `60` high, `bg/raised` `#121b2e`, `1px` `border/default` `#1c2740`, radius `999`, gap `8`, padding: EN `left 18`, `right 6`, vertical `6`; AR mirrored `right 18`, `left 6`, vertical `6`.
- **Subscribe button:** `48` high, radius `999`, padding x `26`, gap `12`, `accent/default` fill `#c8ff2e`, `accent/on` text `#060a12`; EN width `152`, AR width `126`; EN label then arrow `15×14`; AR arrow `15×14` then label.
- **Checkbox:** `16×16`, radius `4`, `1.5px` border `border/strong` `#2c3a58`, transparent interior in capture; no visible check mark or state variants in the Footer instances inspected. **VERIFIED**.
- **Agree row:** horizontal flex, gap `10`, `items-center`; EN checkbox first then text; AR text then checkbox on the right (source flex `justify-end` + RTL layout).

### 2.6 Bottom region and wordmark

- **Bottom region:** at Desktop `1216×38` with legal text and payment methods on one row; EN legal is left (`x=0`) and Payment methods at `x=884` (`332×38`); AR Payment methods at `x=0` (`332×38`) and legal aligned right. **VERIFIED**.
- **Mobile Bottom:** EN `342×82`: legal starts at top and Payment methods at `(0,44)`, `332×38`; AR `342×84`: legal at top right and Payment methods at `(10,46)`, `332×38`. **VERIFIED**.
- **Payment methods:** flex row, gap `8`; five badges, each `60×38`, radius `8`, `1px` border `#00000014`, total width `332`. Four badges use white background; Amex uses `#2e77bc`. **VERIFIED**.
  - EN visual order (left-to-right): **Visa, Mastercard, Apple Pay, mada, Amex**.
  - AR visual order (left-to-right): **Amex, mada, Apple Pay, Mastercard, Visa** (mirrored; Visa is rightmost/leading in RTL).
  - Captured badge node IDs in EN Desktop: Visa `166:165`, Mastercard `166:167`, Apple Pay `166:172`, mada `166:176`, Amex `166:180`.
- **Wordmark wrap:** centered flex row. Wordmark text is `LEADER ACADEMY` (EN) / `ليدر أكاديمي` (AR), `text/primary`, `opacity: 0.08` (`opacity-8`), centered, `white-space: nowrap`. Desktop `104px` Unbounded SemiBold, lh `1.04`, tracking `-2%`, box `1216×108`; Mobile `28px` Unbounded SemiBold, lh `1.04`, tracking `-2%`, box `342×29`. **VERIFIED** source font assignment.

## 3. Copy — VERIFIED

### 3.1 Brand and social

| Element | EN | AR |
| --- | --- | --- |
| Brand description | `Leader Academy established 2023.` | `ليدر أكاديمي تأسست عام 2023.` |
| Social icons (logical/leading order) | Facebook, Instagram, YouTube, TikTok | Facebook, Instagram, YouTube, TikTok (visual left-to-right in captured RTL frame: TikTok, YouTube, Instagram, Facebook) |

### 3.2 Explore column

| Order | EN | AR |
| --- | --- | --- |
| Heading | `Explore` | `استكشف` |
| 1 | `About` | `من نحن` |
| 2 | `Services` | `الخدمات` |
| 3 | `Classes` | `الفئات التدريبية` |
| 4 | `Meet the Team` | `تعرّف على الفريق` |
| 5 | `Shop` | `المتجر` |

### 3.3 Contact column

| Element | EN | AR |
| --- | --- | --- |
| Heading | `Contact Information` | `معلومات التواصل` |
| Address line 1 | `Startup Hub, Diriyah,` | `مركز الشركات الناشئة، الدرعية،` |
| Address line 2 | `Riyadh, Saudi Arabia` | `الرياض، المملكة العربية السعودية` |
| Help prompt | `Need any help?` | `تحتاج إلى مساعدة؟` |
| Email | `info@anansky.net` | `info@anansky.net` |
| Phone | `+966 57 360 9846` | `+966 57 360 9846` |

- Email and phone are `text/primary`; address and help prompt are `text/muted`. **VERIFIED**.

### 3.4 Newsletter column

| Element | EN | AR |
| --- | --- | --- |
| Heading | `Sign up for our newsletter` | `اشترك في نشرتنا البريدية` |
| Intro | `Get class updates, offers, and gym news in your inbox.` | `احصل على تحديثات الحصص والعروض وأخبار النادي في بريدك.` |
| Email placeholder | `Enter Email Address` | `أدخل بريدك الإلكتروني` |
| Subscribe button | `Subscribe` | `اشترك` |
| Agree text | `I agree to receive updates and accept the Privacy Policy.` | `أوافق على تلقي التحديثات وأقبل سياسة الخصوصية.` |

### 3.5 Bottom legal copy

| Locale | Captured legal string |
| --- | --- |
| EN | `© 2026 Anan Sustainability. All rights reserved   ·   Terms & Conditions   ·   Privacy Policy` (Desktop `white-space: pre`; Mobile `white-space: pre-wrap`) |
| AR | `© 2026 Anan Sustainability. جميع الحقوق محفوظة   ·   الشروط والأحكام   ·   سياسة الخصوصية` (Desktop `white-space: pre`; Mobile `white-space: pre-wrap`) |

## 4. Typography — VERIFIED

| Element | EN Desktop / Mobile | AR Desktop / Mobile |
| --- | --- | --- |
| Brand description | `14px` Space Grotesk Regular, lh `1.55`, `text/muted` | `13px` Readex Pro Regular, lh `1.75`, `text/muted`, `HEXP 0` |
| Explore / Contact / Newsletter headings | `22px` Unbounded Medium, lh `1.3`, tracking `-0.5%`, `text/primary` | `20px` Readex Pro Medium, lh `1.5`, `text/primary`, `HEXP 0` |
| Explore links / Contact rows | `16px` Space Grotesk Regular, lh `1.6`, muted (email/phone primary) | `15px` Readex Pro Regular, lh `1.8`, muted (email/phone primary), `HEXP 0` |
| Newsletter intro | `14px` Space Grotesk Regular, lh `1.55`, muted | `13px` Readex Pro Regular, lh `1.75`, muted, `HEXP 0` |
| Email placeholder | `16px` Space Grotesk Regular, lh `1.6`, muted | `15px` Readex Pro Regular, lh `1.8`, muted, `HEXP 0` |
| Subscribe label | `15px` Space Grotesk Bold, lh `1`, `accent/on` | `15px` Readex Pro SemiBold, lh `1.2`, `accent/on`, `HEXP 0` |
| Agree text | `14px` Space Grotesk Regular, lh `1.55`, muted | `13px` Readex Pro Regular, lh `1.75`, muted, `HEXP 0` |
| Bottom legal | `14px` Space Grotesk Regular, lh `1.55`, muted | `13px` Readex Pro Regular, lh `1.75`, muted, `HEXP 0` |
| Wordmark Desktop | `104px` Unbounded SemiBold, lh `1.04`, tracking `-2%`, `text/primary`, `opacity 8%` | Same family/size/line-height/tracking assigned in source to `ليدر أكاديمي`; see open items |
| Wordmark Mobile | `28px` Unbounded SemiBold, lh `1.04`, tracking `-2%`, `text/primary`, `opacity 8%` | Same assigned in source to `ليدر أكاديمي`; see open items |

- AR design-context captures set `dir="auto"` on Arabic text and `fontVariationSettings: '"HEXP" 0'` on Readex Pro nodes. **VERIFIED**.
- EN Mobile typography mirrors EN Desktop values; AR Mobile typography mirrors AR Desktop values except wordmark size as listed. **VERIFIED**.

## 5. Assets — VERIFIED source exports

Temporary Figma export filenames identify originals; they are not runtime URLs. Record local filenames and node provenance when exporting.

| Figma export file | Use |
| --- | --- |
| `0b4f7206c8f16a93.png` | Brand logo image inside the white `52×52` badge (`36×36`) |
| `63ad450005f26738.svg` | Facebook social icon (`18×18`) |
| `8138c1821364afcc.svg` | Instagram social icon (`18×18`) |
| `55f13451fde9ad02.svg` | YouTube social icon (`18×18`) |
| `639ff68feb979a34.svg` | TikTok social icon (`18×18`) |
| `dd0e776832f1cee4.svg` | EN Subscribe button arrow (`15×14`) |
| `150d78fad9129035.svg` | AR Subscribe button arrow (`15×14`) |
| `4cc4ee5633fc945e.svg` | Payment badge logo mark source (Mastercard badge capture; verify per-badge mapping) |
| `60e42d62b31bd5de.svg` | Apple Pay badge Apple mark source |

- Existing Concept 2 social icons and button arrows are already mapped locally in `docs/design-system-assets.md` (`facebook.svg`, `instagram.svg`, `youtube.svg`, `tiktok.svg`, `arrow-en.svg`, `arrow-ar.svg`). Reuse existing local assets only after verifying pixel/byte identity; do not redraw or recolor original icons. **DERIVED / implementation check**.
- Payment badges also include vector/text marks (Visa wordmark, Mastercard circles, Apple Pay wordmark, mada bars/wordmark, Amex wordmark/background `#2e77bc`). Complete per-badge local asset mapping is pending implementation. **UNVERIFIED local mapping**.

## 6. Interactions and motion — VERIFIED

### 6.1 Explore links

All five Explore links use `ON_CLICK` → `NAVIGATE_TO`, transition `PUSH`, `0.70 s`, cubic-bezier `(0.22, 1, 0.36, 1)`, `matchLayers: true`.

| Locale / viewport | About | Services | Classes | Meet the Team | Shop | Push direction |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop | `184:3856` | `184:4186` | `184:4439` | `184:5007` | `184:5209` | `LEFT` |
| AR Desktop | `184:6654` | `184:6984` | `184:7237` | `184:7805` | `184:8007` | `RIGHT` |
| EN Mobile | `184:11787` | `184:12055` | `184:12241` | `184:12665` | `184:12830` | `LEFT` |
| AR Mobile | `184:13999` | `184:14267` | `184:14453` | `184:14877` | `184:15042` | `RIGHT` |

- Link labels are interactive anchors in Figma (`cursor: pointer` / `<a>` wrappers; EN Desktop source stores link rows under Explore and AR stores them as anchor wrappers). Destinations are prototype screen frames. **VERIFIED**.

### 6.2 Subscribe button hover

| Locale | Trigger | Action | Target | Transition |
| --- | --- | --- | --- | --- |
| EN Desktop and EN Mobile | `ON_HOVER` | `CHANGE_TO` | `159:18` | Smart Animate `0.25 s` |
| AR Desktop and AR Mobile | `ON_HOVER` | `CHANGE_TO` | `159:40` | Smart Animate `0.25 s` |

- The hover transition targets a button state variant; exact visual deltas of that hover variant were not separately transcribed. **UNVERIFIED visuals / VERIFIED transition record**.
- No `ON_CLICK` record exists on `Button / Subscribe`; no form submit behavior is documented. **VERIFIED absence in inspected interaction records**.

### 6.3 Elements without recorded interactions

No interaction records were found for:

- Social icon buttons/containers (Facebook, Instagram, YouTube, TikTok).
- Email row / placeholder text / email input area.
- Checkbox or Agree row.
- Contact email (`info@anansky.net`) or phone (`+966 57 360 9846`).
- Bottom legal text or terms/privacy spans.
- Payment method badges.
- Footer root (no scroll reveal, hover state, or load animation is recorded). **VERIFIED absence in inspected records**.

## 7. Open items and owner decisions

| Item | Status | Notes |
| --- | --- | --- |
| Newsletter behavior | **OWNER DECISION / UNVERIFIED** | Figma has no submit interaction, validation, error/success/loading/disabled states, or real input semantics; the placeholder is plain text in captures. Decide form submission endpoint/behavior, required fields, privacy/consent handling, and validation before implementation. Do not invent backend behavior. |
| Social, contact, and legal link destinations | **UNVERIFIED / OWNER DECISION** | No click/external URL interactions exist for social icons, email/phone, terms, privacy, or payment badges. Decide production URLs/link targets and accessible names. |
| Legal copyright naming | **OWNER DECISION** | Captured copy reads `© 2026 Anan Sustainability. All rights reserved` / `جميع الحقوق محفوظة` and uses `info@anansky.net`, while brand copy says Leader Academy. Confirm whether this is intentional source copy or should be updated; do not silently change. |
| AR wordmark font support | **OWNER DECISION / implementation check** | AR wordmark text `ليدر أكاديمي` is assigned `Unbounded SemiBold` in source at Desktop `104px` / Mobile `28px`. Verify Arabic glyph availability/fallback or approve Readex Pro consistent with other approved Arabic display decisions. |
| Subscribe hover/focus/pressed/disabled visuals | **UNVERIFIED / OWNER DECISION** | Only hover `CHANGE_TO` targets `159:18` (EN) / `159:40` (AR) with Smart Animate `0.25 s` are recorded. Inspect/approve visual hover deltas and define keyboard focus/pressed/disabled styles using existing design-system button states. |
| Social icon visual order in RTL | **VERIFIED source capture** | AR frames mirror the social row (TikTok leftmost → Facebook rightmost; Facebook is leading in RTL reading order). Ensure implementation preserves the captured RTL order rather than assuming English DOM order. |
| Payment badge semantics and mapping | **UNVERIFIED / OWNER DECISION** | Source badges are static `60×38` logo boxes (Visa, Mastercard, Apple Pay, mada, Amex), no links. Confirm whether badges are purely decorative or need accessible labeling/links, and map each original badge asset locally. |
| Day theme values | **UNVERIFIED** | Inspected Footer frames are Night/default captures. Day-theme surface/border/text/wordmark opacity behavior must use approved theme tokens; do not hard-code captured Night hex fallbacks. |
| Footer omission on Stadium Map | **VERIFIED prototype / OWNER DECISION for production** | In Concept 2 prototype, Stadium Map screens omit both CTA and Footer. Confirm whether production Stadium Map should likewise be footer-less or use the global Footer. |
| Mobile/Desktop height differences | **VERIFIED capture / implementation check** | Footer root heights differ by locale (`665` vs `671` Desktop; `1228` vs `1225` Mobile) because of captured typography wrapping. Do not clamp to a single fixed height that clips Arabic text or mobile legal copy; verify responsive flow. |
| Tablet layout | **UNVERIFIED / OWNER DECISION** | No tablet Figma frame exists. Engineering must adapt Desktop and Mobile endpoints intentionally; do not label Tablet as Figma-verified. |
| Local asset mapping | **UNVERIFIED / implementation pending** | Temporary Figma export identifiers are recorded above. Complete local filenames and original node provenance when exporting, especially for payment badges. |
