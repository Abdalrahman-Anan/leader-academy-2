# LeaderAcademy — Concept 2

Independent project foundation using Next.js 16 App Router, React 19, strict TypeScript, CSS Modules, centralized CSS variables, and next-intl. Package manager: pnpm 10.34.3. Node.js 20.9+ is required; initialization used Node.js 24.21.0.

## Commands

```sh
pnpm install
pnpm dev
pnpm build
pnpm start
```

`start` serves a completed production build. During foundation work, the only validation command is `pnpm build`.

## Structure

```text
messages/                 English and Arabic message catalogs
src/app/[locale]/         Localized root layout and real entry route
src/app/globals.css       Global CSS entry point
src/i18n/                 Routing, navigation, request config, locale types
src/proxy.ts              Next.js 16 locale routing proxy
src/styles/reset.css      Non-branded structural reset
src/styles/theme.css      Reserved central token and theme entry point
docs/foundation-status.md Foundation progress and research dependencies
```

Verified Design System tokens and foundational components are in `src/components/design-system`, with co-located CSS Modules. Original icon sources are documented in `docs/design-system-assets.md`. Website sections remain unimplemented.

## Locale foundation

Supported locales are `en` and `ar`, with English as the fallback. Routes always carry a locale prefix (`/en`, `/ar`). The next-intl proxy redirects unprefixed requests using its locale negotiation (locale cookie, Accept-Language, then fallback). The root layout sets `lang` and `dir` (`ltr`/`rtl`), validates the locale, and provides messages to client components. Use exports from `src/i18n/navigation.ts` for localized navigation. Both catalogs are intentionally empty until approved UI copy exists.

The localized home route intentionally renders no UI. It is the real application entry point, not a demo or preview. Framework-provided error responses remain the default.

## Theme contract

`src/styles/theme.css` is imported once through global CSS. Future approved shared tokens belong under `:root`; approved theme-specific overrides belong under `html[data-theme="<approved-theme-name>"]`. CSS Modules consume those custom properties. No token values, theme names, fonts, theme selection controls, or persistence behavior have been invented. Theme selection and its server-rendered attribute will be implemented only after the specification defines them.

## Next stage

Await the Designer's `implementation-specs/00-design-system.md` and `research/CONCEPT-2-PROTOTYPE-MAP.md`. These documents have not been created or substituted by this foundation. See `AGENTS.md` for engineering rules.
