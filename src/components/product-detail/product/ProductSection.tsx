'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {Button} from '@/components/design-system/button';
import {useCart} from '@/components/shop/cart/CartProvider';
import {productAssetRoot, type Product} from '@/components/shop/data/products';
import {Price} from '@/components/shop/shared/Price';
import styles from './ProductSection.module.css';

const sizes = ['S', 'M', 'L', 'XL'];

export default function ProductSection({product}: {product: Product}) {
  const locale = useLocale() === 'ar' ? 'ar' : 'en';
  const t = useTranslations('ProductDetail');
  const rail = useTranslations('ShopLockerRail');
  const shelf = useTranslations('ShopEquipmentShelf');
  const cart = useCart();
  const [size, setSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const title = 'number' in product ? rail(product.id) : shelf(product.id);
  const label = 'number' in product ? t('lockerLabel', {number: product.number}) : shelf('label');
  const add = () => cart.add(product.id, size, quantity, true);

  return <section className={styles.section} aria-labelledby="product-title">
    <Link className={styles.back} href="/shop">
      <img alt="" src={`${productAssetRoot}/back-${locale}.svg`} />
      <span>{t('backToShop')}</span>
    </Link>
    <div className={styles.gallery}>
      <img src={`${productAssetRoot}/${product.image}`} alt={title} />
    </div>
    <div className={styles.info}>
      <p className={styles.label}>{label}</p>
      <h1 className={styles.title} id="product-title">{title}</h1>
      <Price amount={product.price} rtl={locale === 'ar'} className={styles.price} />
      {product.id === 'jersey' && <p className={styles.description}>{t('jerseyDescription')}</p>}
      <div className={styles.options}>
        <p className={styles.controlLabel} id="size-label">{t('size')}</p>
        <div className={styles.sizes} role="group" aria-label={t('size')}>
          {sizes.map((value) => <button key={value} className={styles.pill} type="button" aria-pressed={size === value} onClick={() => setSize(value)}>{value}</button>)}
        </div>
      </div>
      <div className={styles.options}>
        <p className={styles.controlLabel}>{t('quantity')}</p>
      </div>
      <div className={styles.actions}>
        <div className={styles.stepper} dir="ltr" role="group" aria-label={t('quantity')}>
          <button className={styles.pill} type="button" aria-label={t('decrease')} disabled={quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
          <span className={`${styles.pill} ${styles.count}`} aria-live="polite">{quantity}</span>
          <button className={styles.pill} type="button" aria-label={t('increase')} onClick={() => setQuantity((value) => value + 1)}>+</button>
        </div>
        <Button locale={locale} type="button" onClick={add}>{t('add')}</Button>
        <Button className={styles.buy} locale={locale} type="button" variant="secondary" onClick={add}>{t('buy')}</Button>
      </div>
    </div>
  </section>;
}
