'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import {formatWeekRange} from '../date-utils';
import {useTimetable, type AgeFilter} from '../timetable-state';
import styles from './TimetableHero.module.css';

const ageOptions: AgeFilter[] = ['all', '10-12', '13-15', '16-18', '19-21'];

export default function TimetableHero({children}: {children: ReactNode}) {
  const locale = useLocale() as Locale;
  const t = useTranslations('Timetable');
  const {age, setAge, gender, setGender, weekStart, moveWeek} = useTimetable();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'Night' | 'Day'>('Night');
  const ageButtonRef = useRef<HTMLButtonElement>(null);
  const genderOptions = locale === 'ar' ? (['women', 'men'] as const) : (['men', 'women'] as const);
  const isArabic = locale === 'ar';

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setTheme(root.dataset.theme === 'Day' ? 'Day' : 'Night');
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, {attributes: true, attributeFilter: ['data-theme']});
    return () => observer.disconnect();
  }, []);

  const arrowSuffix = theme === 'Day' ? '-day' : '';
  const mobileArrowSuffix = theme === 'Day' ? '-mobile-day' : '-mobile';

  return (
    <section aria-labelledby="timetable-title" className={styles.hero}>
      <p className={styles.label}>{t('label')}</p>
      <h1 className={styles.title} id="timetable-title">{t('title')}</h1>
      <div className={styles.controls}>
        <div aria-label={t('gender')} className={styles.gender} data-locale={locale} role="group">
          {genderOptions.map(option => (
            <button
              aria-pressed={gender === option}
              className={gender === option ? styles.genderActive : ''}
              dir={locale}
              key={option}
              onClick={() => setGender(option)}
              type="button"
            >{t(option)}</button>
          ))}
        </div>

        <div className={styles.ageControl}>
          <button
            aria-controls="timetable-age-options"
            aria-expanded={menuOpen}
            aria-haspopup="listbox"
            className={styles.ageButton}
            onClick={() => setMenuOpen(open => !open)}
            ref={ageButtonRef}
            type="button"
          >
            {isArabic && <span aria-hidden="true" className={styles.chevron}>▾</span>}
            <span>{t(`age.${age}`)}</span>
            {!isArabic && <span aria-hidden="true" className={styles.chevron}>▾</span>}
          </button>
          {menuOpen && (
            <div
              aria-label={t('ageLabel')}
              className={styles.ageMenu}
              id="timetable-age-options"
              onKeyDown={event => {
                if (event.key === 'Escape') {
                  setMenuOpen(false);
                  ageButtonRef.current?.focus();
                }
              }}
              role="listbox"
            >
              {ageOptions.map(option => (
                <button
                  aria-selected={age === option}
                  className={age === option ? styles.ageOptionActive : styles.ageOption}
                  key={option}
                  onClick={() => {
                    setAge(option);
                    setMenuOpen(false);
                    ageButtonRef.current?.focus();
                  }}
                  role="option"
                  type="button"
                >{t(`age.${option}`)}</button>
              ))}
            </div>
          )}
        </div>

        <span aria-hidden="true" className={styles.spacer} />
        <div aria-label={t('weekLabel')} className={styles.week} dir={locale}>
          <button aria-label={t('previousWeek')} className={styles.weekButton} onClick={() => moveWeek(-1)} type="button">
            <picture>
              <source media="(max-width: 767px)" srcSet={`/assets/figma/concept-2/timetable-arrow-prev-${locale}${mobileArrowSuffix}.svg`} />
              <img alt="" height="44" src={`/assets/figma/concept-2/timetable-arrow-prev-${locale}${arrowSuffix}.svg`} width="44" />
            </picture>
          </button>
          <span className={styles.range} dir={isArabic ? 'rtl' : 'ltr'}>{formatWeekRange(weekStart, locale)}</span>
          <button aria-label={t('nextWeek')} className={styles.weekButton} onClick={() => moveWeek(1)} type="button">
            <picture>
              <source media="(max-width: 767px)" srcSet={`/assets/figma/concept-2/timetable-arrow-next-${locale}${mobileArrowSuffix}.svg`} />
              <img alt="" height="44" src={`/assets/figma/concept-2/timetable-arrow-next-${locale}${arrowSuffix}.svg`} width="44" />
            </picture>
          </button>
        </div>
      </div>
      {children}
    </section>
  );
}
