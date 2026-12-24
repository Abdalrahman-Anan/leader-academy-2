import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {ButtonLink} from '@/components/design-system/button';
import JourneyReveal from '../shared/JourneyReveal';
import JourneyScene from '../shared/JourneyScene';
import ScheduleDays from './ScheduleDays';
import styles from './Journey03.module.css';

export default async function Journey03({locale}: {locale: Locale}) {
  const t = await getTranslations('Journey03');
  const days = t.raw('days') as string[];
  const classes = t.raw('classes') as string[];
  const isRtl = locale === 'ar';

  return (
    <JourneyReveal chapter={3} titleId="journey-schedule-title">
      <JourneyScene chapter={3} />
      <div className={styles.content}>
        <p className={styles.label}>{t('label')}</p>
        <h2 className={styles.title} id="journey-schedule-title">{t('title')}</h2>
        <div className={styles.subhead}>
          <span>{t('subhead')}</span><span className={styles.live}>{t('live')}</span>
        </div>
        <ScheduleDays days={days} classes={classes} locale={locale} />
        <p className={styles.body}>{t('body')}</p>
        <div className={styles.stats}>
          <div><strong>{isRtl ? '+30' : '30+'}</strong><span>{t('statClasses')}</span></div>
          <div><strong>{isRtl ? '+12' : '12+'}</strong><span>{t('statHours')}</span></div>
          <div><strong>5</strong><span>{t('statDays')}</span></div>
        </div>
        <ButtonLink href="/timetable" locale={locale} variant="secondary">{t('cta')}</ButtonLink>
      </div>
    </JourneyReveal>
  );
}
