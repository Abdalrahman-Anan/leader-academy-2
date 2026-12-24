# Design System implementation readiness

Reviewed the Concept 2 Design System specification, prototype map, and source Figma components. The owner's earlier decisions are now applied. Verified, independent Design System foundations and components are implemented; website sections remain out of scope.

## Resolved during this stage

- Extracted exact radii from the Concept 2 variable collection: xs 6px, sm 10px, md 16px, lg 24px, pill 999px. The component board separately verifies the 12px field radius.
- Added verified Night and Day color tokens, spacing tokens, typography tokens, original Figma icons, button variants, text/password fields, and the prototype-confirmed Night/Day switcher.
- The installed Next.js Google Fonts catalog includes Unbounded, Space Grotesk, JetBrains Mono, Readex Pro, and Roboto. Roboto's `symbols` subset is included for the Figma-specified U+20C1 glyph.
- Initial theme is Night. Theme changes are stored in localStorage under `leader-academy-theme`.
- Password reveal is implemented after owner approval. The Sign in prototype documented field focus state transitions but did not document an eye click; the behavior was resolved interactively with the owner.
- Original SVGs are saved under `public/assets/figma/concept-2/`; source node mapping is in `docs/design-system-assets.md`.

## Deferred until their affected implementation stage

- Production URL structure, backend/data semantics, cart persistence, external destinations, and language persistence are not established by the prototype.
- Some mobile and Arabic prototype controls/states are not fully transcribed. Inspect the relevant screen subtree before implementing those flows.
- Form submission outcomes and validation/error/disabled/success variants are not specified. Do not add them without owner approval.
- Tablet breakpoints and universal grid dimensions remain an engineering responsibility: derive them when implementing real screens from the Desktop and Mobile endpoints and record them as engineering adaptations.

`pnpm build` passed after implementation, including production compilation, Next.js TypeScript validation, and static generation for `/en` and `/ar`. No other validation or manual UI testing was run.

## Home navbar and hero stage

Implemented the shared localized navbar in `src/app/[locale]/layout.tsx` and the Home hero in `src/app/[locale]/page.tsx` with `src/components/Navbar.tsx` and `src/app/[locale]/components/Hero.tsx`.

- Desktop: fixed inline-start Zone Rail with original logo/map/zone assets, hover/focus flyout, Escape/outside-leave close behavior, Classes submenu linking to `/classes` and `/timetable`, and fixed HUD with zone chip, language switch, Day/Night switcher, cart, and Get Started.
- Mobile: fixed top bar with logo, zone chip, cart, and map/menu trigger; the map trigger opens a full-height navigation menu containing the zone links plus language and Day/Night theme controls. Fixed bottom scoreboard navigation with inert Prev on Home, Next to `/about`, and Now to `/stadium-map`.
- Hero: original tunnel scene, desktop/mobile scrims, HUD ticks, localized chip/headline/subcopy/CTAs, desktop four-column scoreboard, mobile two-by-two scoreboard, and the verified intro timing sequence with reduced-motion final-state fallback. The intro runs once per Home mount.
- Added centralized tokens in `src/styles/theme.css` for verified chip, utility, rail, and theme-switch geometry, plus a fixed Night-palette `[data-surface='dark']` scope for hero content over the always-dark media so Day mode keeps white title/subcopy, lime accent, readable secondary button, and dark-glass chip in both locales. Theme-aware nav/HUD icons use CSS masks with theme tokens; the Day inactive Night option uses a derived Day-colored export.
- Fixed RTL alignment in hero content, desktop flyout links, and mobile stat cards using inline-start alignment; added a hover bridge between the desktop Classes rail row and its dropdown so the submenu stays reachable across the gap.
- Documented all original and derived assets in `docs/design-system-assets.md`. Theme-switcher Day-active, Night-inactive, and Day Night-inactive exports were derived from the original 40px Figma SVG layers (toggling visibility or applying the verified Day text token) because the original downstream layer exports contained zero-opacity groups and mismatched bounds.

### Approved decisions and remaining items

- Cross-page push/dissolve transitions are deferred until destination screens exist, per owner approval.
- Approved destinations (`/about`, `/services`, `/classes`, `/timetable`, `/trainers`, `/shop`, `/contact`, `/sign-in`, `/stadium-map`, `/cart`) are linked but not implemented in this stage.
- Tablet layouts are engineering adaptations derived from Desktop/Mobile references, not Figma-verified tablet designs.
- Arabic mobile middle headline line uses Readex Pro SemiBold per owner decision because Unbounded lacks Arabic glyphs.
- Mobile inner-page Prev/Next uses the sequential route order; only Home Prev inertness and Home Next/Now destinations were verified in Figma. Back arrow assets are reserved for inner pages.
- Mobile map button opens the mobile navigation menu (owner revision); language/theme controls live inside that menu rather than a second top-bar utility row. Native safe-area insets are used; simulated iOS chrome is intentionally omitted.

`pnpm build` passed for this stage. No other validation or manual UI testing was run.

## Home Journey 03, Journey 04, and Membership stage

Implemented the requested Home sections under `src/components/home/journey-3/`, `journey-4/`, and `membership/`, then composed them after Journey 02 on the Home route.

- Journey 03: localized weekly schedule with keyboard-accessible day buttons, rotating fixed-time classes, SAT status/highlight states, statistics, and the prototype timetable destination. Arabic non-SAT days use fixed times and neutral upcoming statuses per owner decision.
- Journey 04: localized four-reason section with responsive Desktop/Tablet/Mobile layout and logical reading order for Arabic Desktop per owner decision.
- Membership: localized duration/player selectors, all three feature tickets, formula-derived totals, ticket chips, sign-in CTAs, and a mobile snap strip with active dot updates. Uses the approved Arabic Elite description, Readex Pro for Arabic feature text, Roboto Bold formula typography, preserved sibling selector wording, and formula-derived combined totals.
- Shared Journey reveal remains scroll-triggered once per visit and honors reduced motion. Original Journey 03/04 scene assets are local and documented with Figma node provenance in `docs/design-system-assets.md`.
- Added the concise section implementation workflow to `AGENTS.md`.

`pnpm build` passed, including Next.js TypeScript validation and static generation of `/en` and `/ar`. No browser or manual visual testing was run, in line with owner workflow instructions.

## Home Journey 01 and Journey 02 stage

Implemented Journey 01 and Journey 02 on Home in `src/components/home/journey-1/Journey01.tsx` and `src/components/home/journey-2/Journey02.tsx`. Shared scene/reveal primitives and styles live in `src/components/home/shared/`; the path carousel lives with Journey 02.

- Journey 01: original story scene (photo, floodlight/pitch glow phases, edge fade, desktop HUD ticks, chapter 01/04, 25% progress track), About Leader Academy label/title/body, EST. 2023 chip, and About button to `/about`; content is right in EN and left in AR, with mobile scene-first stacking.
- Journey 02: same scene system at chapter 02/04 with 50% progress, Football Paths label/title, Men/Women segment, four-path card (`ball`, `intel`, `match`, `elite`), matching original Men/Women image pairs, tags/name/tagline/description, View More to `/services`, and Previous/count/Next pager with end disabling.
- Motion: section reveal starts once when the section enters the viewport, not on page load; story object reveal runs with a 0.05s delay over 3.40s, section transition 1.10s cubic-bezier(0.22,1,0.36,1), one run per Home visit; reduced-motion and no-script final states.
- Arabic content uses verified RTL wording and Readex Pro typography; Day theme uses derived pager Previous and button-arrow assets while preserved original assets remain for Night.
- Approved decisions: reveal runs once per visit; carousel stops at path 1 and path 4; Women uses the inspected Figma Women visual state and verified shared Game Intelligence copy.
- Carousel drag supports pointer/touch/keyboard-equivalent Previous/Next; semantic section headings, labels, focus styles, and live card info are preserved.
- `pnpm build` passed for this stage. No other validation or manual UI testing was run.
