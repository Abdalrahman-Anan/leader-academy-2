'use client';

import {useRef, useState, type PointerEvent} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import styles from './AboutAchievements.module.css';

const images = [
  '/assets/figma/concept-2/achievement-01-team-trophy.png',
  '/assets/figma/concept-2/achievement-02-hero-keeper.png',
  '/assets/figma/concept-2/about-hero-contract.png',
  '/assets/figma/concept-2/achievement-04-coach-kid.png',
  '/assets/figma/concept-2/achievement-05-training-drills.png',
  '/assets/figma/concept-2/achievement-06-hero-kick.png',
  '/assets/figma/concept-2/achievement-07-boot-ball.png',
  '/assets/figma/concept-2/achievement-08-stadium-night.png'
];

export default function AchievementsTour({cards, categories, label, title}: {
  cards: string[];
  categories: string[];
  label: string;
  title: string;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations('AboutAchievements');
  const [view, setView] = useState<1 | 2>(1);
  const dragStart = useRef<number | null>(null);
  const arrows = locale === 'ar'
    ? {
        previousNight: '/assets/figma/concept-2/achievement-prev-ar-night.svg',
        nextNight: '/assets/figma/concept-2/achievement-next-ar-night.svg',
        previousDay: '/assets/figma/concept-2/achievement-prev-ar-day.svg',
        nextDay: '/assets/figma/concept-2/achievement-next-ar-day.svg'
      }
    : {
        previousNight: '/assets/figma/concept-2/achievement-prev-en-night.svg',
        nextNight: '/assets/figma/concept-2/achievement-next-en-night.svg',
        previousDay: '/assets/figma/concept-2/achievement-prev-en-day.svg',
        nextDay: '/assets/figma/concept-2/achievement-next-en-day.svg'
      };

  const changeView = () => setView((current) => current === 1 ? 2 : 1);
  const handlePointerDown = (event: PointerEvent<HTMLOListElement>) => {
    if (event.pointerType === 'mouse') dragStart.current = event.clientX;
  };
  const handlePointerUp = (event: PointerEvent<HTMLOListElement>) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) > 48) changeView();
  };

  return (
    <div className={styles.tour}>
      <header className={styles.heading}>
        <div className={styles.headingText}>
          <p className={styles.label}>{label}</p>
          <h2 className={styles.title} id="about-achievements-title">{title}</h2>
        </div>
        <div className={styles.desktopControls}>
          <p className={styles.desktopCounter}>
            <bdi>{view === 1 ? t('counterFirst') : t('counterLater')}</bdi>
            <span aria-hidden="true"> {locale === 'ar' ? '←' : '→'} </span>
            <bdi>{t('counterEnd')}</bdi>
          </p>
          <button aria-label={t('previous')} className={styles.arrowButton} onClick={changeView} type="button">
            <img alt="" className={styles.nightArrow} height="48" src={arrows.previousNight} width="48" />
            <img alt="" className={styles.dayArrow} height="48" src={arrows.previousDay} width="48" />
          </button>
          <button aria-label={t('next')} className={styles.arrowButton} onClick={changeView} type="button">
            <img alt="" className={styles.nightArrow} height="48" src={arrows.nextNight} width="48" />
            <img alt="" className={styles.dayArrow} height="48" src={arrows.nextDay} width="48" />
          </button>
        </div>
      </header>

      <div className={styles.track}>
        <div aria-hidden="true" className={styles.timeline} data-view={view}>
          <span className={styles.timelineRail} />
          {images.map((_, index) => (
            <span
              className={index === (view === 1 ? 0 : 4) ? styles.currentStop : styles.stop}
              key={index}
              style={{insetInlineStart: `${16 + index * 324}px`}}
            >
              <img alt="" height="12" src={index === 0 ? '/assets/figma/concept-2/achievement-stop-current.svg' : '/assets/figma/concept-2/achievement-stop-default.svg'} width="12" />
            </span>
          ))}
        </div>
        <ol
          aria-label={t('cardsLabel')}
          className={styles.cards}
          data-view={view}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          {cards.map((title, index) => {
            const number = String(index + 1).padStart(2, '0');
            const active = index === 0 || (view === 2 && index === 4);
            return (
              <li className={styles.card} data-active={active ? 'true' : undefined} key={number}>
                <img alt={title} className={styles.cardImage} height="200" src={images[index]} width="268" />
                <div className={styles.meta}>
                  <span className={styles.archive}>
                    <span>{t('archive')}</span>
                    <bdi>{locale === 'ar' ? `— ${number}` : `— No.${number}`}</bdi>
                  </span>
                  <span className={styles.brand}>{t('brand')}</span>
                </div>
                <p className={styles.category}>{categories[index]}</p>
                <h3 className={styles.cardTitle}>{title}</h3>
              </li>
            );
          })}
        </ol>
      </div>

      <div className={styles.mobileCounter}>
        <span className={styles.mobileCount} dir="ltr">{t('mobileCounter')}</span>
        <span className={styles.swipeHint}>{t('swipe')}</span>
      </div>
    </div>
  );
}
