# Home Locker Room, CTA, and Footer status

## Implemented

- `src/components/home/locker-room/LockerRoom.tsx` and its CSS module implement the localized Locker Room preview, product tags, shop links, category chips, responsive desktop/mobile layout, scroll-entry reveal, and reduced-motion final state.
- `src/components/layout/FinalCta.tsx` and its CSS module implement the shared Final Whistle CTA with localized copy, Sign in destination, responsive layout, scroll-entry reveal, and reduced-motion final state.
- `src/components/layout/Footer.tsx` and its CSS module implement the shared localized Footer with navigation links, contact mail/phone links, social presentation, newsletter email and consent validation, payment method row, legal copy, responsive layout, and explicit RTL ordering.
- Home composes Locker Room, CTA, and Footer after Membership.
- `messages/en.json` and `messages/ar.json` contain all section copy.

## Asset status

- Locker Room now uses the original Figma exports: `locker-room-shop-preview.png`, `product-jacket.png`, `product-hoodie.png`, `product-jersey.png`, `product-hanger.svg`, the three product masks, `product-tag-string.svg`, and `locker-room-ticks.svg`. Their source node IDs are recorded in `docs/design-system-assets.md`.
- CTA scene and HUD ticks continue to use the approved existing Concept 2 assets because the CTA-specific exports were not present in the workspace.
- Footer logo, social icons, and subscribe arrows reuse the existing Concept 2 assets documented in `docs/design-system-assets.md`.
- Footer payment marks use the captured method names in the original badge shells because the original payment mark exports are unavailable.

## Intentional behavior limits

- The Locker Room rail adds an engineering interaction: pointer/touch drag, keyboard arrows, Home, and End. The source Figma contains three products, and all three are included.
- The Footer newsletter uses native email and required consent validation and prevents submission locally. No production endpoint or success state was specified.
- Social icons and payment badges remain non-navigational because the research records no destinations or interactions. Email and phone use their natural `mailto:` and `tel:` links.

## Validation

`pnpm build` passed for `/en` and `/ar` after implementation. No browser or manual visual testing was run, per project workflow.
