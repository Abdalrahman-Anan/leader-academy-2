'use client';

import {createContext, useContext, useState, type ReactNode} from 'react';
import type {ShopFilterKey} from '../data/catalog';

const ShopFilterContext = createContext<{category: ShopFilterKey; setCategory: (category: ShopFilterKey) => void} | null>(null);

export function ShopFilterProvider({children}: {children: ReactNode}) {
  const [category, setCategory] = useState<ShopFilterKey>('all');

  return <ShopFilterContext.Provider value={{category, setCategory}}>{children}</ShopFilterContext.Provider>;
}

export function useShopFilter() {
  const context = useContext(ShopFilterContext);

  if (!context) {
    throw new Error('useShopFilter must be used inside ShopFilterProvider.');
  }

  return context;
}
