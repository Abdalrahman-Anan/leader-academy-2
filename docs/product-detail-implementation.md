# Product detail implementation

The dynamic `/[locale]/shop/product/[id]` route covers every item in the Shop catalog. Unknown IDs return a 404. English and Arabic share the same catalog and recommendation selection.

## Owner decisions

- Use existing matching Shop images and catalog names/prices. Only the jersey has verified description copy. Other descriptions are omitted pending source content.
- Show the first three equipment items in catalog order, excluding the current product, at every viewport and locale.
- Use muted locale body typography at 15px on mobile. Start with M and quantity 1 in both locales. Keep the quantity stepper physically left-to-right.
- Both product actions open the cart with the selected size and quantity. Related item links open details and their add buttons add M, quantity 1 without opening the cart. Cart contents live in memory for the current app session.
- Preserve captured shelf gradients in both themes and use the shared scroll reveal with reduced-motion support. Tablet layouts are engineering adaptations.

## Asset provenance

The owner approved reusing matching Concept 2 Shop assets for product galleries. These are existing local assets under `public/assets/figma/concept-2/`.

| Catalog items | Local files |
| --- | --- |
| jacket, hoodie, jersey, bag1, bag2, bag3 | `shop-product-jacket.png`, `shop-product-hoodie.png`, `shop-product-jersey.png`, `shop-product-bag1.png`, `shop-product-bag2.png`, `shop-product-bag3.png` |
| gloves, shinGuards, socks, ladder, goalNet, targetNet | `shop-shelf-gloves.png`, `shop-shelf-shinGuards.png`, `shop-shelf-socks.png`, `shop-shelf-ladder.png`, `shop-shelf-goalNet.png`, `shop-shelf-targetNet.png` |
| Action arrows | `arrow-en.svg`, `arrow-ar.svg`, `arrow-en-secondary.svg`, `arrow-ar-secondary.svg` and secondary Day variants |

The researched jersey gallery fill `49e84dcf7499d8d60d4ce9e2e69bd2e1fefc6573` is distinct from the reused Shop asset. The original detail fill has not been exported. Reference nodes are recorded in `research/product-detail-product.md` and `research/product-detail-equipment-shelf.md`.
