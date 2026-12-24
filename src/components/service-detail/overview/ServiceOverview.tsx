'use client';

import {useLocale, useTranslations} from 'next-intl';
import {ButtonLink} from '@/components/design-system/button';
import type {Locale} from '@/i18n/routing';
import type {Service} from '../data';
import {useSectionReveal} from '../useSectionReveal';
import styles from './ServiceOverview.module.css';

export default function ServiceOverview({service, image}: {service: Service; image: string}) {
  const locale = useLocale() as Locale;
  const t = useTranslations('ServiceDetail');
  const cards = useTranslations('ServicesPathways');
  const {ref, shown} = useSectionReveal();
  const ball = service.key === 'ball';
  const details = ['session', 'weekly', 'ages', 'level'] as const;

  return <section className={styles.section} ref={ref} data-shown={shown} aria-label={t('overview')}>
    <img className={styles.image} src={image} alt="" />
    <div className={styles.info}>
      <div className={styles.tags}>
        <span>{cards(`cards.${service.key}.level`)}</span>
        <span>{cards('agesLabel')} <bdi dir="ltr">{cards(`cards.${service.key}.ageRange`)}</bdi></span>
      </div>
      <p className={styles.tagline}>{cards(`cards.${service.key}.tagline`)}</p>
      {ball ? <>
        <p className={styles.description}><span className={styles.desktopCopy}>{t('ballDescription')}</span><span className={styles.mobileCopy}>{t('ballMobileDescription')}</span></p>
        <p className={styles.learn}>{t('learn')}</p>
        <ul className={styles.bullets}>{(['firstTouch', 'passing', 'dribbling', 'confidence'] as const).map((key) => <li key={key}>{t(key)}</li>)}</ul>
        <div className={styles.details}>{details.map((key) => <div className={styles.tile} key={key}>
          <span>{t(`${key}Label`)}</span><p>{t(`${key}Value`)}</p>
        </div>)}</div>
      </> : <p className={styles.description}>{cards(`cards.${service.key}.description`)}</p>}
      <ButtonLink className={styles.book} href="/sign-in" locale={locale}>{t('book')}</ButtonLink>
    </div>
  </section>;
}
