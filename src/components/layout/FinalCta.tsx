'use client';

import {useEffect, useRef, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {ButtonLink} from '@/components/design-system/button';
import type {Locale} from '@/i18n/routing';
import styles from './FinalCta.module.css';

export default function FinalCta() {
  const locale = useLocale() as Locale;
  const t = useTranslations('FinalCta');
  const [shown, setShown] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, {threshold: 0.15});

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="final-cta-title"
      className={styles.section}
      data-shown={shown ? 'true' : undefined}
      data-surface="dark"
      ref={sectionRef}
    >
      <img alt="" className={styles.scene} src="/assets/figma/concept-2/hero-tunnel.png" />
      <div className={styles.scrim} />
      <img alt="" className={styles.ticksDesktop} src="/assets/figma/concept-2/hero-ticks-desktop.svg" />
      <img alt="" className={styles.ticksMobile} src="/assets/figma/concept-2/hero-ticks-mobile.svg" />
      <div className={styles.content}>
        <p className={styles.label}><span aria-hidden="true" />{t('label')}</p>
        <h2 id="final-cta-title">{t('title')}</h2>
        <p className={styles.subtitle}>{t('subtitle')}</p>
        <ButtonLink href="/sign-in" locale={locale}>{t('join')}</ButtonLink>
      </div>
    </section>
  );
}
