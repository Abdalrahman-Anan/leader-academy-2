'use client';

import {useTranslations} from 'next-intl';
import {countMatching, filterKeys} from '../data/catalog';
import {useShopFilter} from './ShopFilterProvider';
import styles from './ShopFilter.module.css';

export default function ShopFilter() {
  const t = useTranslations('ShopFilter');
  const {category, setCategory} = useShopFilter();

  return (
    <div className={styles.root}>
      <div aria-label={t('label')} className={styles.chips} role="group">
        {filterKeys.map((key) => (
          <button
            aria-pressed={key === category}
            className={styles.chip}
            key={key}
            onClick={() => setCategory(key)}
            type="button"
          >
            {t(key)}
          </button>
        ))}
      </div>
      <p aria-live="polite" className={styles.status}>{t('results', {count: countMatching(category)})}</p>
    </div>
  );
}
