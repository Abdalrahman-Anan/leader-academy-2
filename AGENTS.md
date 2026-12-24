# Permanent engineering rules

- This is the standalone LeaderAcademy Concept 2 project. Never copy Concept 1 source code, assets, components, or tokens.
- Use Next.js 16 App Router, React 19, strict TypeScript, CSS Modules, centralized CSS custom properties, next-intl, and pnpm. Do not introduce Tailwind or dependencies outside this approved stack.
- Use Server Components by default. Add client boundaries only for required browser behavior or interaction.
- Keep routes and layouts in `src/app`, locale infrastructure in `src/i18n`, messages in `messages`, and global CSS infrastructure in `src/styles`.
- Keep page components under `src/components/<page>/`, organized by section (for example, `src/components/home/hero`, `journey-1`, and `journey-2`). Keep route files in `src/app` focused on routing and composition; do not place page components under `src/app`.
- Give each substantial page section its own component file. Keep Journey 01 and Journey 02 in separate files rather than combining both in a single `Journeys.tsx` file.
- Keep each substantial page section's verified research in its own `research/home-*.md` file (for example, `research/home-journey-03.md`, `research/home-journey-04.md`, and `research/home-membership.md`). Each section reference must cover EN/AR Desktop and Mobile from Concept 2 Figma; do not combine new sections into a shared multi-section research document.
- Follow the permanent `Research:` protocol in `research/README.md` for research-only requests. Requests such as `Research: home-journey-05`, `Research: about-team`, or `Research: global-cta, global-footer` authorize read-only Concept 2 Figma research and dedicated `research/*.md` documentation for only the named section(s); they do not authorize application implementation.
- Trigger section entrance animations when the user reaches the section during scrolling, not automatically from a page refresh. Run each section reveal once per page visit and honor reduced-motion preferences.
- Co-locate component-specific `*.module.css` with components. Introduce shared components and feature folders only when real implementation requires them.
- English and Arabic are required. Use the shared next-intl routing/navigation helpers and message catalogs. Derive document language and direction from the validated locale; use logical CSS properties for LTR/RTL compatibility.
- Derive all visual decisions from Concept 2 research. The authoritative incoming documents are `implementation-specs/00-design-system.md` and `research/CONCEPT-2-PROTOTYPE-MAP.md`. Do not research Figma independently or implement the Design System before these are available.
- Define specification-backed visual tokens centrally in `src/styles/theme.css`. Components consume custom properties; theme overrides use `html[data-theme]`. Do not invent theme names, defaults, colors, fonts, spacing, assets, or variants.
- Preserve native keyboard behavior, semantic markup, and focus visibility when implementing approved UI.
- Do not add preview, showcase, fake routes, or placeholder visual components.
- Keep file modifications inside this workspace. Keep pnpm's store, cache, and state workspace-local.
- For the foundation task, `pnpm build` is the only permitted validation. Do not run lint, tests, verify, standalone typechecks, browser checks, screenshots, or manual tests. The owner handles manual visual testing.
- Document implementation status and blockers. Stop after the requested stage; foundation completion does not authorize Design System implementation.

## Tablet responsive design — engineering responsibility

The Figma research currently provides Desktop and Mobile designs only. Tablet-specific designs are not available. Engineering is responsible for designing and implementing the missing Tablet experience.

- The website must be fully responsive across mobile, tablet, laptop, and desktop.
- Treat the actual Figma Desktop and Mobile designs as the two visual reference endpoints. Derive appropriate Tablet layouts from these verified designs.
- Preserve Concept 2's visual identity, design tokens, typography, component styles, and content hierarchy.
- Adapt layouts, grids, spacing, typography, navigation, and component arrangements appropriately for tablet dimensions.
- Use fluid layouts and suitable responsive breakpoints. Avoid simply stretching the mobile design or shrinking the desktop design.
- Prevent horizontal overflow, awkward spacing, clipped content, and unusable interactions.
- Do not invent new branding, colors, typography, or visual styles.
- Do not claim that a Tablet design was verified in Figma when it was actually an engineering adaptation.
- For Tablet-specific design decisions, use professional frontend and responsive design judgment while remaining consistent with the approved Concept 2 design.

## Owner questions and approval

Never silently guess or invent missing project or design requirements. Ask the owner directly and wait for the answer before making an affected decision when encountering:

- Missing or unclear design specifications.
- Unverified colors, assets, content, or typography.
- Conflicting design references.
- Unclear prototype interactions.
- Ambiguous component behavior.
- Important architectural decisions that affect the final result.
- Tablet decisions that cannot reasonably be derived from the Desktop and Mobile references.

The owner is available to answer all necessary questions. Group related questions together, briefly explain why each answer is needed, provide clear options when appropriate, and distinguish blocking questions from minor implementation choices.

Independent work that does not depend on unresolved decisions may continue. Never commit to an uncertain design decision without approval.

## Prototype fidelity

- The approved Concept 2 Figma Prototype is the primary reference for user flows, interactions, navigation, and motion behavior.
- Always prioritize verified prototype behavior when implementing interactions.
- Cross-reference static frames and components for precise visual details.
- Never replace a documented interaction with conventional website behavior simply because it is easier to implement.

## Owner workflow preferences

- The owner performs all manual website and visual testing.
- Do not open a browser or perform manual UI testing.
- Run `pnpm build` only.
- Do not run `pnpm verify`, tests, lint, or separate typecheck commands unless explicitly requested.
- Keep final reports very short: completion status, build result, and blockers only.
- Work on the explicitly assigned task only.
- Stop after completing the assigned task and wait for owner review.

## Section implementation workflow

- For an assigned page-section implementation, read only its verified section research, prototype-map destinations, and the existing components, tokens, messages, and assets it depends on.
- Resolve blocking unknowns with the owner before coding; do not repeat Figma research when the documented reference already answers the question.
- Implement only the assigned sections, reuse existing project patterns, localize EN/AR, record asset provenance and implementation status, then run only the validation permitted for the task.
- **Critical RTL invariant (overrides any Figma frame, screenshot, or research that visually places Arabic content on the left): Arabic copy and Arabic section content must begin and align at the physical right edge (the inline-start edge in RTL). Never reproduce a left-aligned Arabic sentence just because a Figma reference shows it. Preserve the reference's other structure and visual details while correcting this alignment.**
- Use `text-align: start` for right-aligned Arabic text in an RTL context; do not use `text-align: end` for this purpose (`start` is the right edge and `end` is the left edge in RTL). Keep Arabic text direction RTL and let mixed-direction numbers/Latin content use appropriate `<bdi>`/`dir="ltr"` isolation.
- In `flex-direction: column` under `dir="rtl"`, the cross axis is inline: `align-items: flex-start` places content on the right, while `align-items: flex-end` places it on the left. For Arabic section labels, headings, copy blocks, cards, and controls that should start at the right edge, use the RTL-equivalent of `align-items: flex-start` and ensure text containers have the available inline width before applying `text-align: start`; avoid shrink-to-content widths that make alignment appear ineffective.
- Audit every RTL breakpoint and nested flex/grid wrapper, not only the text node. Check the physical bounding-box edge of Arabic labels, headings, paragraphs, card details, and controls so they do not unexpectedly start at the left. Treat an opposite Figma alignment as a reference defect for Arabic copy alignment, not as an implementation target.
- Before finishing, check every generated asset URL against the exact local filename and verify that each expected image, SVG, and responsive variant exists under `public/assets`.
- Keep the requested work scoped; stop after reporting completion, validation, and any blockers for owner review.

## Current Design System implementation gate

Read `implementation-specs/00-design-system.md` carefully alongside `research/CONCEPT-2-PROTOTYPE-MAP.md`. Identify all values marked UNVERIFIED or missing, and ask the owner about decisions that genuinely block accurate implementation. Do not invent missing design details. Proceed with Design System implementation once required decisions are resolved. This authorizes the Design System stage only; do not begin website section implementation. Preserve all existing project instructions and the approved Concept 2 scope.

## Current Design System decisions

- Extract exact radii and component styling from actual Concept 2 Figma components, variants, and variables.
- Export original icons as durable local assets and document their source Figma node IDs. Never draw replacement icons or invent missing component styles. If exact information or export access is unavailable, ask the owner during the work.
- Use `next/font/google` for the exact Figma font families when available through Google Fonts. If a required font is unavailable, ask the owner to provide local font files. Never silently substitute a different font.
- Implement both Night and Day theme styling.
- Implement a theme switcher only if the approved Figma Prototype confirms it.
- Persist the user's theme choice across browser restarts using `localStorage`.
- Respect the documented initial theme from Figma. If the initial theme is unclear, ask the owner.

## Mandatory interactive question workflow

Never save important questions until the end of a task. Whenever an unclear design detail, missing requirement, conflicting specification, or important implementation decision appears:

1. Stop before committing to the uncertain decision.
2. Immediately ask the owner using OpenCode's built-in `question` tool.
3. Present clear, specific multiple-choice options. Put the recommended option first and label it `(Recommended)`.
4. Briefly explain the trade-offs.
5. Allow a custom answer.
6. Wait for the owner's answer before proceeding with the affected decision.

Do not merely write questions in a final report, accumulate unresolved questions until implementation is finished, or substitute assumptions or conventional design patterns for owner decisions. Independent work that does not depend on the pending answer may continue.

Ask questions at the exact point where the decision becomes necessary. Keep each question focused on one decision, grouping related questions only when they genuinely belong together. Do not ask questions already answered by project instructions or Figma, or interrupt the owner for insignificant implementation details safely covered by existing rules. If the built-in question tool is unavailable, ask directly in chat with numbered options and wait for the answer.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
