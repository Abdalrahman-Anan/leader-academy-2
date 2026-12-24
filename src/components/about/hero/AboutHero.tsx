import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {ButtonLink} from '@/components/design-system/button';
import {Chip} from '@/components/design-system/chip';
import AboutReveal from '../shared/AboutReveal';
import styles from './AboutHero.module.css';

export default async function AboutHero({locale}: {locale: Locale}) {
  const t = await getTranslations('AboutHero');

  return (
    <AboutReveal titleId="about-hero-title">
      <div className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.label}>{t('label')}</p>
          <h1 className={styles.title} id="about-hero-title">{t('title')}</h1>
          <p className={styles.body}>{t('body')}</p>
          <div className={styles.actions}>
            <ButtonLink href="/sign-in" locale={locale} variant="primary">{t('start')}</ButtonLink>
          </div>
        </div>

        <figure className={styles.photo}>
          <img alt={t('photoAlt')} className={styles.image} src="/assets/figma/concept-2/about-hero-contract.png" />
          <span aria-hidden="true" className={styles.scrim} />
          <span aria-hidden="true" className={styles.ticks} />
          <figcaption className={styles.caption}>
            <Chip className={styles.chip}>{t('chip')}</Chip>
          </figcaption>
        </figure>
      </div>
    </AboutReveal>
  );
}
