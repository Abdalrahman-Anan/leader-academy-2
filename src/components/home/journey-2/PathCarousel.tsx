'use client';

import {useRef, useState, type PointerEvent} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import {ButtonLink} from '@/components/design-system/button';
import styles from '../shared/Journeys.module.css';

const paths = ['ball', 'intel', 'match', 'elite'] as const;

const pagerIcons = {
  en: {
    prev: '/assets/figma/concept-2/journey-prev-en.svg',
    prevDay: '/assets/figma/concept-2/journey-prev-en-day.svg',
    next: '/assets/figma/concept-2/journey-next-en.svg',
    mobilePrev: '/assets/figma/concept-2/journey-prev-mobile-en.svg',
    mobilePrevDay: '/assets/figma/concept-2/journey-prev-mobile-en-day.svg',
    mobileNext: '/assets/figma/concept-2/journey-next-mobile-en.svg'
  },
  ar: {
    prev: '/assets/figma/concept-2/journey-prev-ar.svg',
    prevDay: '/assets/figma/concept-2/journey-prev-ar-day.svg',
    next: '/assets/figma/concept-2/journey-next-ar.svg',
    mobilePrev: '/assets/figma/concept-2/journey-prev-mobile-ar.svg',
    mobilePrevDay: '/assets/figma/concept-2/journey-prev-mobile-ar-day.svg',
    mobileNext: '/assets/figma/concept-2/journey-next-mobile-ar.svg'
  }
} satisfies Record<Locale, Record<string, string>>;

export default function PathCarousel() {
  const t = useTranslations('Journeys');
  const locale = useLocale() as Locale;
  const [index, setIndex] = useState(1);
  const [women, setWomen] = useState(false);
  const start = useRef<{x: number; y: number; id: number} | null>(null);

  const icons = pagerIcons[locale];
  const isRtl = locale === 'ar';
  const move = (delta: number) => setIndex((value) => Math.max(0, Math.min(paths.length - 1, value + delta)));
  const path = paths[index];

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const point = start.current;
    start.current = null;

    if (!point || point.id !== event.pointerId) {
      return;
    }

    const dx = event.clientX - point.x;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - point.y)) {
      move((dx < 0 ? 1 : -1) * (isRtl ? -1 : 1));
    }
  };

  const pager = (
    <div className={styles.pager}>
      <button type="button" onClick={() => move(-1)} disabled={index === 0} aria-label={t('previous')}>
        <img alt="" className={styles.pagerDesktopIcon} src={icons.prev} />
        <img alt="" className={styles.pagerDesktopDayIcon} src={icons.prevDay} />
        <img alt="" className={styles.pagerMobileIcon} src={icons.mobilePrev} />
        <img alt="" className={styles.pagerMobileDayIcon} src={icons.mobilePrevDay} />
      </button>
      <span className={styles.pagerCount} dir="ltr">{`0${index + 1} / 04`}</span>
      <button type="button" onClick={() => move(1)} disabled={index === paths.length - 1} aria-label={t('next')}>
        <img alt="" className={styles.pagerDesktopIcon} src={icons.next} />
        <img alt="" className={styles.pagerMobileIcon} src={icons.mobileNext} />
      </button>
    </div>
  );

  return (
    <div className={styles.paths}>
      <div className={styles.segment} role="group" aria-label={t('gender')}>
        <button type="button" aria-pressed={!women} onClick={() => setWomen(false)}>{t('men')}</button>
        <button type="button" aria-pressed={women} onClick={() => setWomen(true)}>{t('women')}</button>
      </div>

      <div className={styles.carousel} role="region" aria-label={t('pathsLabel')}>
        <div className={styles.card}>
          <div
            className={styles.gallery}
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0) {
                return;
              }

              start.current = {x: event.clientX, y: event.clientY, id: event.pointerId};
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerUp={endDrag}
            onPointerCancel={() => {
              start.current = null;
            }}
          >
            <div
              className={styles.strip}
              style={{transform: `translateX(${index * 25 * (isRtl ? 1 : -1)}%)`}}
            >
              {paths.map((key) => (
                <div key={key} className={styles.slide}>
                  <img src={`/assets/figma/concept-2/path-${key}.png`} alt="" draggable={false} />
                  <img
                    alt=""
                    className={styles.womenImage}
                    data-active={women ? 'true' : undefined}
                    draggable={false}
                    src={`/assets/figma/concept-2/path-${key}-women.png`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.info} aria-live="polite" aria-atomic="true">
            <div className={styles.tags}>
              <span className={styles.level}>{t(`cards.${path}.level`)}</span>
              <span>{t(`cards.${path}.ages`)}</span>
            </div>
            <h3>{t(`cards.${path}.name`)}</h3>
            <p className={styles.tagline}>{t(`cards.${path}.tagline`)}</p>
            <p className={styles.description}>{t(`cards.${path}.description`)}</p>
            <ButtonLink className={styles.moreDesktop} href="/services" locale={locale} variant="ghost">
              {t('more')}
            </ButtonLink>
          </div>

          <div className={styles.mobileActions}>
            <ButtonLink className={styles.moreMobile} href="/services" locale={locale} variant="ghost">
              {t('more')}
            </ButtonLink>
            {pager}
          </div>
        </div>

        <div className={styles.desktopPager}>{pager}</div>
      </div>
    </div>
  );
}
