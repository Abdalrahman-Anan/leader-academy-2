'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ButtonLink } from '@/components/design-system/button';
import { Chip } from '@/components/design-system/chip';
import styles from './Hero.module.css';

export default function Hero() {
  const t = useTranslations('HomeHero');
  const locale = useLocale() as 'en' | 'ar';
  const [step1, setStep1] = useState(false);
  const [step2, setStep2] = useState(false);
  const [scoreboardShown, setScoreboardShown] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStep1(true);
      setStep2(true);
      setScoreboardShown(true);
      return;
    }

    const timer1 = setTimeout(() => setStep1(true), 300); // .30s delay
    const timer2 = setTimeout(() => setStep2(true), 300 + 1100 + 150); // .30s + 1.10s + .15s = 1.55s
    const timer3 = setTimeout(() => setScoreboardShown(true), 350); // .35s delay
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const baseStats = [
    {value: '500', accent: '+', label: t('members')},
    {value: '30', accent: '', label: t('classes')},
    {value: '10', accent: '', label: t('trainers')},
    {value: '99', accent: '%', label: t('satisfaction')}
  ];
  const stats = locale === 'ar' ? [...baseStats].reverse() : baseStats;
  const itemDir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <div className={styles.homeHero}>
      <section className={styles.hero}>
        <div className={`${styles.scene} ${step1 ? styles.sceneStep1 : ''} ${step2 ? styles.sceneStep2 : ''}`} />
        <div className={styles.scrim} />
        <img src="/assets/figma/concept-2/hero-ticks-desktop.svg" alt="" className={styles.ticksDesktop} />
        <img src="/assets/figma/concept-2/hero-ticks-mobile.svg" alt="" className={styles.ticksMobile} />

        <div className={styles.content} data-surface="dark">
          <div className={`${styles.chipWrap} ${step1 ? styles.revealStep1 : styles.hiddenUntilStep1}`}>
            <Chip>{t('eyebrow')}</Chip>
          </div>

          <h1 className={`${styles.heading} ${step1 ? styles.revealStep1 : styles.hiddenUntilStep1}`}>
            <span>{t('headingFirst')}</span>
            <span>{t('headingMiddle')}</span>
            <span className={styles.headingAccent}>{t('headingLast')}</span>
          </h1>

          <p className={`${styles.description} ${step2 ? styles.revealStep2 : styles.hiddenUntilStep2}`}>
            {t('description')}
          </p>

          <div className={`${styles.actions} ${step2 ? styles.revealStep2 : styles.hiddenUntilStep2}`}>
            <ButtonLink href="/sign-in" locale={locale} variant="primary">
              {t('start')}
            </ButtonLink>
            <ButtonLink href="/services" locale={locale} variant="secondary">
              {t('services')}
            </ButtonLink>
          </div>
        </div>

        <div
          className={`${styles.scoreboard} ${step2 ? styles.revealStep2 : styles.hiddenUntilStep2}`}
          role="group"
          aria-label={t('statsLabel')}
        >
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat} dir={itemDir}>
              <span className={styles.statValue}>
                <span>{stat.value}</span>
                {stat.accent && <span className={styles.statAccent}>{stat.accent}</span>}
              </span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.mobileScoreboard} aria-label={t('statsLabel')}>
        <div className={`${styles.mobileGrid} ${scoreboardShown ? styles.mobileGridShown : ''}`}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.mobileStat} dir={itemDir}>
              <span className={styles.statValue}>
                <span>{stat.value}</span>
                {stat.accent && <span className={styles.statAccent}>{stat.accent}</span>}
              </span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}