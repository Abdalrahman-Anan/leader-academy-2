import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {ButtonLink} from '@/components/design-system/button';
import {Chip} from '@/components/design-system/chip';
import JourneyReveal from '../shared/JourneyReveal';
import JourneyScene from '../shared/JourneyScene';
import styles from '../shared/Journeys.module.css';

export default async function Journey01({locale}: {locale: Locale}) {
  const t = await getTranslations('Journeys');
  const isRtl = locale === 'ar';

  return (
    <JourneyReveal chapter={1} titleId="journey-about-title">
      <JourneyScene chapter={1} />
      <div className={styles.content}>
        <p className={styles.label}>{t('aboutLabel')}</p>
        <h2 className={styles.title} id="journey-about-title">{t('aboutTitle')}</h2>
        <p className={styles.body}>{t('aboutBody')}</p>
        <div className={styles.meta}>
          {isRtl ? (
            <>
              <ButtonLink href="/about" locale={locale} variant="ghost">{t('about')}</ButtonLink>
              <Chip className={styles.established}>{t('established')}</Chip>
            </>
          ) : (
            <>
              <Chip className={styles.established}>{t('established')}</Chip>
              <ButtonLink href="/about" locale={locale} variant="ghost">{t('about')}</ButtonLink>
            </>
          )}
        </div>
      </div>
    </JourneyReveal>
  );
}
