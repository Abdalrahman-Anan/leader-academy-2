'use client';

import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {matchesCategory, shelfItems} from '../data/catalog';
import ShopFilter from '../filter/ShopFilter';
import {useShopFilter} from '../filter/ShopFilterProvider';
import {Price} from '../shared/Price';
import {useReveal} from '../shared/useReveal';
import styles from './ShopEquipmentShelf.module.css';

const shelfSize = 3;

export default function ShopEquipmentShelf() {
  const isRtl = useLocale() === 'ar';
  const t = useTranslations('ShopEquipmentShelf');
  const {category} = useShopFilter();
  const {ref, shown} = useReveal<HTMLElement>();
  const items = shelfItems.filter((item) => matchesCategory(item, category));
  const shelves = Array.from({length: Math.ceil(items.length / shelfSize)}, (_, index) =>
    items.slice(index * shelfSize, (index + 1) * shelfSize)
  );

  return (
    <section
      aria-labelledby="shop-shelf-title"
      className={styles.section}
      data-shown={shown ? 'true' : undefined}
      ref={ref}
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div className={styles.titleBlock}>
            <p className={styles.label}>{t('label')}</p>
            <h2 className={styles.title} id="shop-shelf-title">{t('title')}</h2>
          </div>
          <p className={styles.support}>{t('support')}</p>
        </div>

        <ShopFilter />

        <div className={styles.shelves}>
          {items.length === 0 && <p className={styles.empty} role="status">{t('empty')}</p>}
          {shelves.map((shelf) => (
            <div className={styles.shelf} key={shelf[0].id}>
              <div className={styles.row}>
                {shelf.map((item) => (
                  <Link className={styles.item} href={`/shop/product/${item.id}`} key={item.id}>
                    <span className={styles.spot}>
                      <span aria-hidden="true" className={styles.spotlight} />
                      <img alt="" className={styles.image} draggable={false} src={`/assets/figma/concept-2/shop-shelf-${item.id}.png`} />
                      {item.special && <span className={`${styles.chip} ${styles.chipTile}`}>{t('specialPrice')}</span>}
                      <span aria-hidden="true" className={`${styles.add} ${styles.addTile}`}>+</span>
                    </span>
                    <span className={styles.info}>
                      <span className={styles.stack}>
                        <span className={styles.name}>{t(item.id)}</span>
                        <Price amount={item.price} rtl={isRtl} />
                        {item.special && <span className={`${styles.chip} ${styles.chipRow}`}>{t('specialPrice')}</span>}
                      </span>
                      <span aria-hidden="true" className={`${styles.add} ${styles.addRow}`}>+</span>
                    </span>
                  </Link>
                ))}
              </div>
              <span aria-hidden="true" className={styles.plank} />
              <span aria-hidden="true" className={styles.glow} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
