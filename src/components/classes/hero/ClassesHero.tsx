'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import styles from './ClassesHero.module.css';

export default function ClassesHero() {
  const locale = useLocale() as Locale;
  const t = useTranslations('ClassesHero');
  const [gender, setGender] = useState<'men' | 'women'>('men');
  const options = locale === 'ar' ? (['women', 'men'] as const) : (['men', 'women'] as const);

  return (
    <section aria-labelledby="classes-hero-title" className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.label}>{t('label')}</p>
        <h1 className={styles.title} id="classes-hero-title">{t('title')}</h1>
      </div>
      <div className={styles.side}>
        <p className={styles.body}>{t('body')}</p>
        <div aria-label={t('gender')} className={styles.segment} data-locale={locale} role="group">
          {options.map(option => (
            <button
              aria-pressed={gender === option}
              className={gender === option ? styles.active : undefined}
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
              key={option}
              onClick={() => setGender(option)}
              type="button"
            >
              {t(option)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
