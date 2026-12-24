'use client';

import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import {dayLabel} from '../date-utils';
import {useTimetable} from '../timetable-state';
import styles from './TimetableDays.module.css';

export default function TimetableDays({mobile = false}: {mobile?: boolean}) {
  const locale = useLocale() as Locale;
  const t = useTranslations('Timetable');
  const {days, selectedDay, selectDay, phase} = useTimetable();

  return (
    <nav aria-label={t('daysLabel')} className={`${styles.strip} ${mobile ? styles.mobileStrip : ''}`}>
      {days.map(({date, index}) => {
        const active = selectedDay === index;
        const content = (
          <>
            <span className={styles.dayName} dir={locale}>{dayLabel(index, locale)}</span>
            <span className={`${styles.date} ${active && phase === 'flip' ? styles.hiddenDate : ''}`} dir="ltr">{date.getDate()}</span>
            {!mobile && <span aria-hidden="true" className={active ? styles.seamActive : styles.seam} />}
          </>
        );

        return active ? (
          <div aria-current="date" className={styles.dayActive} key={index}>
            {content}
          </div>
        ) : (
          <button
            aria-label={t('selectDay', {day: dayLabel(index, locale), date: date.getDate()})}
            className={styles.day}
            key={index}
            onClick={() => selectDay(index)}
            type="button"
          >{content}</button>
        );
      })}
    </nav>
  );
}
