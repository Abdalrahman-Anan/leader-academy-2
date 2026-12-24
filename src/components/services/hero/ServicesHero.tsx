'use client';

import {useEffect, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {ButtonLink} from '@/components/design-system/button';
import type {Locale} from '@/i18n/routing';
import styles from './ServicesHero.module.css';

type Phase = 'a' | 'b';

export default function ServicesHero() {
  const locale = useLocale() as Locale;
  const t = useTranslations('ServicesHero');
  const [phase, setPhase] = useState<Phase>('a');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let interval: number | undefined;
    const start = window.setTimeout(() => {
      setPhase('b');
      interval = window.setInterval(() => {
        setPhase((current) => current === 'a' ? 'b' : 'a');
      }, 3400);
    }, 50);

    return () => {
      window.clearTimeout(start);
      if (interval !== undefined) window.clearInterval(interval);
    };
  }, []);

  return (
    <section aria-labelledby="services-hero-title" className={styles.hero} data-surface="dark">
      <AmbientScene phase={phase} />
      <span aria-hidden="true" className={styles.scrimHorizontal} />
      <span aria-hidden="true" className={styles.scrimBottom} />
      <span aria-hidden="true" className={styles.ticks} />

      <div className={styles.copy}>
        <span className={styles.chip}>
          <img alt="" height="6" src="/assets/figma/concept-2/services-dot.svg" width="6" />
          <span>{t('chip')}</span>
        </span>
        <h1 id="services-hero-title">{t('title')}</h1>
        <p>{t('body')}</p>
        <div className={styles.actions}>
          {locale === 'ar' ? (
            <>
              <ButtonLink data-surface="dark" href="#services-pathways" locale={locale} variant="secondary">{t('services')}</ButtonLink>
              <ButtonLink data-surface="dark" href="/trainers" locale={locale} variant="primary">{t('trainers')}</ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink data-surface="dark" href="/trainers" locale={locale} variant="primary">{t('trainers')}</ButtonLink>
              <ButtonLink data-surface="dark" href="#services-pathways" locale={locale} variant="secondary">{t('services')}</ButtonLink>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function AmbientScene({phase}: {phase: Phase}) {
  return (
    <div aria-hidden="true" className={styles.scene} data-phase={phase}>
      <SceneCanvas mobile={false} />
      <SceneCanvas mobile />
    </div>
  );
}

function SceneCanvas({mobile}: {mobile: boolean}) {
  const suffix = mobile ? 'mobile' : 'desktop';
  return (
    <div className={`${styles.sceneCanvas} ${mobile ? styles.mobileScene : styles.desktopScene}`}>
      <img alt="" className={styles.scenePhoto} src="/assets/figma/concept-2/services-scene-training.png" />
      <img alt="" className={`${styles.sceneGlow} ${styles.floodA}`} src={`/assets/figma/concept-2/services-flood-a-${suffix}.svg`} />
      <img alt="" className={`${styles.sceneGlow} ${styles.floodB}`} src={`/assets/figma/concept-2/services-flood-b-${suffix}.svg`} />
      <img alt="" className={`${styles.sceneGlow} ${styles.pitchA}`} src={`/assets/figma/concept-2/services-pitch-a-${suffix}.svg`} />
      <img alt="" className={`${styles.sceneGlow} ${styles.pitchB}`} src={`/assets/figma/concept-2/services-pitch-b-${suffix}.svg`} />
    </div>
  );
}
