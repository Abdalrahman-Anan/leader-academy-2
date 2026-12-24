'use client';

import {useEffect, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {ButtonLink} from '@/components/design-system/button';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {assetRoot, type Service} from '../data';
import styles from '@/components/services/hero/ServicesHero.module.css';
import detail from './ServiceDetailHero.module.css';

export default function ServiceDetailHero({service, image}: {service: Service; image: string}) {
  const locale = useLocale() as Locale;
  const t = useTranslations('ServiceDetail');
  const cards = useTranslations('ServicesPathways');
  const [phase, setPhase] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setPhase((value) => !value), 3400);
    return () => window.clearInterval(timer);
  }, []);

  return <section className={styles.hero} data-surface="dark" aria-labelledby="service-title">
    <Link className={detail.back} href="/services">
      <img alt="" src={`${assetRoot}/back-${locale}.svg`} />
      <span>{t('backToServices')}</span>
    </Link>
    <div aria-hidden="true" className={styles.scene} data-phase={phase ? 'b' : 'a'}>
      {(['desktop', 'mobile'] as const).map((viewport) => <div key={viewport} className={`${styles.sceneCanvas} ${viewport === 'mobile' ? styles.mobileScene : styles.desktopScene}`}>
        <img alt="" className={styles.scenePhoto} src={image} />
        <img alt="" className={`${styles.sceneGlow} ${styles.floodA}`} src={`${assetRoot}/services-flood-a-${viewport}.svg`} />
        <img alt="" className={`${styles.sceneGlow} ${styles.floodB}`} src={`${assetRoot}/services-flood-b-${viewport}.svg`} />
        <img alt="" className={`${styles.sceneGlow} ${styles.pitchA}`} src={`${assetRoot}/services-pitch-a-${viewport}.svg`} />
        <img alt="" className={`${styles.sceneGlow} ${styles.pitchB}`} src={`${assetRoot}/services-pitch-b-${viewport}.svg`} />
      </div>)}
    </div>
    <span aria-hidden="true" className={styles.scrimHorizontal} />
    <span aria-hidden="true" className={styles.scrimBottom} />
    <span aria-hidden="true" className={styles.ticks} />
    <div className={`${styles.copy} ${detail.copy}`}>
      <span className={styles.chip}><img alt="" width="6" height="6" src={`${assetRoot}/services-dot.svg`} />{t('chip')}</span>
      <h1 id="service-title">{cards(`cards.${service.key}.title`)}</h1>
      <p>{service.key === 'ball' ? t('ballBody') : cards(`cards.${service.key}.tagline`)}</p>
      <div className={styles.actions}>
        <ButtonLink data-surface="dark" href="/sign-in" locale={locale}>{t('book')}</ButtonLink>
        <ButtonLink data-surface="dark" href="/timetable" locale={locale} variant="secondary">{t('timetable')}</ButtonLink>
      </div>
    </div>
  </section>;
}
