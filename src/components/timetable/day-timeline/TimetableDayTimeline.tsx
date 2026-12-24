'use client';

import {useLocale, useTranslations} from 'next-intl';
import type {CSSProperties} from 'react';
import type {Locale} from '@/i18n/routing';
import {useTimetable} from '../timetable-state';
import styles from './TimetableDayTimeline.module.css';

const hours = ['6', '8', '10', '12', '2', '4', '6', '8', '10'];
const lefts = [7, 153, 295, 441, 591, 737, 883, 1029, 1171];
const ticks = [23, 169, 315, 461, 607, 753, 899, 1045, 1191];
const sessions = [
  {age: '10-12', left: 23}, {age: '13-15', left: 862.5}, {age: '16-18', left: 972}, {age: '19-21', left: 1045}
] as const;

export default function TimetableDayTimeline() {
  const locale = useLocale() as Locale;
  const t = useTranslations('Timetable');
  const {age} = useTimetable();
  const visibleSessions = sessions.filter(session => age === 'all' || session.age === age);
  const hasNow = visibleSessions.some(session => session.age === '13-15');

  return (
    <section aria-label={t('timelineLabel')} className={styles.section}>
      <div aria-hidden="true" className={styles.axis} dir={locale}>
        {visibleSessions.map(session => (
          <span className={session.age === '13-15' ? styles.sessionActive : styles.session} key={session.age} style={{'--x': `${session.left / 1216 * 100}%`} as CSSProperties} />
        ))}
        {ticks.map((x, index) => (
          <span className={styles.tick} key={x} style={{'--x': `${x / 1216 * 100}%`} as CSSProperties} />
        ))}
        {hours.map((hour, index) => {
          const period = index < 3 ? t('am') : t('pm');
          const hourValue = index === 3 ? '12' : hour;
          return (
            <span className={styles.hour} key={`${hour}-${index}`} style={{'--x': `${lefts[index] / 1216 * 100}%`} as CSSProperties}>
              {locale === 'ar' ? <span dir="rtl"><bdi dir="ltr">{hourValue}</bdi> {period}</span> : <bdi dir="ltr">{hourValue} {period}</bdi>}
            </span>
          );
        })}
        {hasNow && <>
          <span className={styles.nowLine} />
          <span className={styles.nowChip}>{t('now')}</span>
        </>}
      </div>
      <span className={styles.srOnly}>{t('timelineSummary', {count: visibleSessions.length, now: hasNow ? t('now') : ''})}</span>
    </section>
  );
}
