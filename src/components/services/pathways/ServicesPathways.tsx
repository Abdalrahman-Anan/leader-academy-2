'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import styles from './ServicesPathways.module.css';

const pathways = ['ball', 'intel', 'match', 'elite'] as const;
type PathwayKey = (typeof pathways)[number];

export default function ServicesPathways() {
  const t = useTranslations('ServicesPathways');
  const locale = useLocale() as Locale;
  const [gender, setGender] = useState<'men' | 'women'>('men');
  const [litIndex, setLitIndex] = useState(0);
  const isArabic = locale === 'ar';
  const genderOptions = isArabic ? (['women', 'men'] as const) : (['men', 'women'] as const);

  return (
    <section aria-labelledby="services-pathways-title" className={styles.section} id="services-pathways">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.headingText}>
            <p className={styles.label}>{t('label')}</p>
            <h2 className={styles.title} id="services-pathways-title">{t('title')}</h2>
          </div>

          <div aria-label={t('gender')} className={styles.gender} data-locale={locale} role="group">
            {genderOptions.map((option) => (
              <button
                aria-pressed={gender === option}
                className={gender === option ? styles.genderActive : ''}
                dir={isArabic ? 'rtl' : 'ltr'}
                key={option}
                onClick={() => setGender(option)}
                type="button"
              >
                {t(option)}
              </button>
            ))}
          </div>
        </header>

        <ul className={styles.cards}>
          {pathways.map((key, index) => (
            <PathwayCard
              gender={gender}
              index={index}
              isLit={litIndex === index}
              key={key}
              locale={locale}
              onSelect={() => setLitIndex(index)}
              t={t}
              pathway={key}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function PathwayCard({
  gender,
  index,
  isLit,
  locale,
  onSelect,
  t,
  pathway
}: {
  gender: 'men' | 'women';
  index: number;
  isLit: boolean;
  locale: Locale;
  onSelect: () => void;
  t: ReturnType<typeof useTranslations<'ServicesPathways'>>;
  pathway: PathwayKey;
}) {
  const number = `0${index + 1} / 04`;
  const title = t(`cards.${pathway}.title`);
  const imageSuffix = gender === 'women' ? '-women' : '';
  const imagePath = `/assets/figma/concept-2/path-${pathway}${imageSuffix}.png`;
  const routeByPathway: Record<PathwayKey, string> = {
    ball: '/services/ball-mastery',
    intel: '/services/game-intelligence',
    match: '/services/match-readiness',
    elite: '/services/elite-performance'
  };

  return (
    <li className={styles.cardSlot}>
      <Link
        href={{pathname: routeByPathway[pathway], query: {gender}}}
        aria-label={`${title} — ${t('more')}`}
        className={`${styles.card} ${isLit ? styles.cardLit : ''}`}
        onFocus={onSelect}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') onSelect();
        }}
      >
        <div className={styles.media}>
          <img alt="" className={styles.photo} draggable={false} src={imagePath} />
          <span aria-hidden="true" className={styles.dim} />
          <span aria-hidden="true" className={styles.floodlight} />
          <span className={styles.indexChip} dir="ltr">{number}</span>
        </div>

        <div className={styles.info}>
          <p className={styles.mobileIndex} dir={locale}>
            <bdi dir="ltr">{number}</bdi><span aria-hidden="true"> · </span>{t(`cards.${pathway}.level`)}
          </p>
          <div className={styles.tags}>
            <span className={styles.level}>{t(`cards.${pathway}.level`)}</span>
            <span className={styles.ageDesktop}>
              {t('agesLabel')} <bdi dir="ltr">{t(`cards.${pathway}.ageRange`)}</bdi>
            </span>
          </div>
          <h3>{title}</h3>
          <p className={styles.tagline}>{t(`cards.${pathway}.tagline`)}</p>
          <p className={styles.ageMobile}>
            {t('agesLabel')} <bdi dir="ltr">{t(`cards.${pathway}.ageRange`)}</bdi>
          </p>
          <p className={styles.description}>{t(`cards.${pathway}.description`)}</p>
          <span className={styles.more} aria-hidden="true">
            {t('more')}
            <img className={styles.arrowNight} src={`/assets/figma/concept-2/arrow-${locale}-secondary.svg`} alt="" />
            <img className={styles.arrowDay} src={`/assets/figma/concept-2/arrow-${locale}-secondary-day.svg`} alt="" />
          </span>
        </div>
      </Link>
    </li>
  );
}
