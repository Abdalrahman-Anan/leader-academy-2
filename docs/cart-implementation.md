# Cart implementation

The cart opens as a right-side drawer in both locales and as a bottom sheet on mobile. Portrait tablets use a bottom sheet as an engineering adaptation. The cart starts empty and uses the existing in-memory cart state across navigation.

Product images reuse the matching local Shop assets from `public/assets/figma/concept-2/`, as approved. Product-to-file mappings are recorded in `docs/product-detail-implementation.md`. No sample items from the prototype are preloaded.

Quantity controls update the subtotal with a minimum of one. Existing removal remains available. Close, the backdrop, Escape and desktop Continue shopping dismiss the cart. Checkout opens Sign in. Both themes use the shared tokens, and the empty state links to Shop.
