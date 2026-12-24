import {railItems, shelfItems} from './catalog';

export const products = [
  ...railItems.map((item) => ({...item, image: `shop-product-${item.id}.png`})),
  ...shelfItems.map((item) => ({...item, image: `shop-shelf-${item.id}.png`}))
];

export type Product = (typeof products)[number];
export type ProductId = Product['id'];

export function findProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function relatedEquipment(id: string) {
  return [...shelfItems.filter((item) => item.id !== id)].slice(0, 3);
}

export const productAssetRoot = '/assets/figma/concept-2';
