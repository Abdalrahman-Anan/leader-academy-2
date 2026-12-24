'use client';

import {useTranslations} from 'next-intl';
import {useReveal} from '../shared/useReveal';
import styles from './ShopHero.module.css';

export default function ShopHero() {
  const t = useTranslations('ShopHero');
  const {ref, shown} = useReveal<HTMLElement>();

  return (
    <section
      aria-labelledby="shop-hero-title"
      className={styles.hero}
      data-shown={shown ? 'true' : undefined}
      ref={ref}
    >
      <div className={styles.copy}>
        <p className={styles.label}>{t('label')}</p>
        <h1 className={styles.title} id="shop-hero-title">
          <span>{t('titleFirst')}</span>
          <span>{t('titleMiddle')}</span>
          <span className={styles.accent}>{t('titleLast')}</span>
        </h1>
      </div>
      <ul className={styles.meta}>
        <li className={styles.chip}>{t('meta1')}</li>
        <li className={styles.chip}>{t('meta2')}</li>
      </ul>
    </section>
  );
}
