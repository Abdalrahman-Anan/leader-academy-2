'use client';

import {useRef, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import styles from './TrainersTunnel.module.css';

type Translator = ReturnType<typeof useTranslations>;
const coaches = ['strength', 'cardio', 'mobility'] as const;
type Coach = (typeof coaches)[number];
const photos: Record<Coach, string> = {
  strength: 'trainers-strength.png',
  cardio: 'trainers-cardio.png',
  mobility: 'trainers-mobility.png'
};

export default function TrainersTunnel() {
  const locale = useLocale() as Locale;
  const t = useTranslations('TrainersTunnel');
  const [active, setActive] = useState(0);
  const touchStart = useRef<number | null>(null);
  const isArabic = locale === 'ar';
  const previous = () => setActive(index => (index + coaches.length - 1) % coaches.length);
  const next = () => setActive(index => (index + 1) % coaches.length);
  const select = (index: number) => setActive(index);
  const leftIndex = (active + (isArabic ? 2 : 1)) % coaches.length;
  const rightIndex = (active + (isArabic ? 1 : 2)) % coaches.length;
  const image = (coach: Coach) => `/assets/figma/concept-2/${photos[coach]}`;
  const name = (coach: Coach) => t(`coaches.${coach}.name`);

  return (
    <section aria-label={t('sectionLabel')} className={styles.section}>
      <div
        className={styles.stage}
        onTouchStart={event => { touchStart.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={event => {
          const start = touchStart.current;
          const touch = event.changedTouches[0];
          touchStart.current = null;
          if (start === null || !touch) return;
          const delta = touch.clientX - start;
          if (Math.abs(delta) > 45) ((isArabic ? delta > 0 : delta < 0) ? next : previous)();
        }}
      >
        <img alt="" aria-hidden="true" className={styles.scene} src="/assets/figma/concept-2/trainers-scene.png" />
        <div aria-hidden="true" className={styles.dim} />
        <div aria-hidden="true" className={styles.scrim} />
        <img alt="" aria-hidden="true" className={styles.hud} src="/assets/figma/concept-2/trainers-hud.svg" />
        <img alt="" aria-hidden="true" className={styles.spotlight} src="/assets/figma/concept-2/trainers-spotlight.svg" />
        <div aria-label={t('coachesLabel')} className={styles.cards} role="group">
          <CoachCard active={false} coach={coaches[leftIndex]} image={image(coaches[leftIndex])} name={name(coaches[leftIndex])} onClick={() => select(leftIndex)} position="left" />
          <CoachCard active coach={coaches[active]} image={image(coaches[active])} name={name(coaches[active])} position="center" />
          <CoachCard active={false} coach={coaches[rightIndex]} image={image(coaches[rightIndex])} name={name(coaches[rightIndex])} onClick={() => select(rightIndex)} position="right" />
        </div>
        <Selector active={active} next={next} previous={previous} select={select} t={t} />
      </div>
      <Details active={active} isArabic={isArabic} t={t} />
    </section>
  );
}

function CoachCard({active, coach, image, name, onClick, position}: {
  active: boolean;
  coach: Coach;
  image: string;
  name: string;
  onClick?: () => void;
  position: 'left' | 'center' | 'right';
}) {
  const t = useTranslations('TrainersTunnel');
  const contents = <>
    <img alt="" className={styles.cardImage} src={image} />
    <span className={styles.cardFade} />
    <span className={styles.cardName}>{name}</span>
  </>;

  if (active) {
    return <article aria-label={name} className={`${styles.card} ${styles.activeCard} ${styles[position]}`}>{contents}</article>;
  }

  return (
    <button aria-label={t('selectCoach', {name})} className={`${styles.card} ${styles.inactiveCard} ${styles[position]}`} onClick={onClick} type="button">
      {contents}
    </button>
  );
}

function Details({active, isArabic, t}: {active: number; isArabic: boolean; t: Translator}) {
  const coach = coaches[active];

  return (
    <article aria-atomic="true" aria-live="polite" className={styles.details} key={coach}>
      <p className={styles.index}><bdi dir="ltr">{String(active + 1).padStart(2, '0')} / 03</bdi></p>
      <h2 className={styles.role}>{t(`coaches.${coach}.role`)}</h2>
      <div className={styles.facts}>
        {(['experience', 'qualifications', 'specialization'] as const).map(key => (
          <div className={styles.fact} key={key}>
            <p className={styles.factLabel}>{t(`facts.${key}.label`)}</p>
            <p className={styles.factValue}>
              {key === 'qualifications' && isArabic ? <>{t('facts.qualifications.prefix')}<bdi dir="ltr">AFC (B)</bdi>{t('facts.qualifications.suffix')}</> : t(`facts.${key}.value`)}
            </p>
          </div>
        ))}
      </div>
      <div className={styles.chip}>
        {isArabic && <img alt="" aria-hidden="true" className={styles.chipDot} src="/assets/figma/concept-2/trainers-chip-dot.svg" />}
        <span>{t('chip')}</span>
        {!isArabic && <img alt="" aria-hidden="true" className={styles.chipDot} src="/assets/figma/concept-2/trainers-chip-dot.svg" />}
      </div>
    </article>
  );
}

function Selector({active, next, previous, select, t}: {
  active: number;
  next: () => void;
  previous: () => void;
  select: (index: number) => void;
  t: Translator;
}) {
  return (
    <nav aria-label={t('carouselLabel')} className={styles.selector}>
      <button aria-label={t('previous')} className={styles.arrow} onClick={previous} type="button">
        <img alt="" aria-hidden="true" className={styles.arrowImage} src="/assets/figma/concept-2/trainers-prev-desktop.svg" />
      </button>
      <div className={styles.dots}>
        {coaches.map((coach, index) => (
          <button
            aria-current={active === index ? 'true' : undefined}
            aria-label={t('goToCoach', {number: String(index + 1).padStart(2, '0'), name: t(`coaches.${coach}.name`)})}
            className={active === index ? styles.activeDot : styles.dot}
            key={coach}
            onClick={() => select(index)}
            type="button"
          />
        ))}
      </div>
      <button aria-label={t('next')} className={styles.arrow} onClick={next} type="button">
        <img alt="" aria-hidden="true" className={styles.arrowImage} src="/assets/figma/concept-2/trainers-next-desktop.svg" />
      </button>
    </nav>
  );
}
