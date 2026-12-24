'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {useCart} from '@/components/shop/cart/CartProvider';
import {productAssetRoot, relatedEquipment} from '@/components/shop/data/products';
import {Price} from '@/components/shop/shared/Price';
import {useReveal} from '@/components/shop/shared/useReveal';
import styles from './EquipmentShelf.module.css';

export default function EquipmentShelf({productId}: {productId: string}) {
  const t = useTranslations('ProductDetail');
  const shelf = useTranslations('ShopEquipmentShelf');
  const rtl = useLocale() === 'ar';
  const cart = useCart();
  const {ref, shown} = useReveal<HTMLElement>();
  const [status, setStatus] = useState('');

  return <section className={styles.section} ref={ref} data-shown={shown ? 'true' : undefined} aria-labelledby="related-title">
    <div className={styles.heading}>
      <div className={styles.headingTitle}>
        <p className={styles.label}>{shelf('label')}</p>
        <h2 id="related-title">{t('related')}</h2>
      </div>
      <p className={styles.support}>{t('support')}</p>
    </div>
    <div className={styles.shelf}>
      <div className={styles.grid}>
        {relatedEquipment(productId).map((item) => <article className={styles.item} key={item.id}>
          <div className={styles.spot}>
            <Link className={styles.imageLink} href={`/shop/product/${item.id}`} aria-label={shelf(item.id)}>
              <img src={`${productAssetRoot}/shop-shelf-${item.id}.png`} alt="" />
            </Link>
            <button className={`${styles.add} ${styles.tileAdd}`} type="button" aria-label={t('addNamed', {name: shelf(item.id)})}
              onClick={() => {cart.add(item.id, 'M', 1); setStatus(t('addedNamed', {name: shelf(item.id)}));}}>+</button>
          </div>
          <div className={styles.info}>
            <div className={styles.stack}>
              <Link className={styles.name} href={`/shop/product/${item.id}`}>{shelf(item.id)}</Link>
              <Price amount={item.price} rtl={rtl} />
            </div>
            <button className={`${styles.add} ${styles.rowAdd}`} type="button" aria-label={t('addNamed', {name: shelf(item.id)})}
              onClick={() => {cart.add(item.id, 'M', 1); setStatus(t('addedNamed', {name: shelf(item.id)}));}}>+</button>
          </div>
        </article>)}
      </div>
      <span className={styles.plank} aria-hidden="true" />
      <span className={styles.glow} aria-hidden="true" />
    </div>
    <span className={styles.srOnly} role="status">{status}</span>
  </section>;
}
