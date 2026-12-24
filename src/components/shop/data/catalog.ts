export type ShopCategory = 'apparel' | 'bags' | 'protective' | 'home';
export type ShopFilterKey = 'all' | ShopCategory;

export const filterKeys: ShopFilterKey[] = ['all', 'apparel', 'bags', 'protective', 'home'];

type CutoutMask = {
  top: number;
  left: number;
  width: number;
  height: number;
  x: number;
  y: number;
};

export type RailItem = {
  id: 'jacket' | 'hoodie' | 'jersey' | 'bag1' | 'bag2' | 'bag3';
  number: string;
  category: ShopCategory;
  price: string;
  kind: 'garment' | 'bag';
  mask: CutoutMask;
};

export type ShelfItem = {
  id: 'gloves' | 'shinGuards' | 'socks' | 'ladder' | 'goalNet' | 'targetNet';
  category: ShopCategory;
  price: string;
  special?: boolean;
};

// Mask values are the verified Figma garment-component insets (percent of the 520px component) and mask geometry.
export const railItems: RailItem[] = [
  {id: 'jacket', number: '01', category: 'apparel', price: '152.90', kind: 'garment', mask: {top: -4.4, left: -15, width: 363.4, height: 465.323, x: 77.5, y: 22.379}},
  {id: 'hoodie', number: '02', category: 'apparel', price: '484.32', kind: 'garment', mask: {top: -5.4, left: -12.5, width: 383.703, height: 448.219, x: 64.498, y: 27.579}},
  {id: 'jersey', number: '03', category: 'apparel', price: '80.51', kind: 'garment', mask: {top: -3.7, left: -23, width: 277.436, height: 481.024, x: 118.927, y: 18.716}},
  {id: 'bag1', number: '04', category: 'bags', price: '236.15', kind: 'bag', mask: {top: -3.6, left: -15.8, width: 346.293, height: 464.31, x: 81.628, y: 18.21}},
  {id: 'bag2', number: '05', category: 'bags', price: '99.74', kind: 'bag', mask: {top: -3.3, left: -15.2, width: 360.931, height: 473.102, x: 78.509, y: 16.658}},
  {id: 'bag3', number: '06', category: 'bags', price: '74.12', kind: 'bag', mask: {top: -16.6, left: -4.7, width: 465.903, height: 334.904, x: 23.937, y: 85.82}}
];

export const shelfItems: ShelfItem[] = [
  {id: 'gloves', category: 'protective', price: '199.00'},
  {id: 'shinGuards', category: 'protective', price: '65.00'},
  {id: 'socks', category: 'apparel', price: '96.00'},
  {id: 'ladder', category: 'home', price: '146.06'},
  {id: 'goalNet', category: 'home', price: '348.16'},
  {id: 'targetNet', category: 'home', price: '558.18', special: true}
];

export function matchesCategory(item: {category: ShopCategory}, filter: ShopFilterKey) {
  return filter === 'all' || item.category === filter;
}

export function countMatching(filter: ShopFilterKey) {
  return [...railItems, ...shelfItems].filter((item) => matchesCategory(item, filter)).length;
}
