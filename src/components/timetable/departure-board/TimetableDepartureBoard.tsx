'use client';

import {useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import {useTimetable} from '../timetable-state';
import styles from './TimetableDepartureBoard.module.css';

const rows = [
  {number: '01', key: 'skills', time: '06:00', period: 'am', age: '10-12'},
  {number: '02', key: 'fitness', time: '05:30', period: 'pm', age: '13-15', active: true},
  {number: '03', key: 'movement', time: '07:00', period: 'pm', age: '16-18'},
  {number: '04', key: 'performance', time: '08:00', period: 'pm', age: '19-21'}
] as const;

export default function TimetableDepartureBoard({locale}: {locale: Locale}) {
  const t = useTranslations('Timetable');
  const {age, phase} = useTimetable();
  const visibleRows = rows.filter(row => age === 'all' || row.age === age);

  return (
    <section aria-label={t('boardLabel')} className={styles.section}>
      <table className={styles.board} dir={locale}>
        <thead className={styles.head}>
          <tr>
            <th scope="col">{t('columns.time')}</th>
            <th scope="col">{t('columns.class')}</th>
            <th scope="col">{t('columns.details')}</th>
            <th scope="col">{t('columns.number')}</th>
            <th scope="col">{t('columns.status')}</th>
          </tr>
        </thead>
        <tbody aria-live="polite" aria-relevant="all" className={styles.body}>
          {visibleRows.map(row => {
            const active = 'active' in row && row.active;
            return (
              <tr className={`${styles.row} ${active ? styles.activeRow : ''} ${phase === 'flip' ? styles.flipping : ''}`} key={row.number}>
                <td className={styles.timeCell}>
                  <div className={styles.mobileMeta}>
                    {!active && <span className={styles.mobileNumber}>
                      {t.rich('mobileNumber', {number: row.number, index: chunks => <bdi dir="ltr">{chunks}</bdi>})}
                    </span>}
                    {active && <NowChip locale={locale} t={t} />}
                  </div>
                  <Clock active={active} locale={locale} period={t(row.period)} time={row.time} />
                </td>
                <td className={styles.classCell}>{t(`sessions.${row.key}.title`)}</td>
                <td className={styles.detailsCell}>
                  {t.rich(`sessions.${row.key}.details`, {age: chunks => <bdi dir="ltr">{chunks}</bdi>})}
                </td>
                <td className={styles.numberCell} dir="ltr">{row.number}</td>
                <td className={styles.statusCell}>{active ? <NowChip locale={locale} t={t} /> : '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

function Clock({active, locale, period, time}: {active: boolean; locale: Locale; period: string; time: string}) {
  const [hours, minutes] = time.split(':');
  const digits = `${hours}${minutes}`;
  return (
    <span className={styles.clock} dir="ltr">
      {locale === 'ar' && <span className={styles.period} dir="rtl">{period}</span>}
      <span className={styles.digits}>
        {digits.split('').map((digit, index) => (
            <span className={styles.flap} key={`${digit}-${index}`}>
            <span className={`${styles.digit} ${active ? styles.digitActive : ''}`} data-phase="rest">{digit}</span>
            <span aria-hidden="true" className={styles.seam} />
          </span>
        ))}
      </span>
      <span aria-hidden="true" className={styles.colon}>:</span>
      {locale !== 'ar' && <span className={styles.period} dir="ltr">{period}</span>}
    </span>
  );
}

function NowChip({locale, t}: {locale: Locale; t: ReturnType<typeof useTranslations<'Timetable'>>}) {
  return (
    <span className={styles.now} dir={locale}>
      <img alt="" height="6" src="/assets/figma/concept-2/timetable-live-dot.svg" width="6" />
      <span>{t('now')}</span>
    </span>
  );
}
