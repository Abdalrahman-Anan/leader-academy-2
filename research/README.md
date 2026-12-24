# Research Workflow — Permanent `Research:` Protocol

This directory holds verified Concept 2 Figma research references, one substantial section or global layout component per file. This protocol is research-only: a `Research:` request authorizes read-only Figma inspection and documentation, not app implementation, Figma edits, or changes to unrelated sections.

## Request syntax

Send a request beginning with `Research:` followed by one or more section slugs:

- `Research: home-journey-05` — one Home section.
- `Research: about-team` — one section on another page.
- `Research: global-cta, global-footer` — multiple global/shared components; write one file per component.

The request should identify the page/section clearly (for example `Home — Journey 05` or `About Us — Team`). If a slug is genuinely ambiguous, ask the owner for the exact page/section before starting.

## Output file mapping

| Requested slug pattern | Output file | Examples |
| --- | --- | --- |
| `home-<section>` | `research/home-<section>.md` | `Research: home-journey-05` → `research/home-journey-05.md` |
| `<page>-<section>` | `research/<page>-<section>.md` | `Research: about-team` → `research/about-team.md` |
| `global-<component>` / shared layout | `research/layout-<component>.md` | `Research: global-cta, global-footer` → `research/layout-cta.md` and `research/layout-footer.md` |

- Keep each substantial section's research in its own file. Do not combine multiple sections into one shared research document.
- If the owner explicitly requests a different filename or a non-substantial minor item, follow that scoped instruction.

## Required research workflow

1. Read `research/README.md`, `AGENTS.md`, `research/CONCEPT-2-PROTOTYPE-MAP.md`, `implementation-specs/00-design-system.md`, `docs/design-system-assets.md`, and any existing research for the same section/page that is needed for context.
2. Inspect **only** the requested Concept 2 section/component in Figma using read-only tools. Ignore Concept 1/3 pages and do not edit Figma.
3. Cover **EN and AR** across **Desktop and Mobile** reference frames. Record exact frame/instance/state node IDs and page/frame placement.
4. Record verified facts for:
   - Layout, hierarchy, structure, dimensions, coordinates, spacing, alignment, radii, borders, effects/shadows.
   - All visible copy in EN and AR, including labels, chips, placeholders, legal text, and values/currency glyphs.
   - Typography and styling mapped to existing centralized design-system tokens rather than duplicating the design system.
   - Original assets (temporary export identifiers or local mappings), with source node IDs when available; never draw replacement icons or invent styles.
   - All states, state differences, animations, triggers, timings, easings, and prototype interactions/destinations.
   - Global/shared reuse and variants across pages where applicable, plus responsive differences.
5. Use the established status labels:
   - **VERIFIED** — directly read from Figma metadata, design context, or interaction records.
   - **DERIVED** — direct summary or interpretation of verified values.
   - **UNVERIFIED** — not determined by inspected data.
   - **OWNER DECISION** — requires product/design approval before implementation.
6. Record source defects, ambiguities, missing behaviors, and blocking unknowns under `Open items and owner decisions`. Do not silently normalize, invent missing content/interactions, or convert unknowns into assumptions.
7. For Tablet: state explicitly that no Tablet Figma design exists and Tablet behavior is an engineering adaptation. Never claim a Tablet layout was Figma-verified.
8. Stop after writing/updating the requested research file(s). Report completion status, any permitted validation result, and unresolved questions only. Do not modify application code, routes, messages, styles, or assets unless a separate implementation task explicitly authorizes it.

## Implementation boundary

- Research references preserve design fidelity; they do not authorize UI implementation. Wait for an explicit implementation request.
- When a section is later implemented, follow the section implementation workflow in `AGENTS.md`, read only its verified research, prototype-map destinations, and existing dependencies, and ask the owner about implementation-blocking decisions before coding.
- Theme/token details (including Night/Day behavior) must come from the approved Design System and existing research. If a research request touches theme-specific visuals not covered by inspected frames, mark them **UNVERIFIED** rather than guessing.
- Asset provenance and implementation status should be recorded in the relevant docs at the implementation stage; research files may keep temporary Figma export identifiers solely as source references, never runtime URLs.
