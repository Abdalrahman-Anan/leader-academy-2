'use client';

import {createContext, useContext, useEffect, useRef, useState, type ReactNode} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Button, ButtonLink} from '@/components/design-system/button';
import type {Locale} from '@/i18n/routing';
import {findProduct, productAssetRoot, type ProductId} from '../data/products';
import {Price} from '../shared/Price';
import styles from './CartProvider.module.css';

type CartLine = {id: ProductId; size: string; quantity: number};
type CartContextValue = {
  add: (id: ProductId, size: string, quantity: number, open?: boolean) => void;
  open: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('CartProvider is required');
  return context;
}

export function CartProvider({children}: {children: ReactNode}) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const t = useTranslations('Cart');
  const rail = useTranslations('ShopLockerRail');
  const shelf = useTranslations('ShopEquipmentShelf');
  const locale = useLocale() as Locale;
  const rtl = locale === 'ar';

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (isOpen && !element.open) element.showModal();
    if (!isOpen && element.open) element.close();
  }, [isOpen]);

  function add(id: ProductId, size: string, quantity: number, open = false) {
    setLines((current) => {
      const existing = current.find((line) => line.id === id && line.size === size);
      return existing
        ? current.map((line) => line === existing ? {...line, quantity: line.quantity + quantity} : line)
        : [...current, {id, size, quantity}];
    });
    if (open) setIsOpen(true);
  }

  function changeQuantity(line: CartLine, difference: number) {
    setLines((current) => current.map((entry) => entry.id === line.id && entry.size === line.size
      ? {...entry, quantity: Math.max(1, entry.quantity + difference)} : entry));
  }

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const total = lines.reduce((sum, line) => sum + Math.round(Number(findProduct(line.id)?.price ?? 0) * 100) * line.quantity, 0) / 100;

  return (
    <CartContext.Provider value={{add, open: () => setIsOpen(true)}}>
      {children}
      <dialog className={styles.dialog} ref={dialog} onClose={() => setIsOpen(false)}
        onClick={(event) => {if (event.target === event.currentTarget) setIsOpen(false);}}
        aria-labelledby="cart-title">
        <div className={styles.panel}>
          <div className={styles.grabber} aria-hidden="true" />
          <header className={styles.header}>
            <h2 id="cart-title">{t('title')} <bdi>({count})</bdi></h2>
            <button className={styles.close} type="button" onClick={() => setIsOpen(false)} aria-label={t('close')}>×</button>
          </header>
          <div className={styles.items}>
            {lines.length === 0 && <div className={styles.empty}>
              <p>{t('empty')}</p>
              <ButtonLink href="/shop" locale={locale} variant="secondary" onClick={() => setIsOpen(false)}>{t('browse')}</ButtonLink>
            </div>}
            {lines.map((line) => {
              const product = findProduct(line.id);
              if (!product) return null;
              return <article className={styles.line} key={`${line.id}-${line.size}`}>
                <img alt="" src={`${productAssetRoot}/${product.image}`} />
                <div className={styles.lineInfo}>
                  <h3>{'number' in product ? rail(product.id) : shelf(product.id)}</h3>
                  <p className={styles.size}>{t('size')}: <bdi dir="ltr">{line.size}</bdi></p>
                  <div className={styles.lineBottom}>
                    <div className={styles.stepper} role="group" aria-label={t('quantity')}>
                      <button type="button" disabled={line.quantity <= 1} aria-label={t('decrease')} onClick={() => changeQuantity(line, -1)}>−</button>
                      <span aria-live="polite">{line.quantity}</span>
                      <button type="button" aria-label={t('increase')} onClick={() => changeQuantity(line, 1)}>+</button>
                    </div>
                    <Price amount={product.price} rtl={rtl} className={styles.price} />
                  </div>
                  <button className={styles.remove} type="button" onClick={() => setLines((current) => current.filter((entry) => entry.id !== line.id || entry.size !== line.size))}>{t('remove')}</button>
                </div>
              </article>;
            })}
          </div>
          {lines.length > 0 && <footer className={styles.summary}>
            <div className={styles.total}><span>{t('subtotal')}</span><Price amount={total.toFixed(2)} rtl={rtl} className={styles.totalPrice} /></div>
            <p>{t('shipping')}</p>
            <ButtonLink href="/sign-in" locale={locale} onClick={() => setIsOpen(false)}>{t('checkout')}</ButtonLink>
            <Button className={styles.continue} locale={locale} variant="secondary" type="button" onClick={() => setIsOpen(false)}>{t('continue')}</Button>
          </footer>}
        </div>
      </dialog>
    </CartContext.Provider>
  );
}

export function CartTrigger({className, label, children, onClick}: {
  className: string; label: string; children: ReactNode; onClick?: () => void;
}) {
  const cart = useCart();
  return <button className={className} type="button" aria-label={label} onClick={() => {onClick?.(); cart.open();}}>{children}</button>;
}
