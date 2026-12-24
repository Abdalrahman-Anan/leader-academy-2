import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {ButtonLink} from '@/components/design-system/button';
import AboutReveal from '../shared/AboutReveal';
import styles from './AboutCoaches.module.css';

const coaches = [
  {image: 'coach-control.png', key: 'control'},
  {image: 'coach-fitness.png', key: 'fitness'},
  {image: 'coach-tactical.png', key: 'tactical'}
] as const;

export default async function AboutCoaches({locale}: {locale: Locale}) {
  const t = await getTranslations('AboutCoaches');
  const labels = t.raw('coaches') as string[];

  return (
    <AboutReveal titleId="about-coaches-title">
      <section aria-labelledby="about-coaches-title" className={styles.section}>
        <div className={styles.inner} data-locale={locale}>
          <header className={styles.heading}>
            <div className={styles.headingText}>
              <p className={styles.label}>{t('label')}</p>
              <h2 className={styles.title} id="about-coaches-title">{t('title')}</h2>
            </div>
            <ButtonLink className={styles.desktopLink} href="/trainers" locale={locale} variant="secondary">
              {t('seeMore')}
            </ButtonLink>
          </header>

          <div aria-label={t('coachesLabel')} className={styles.cards}>
            <article className={styles.intro}>
              <h3>{t('introTitle')}</h3>
              <p>{t('introBody')}</p>
            </article>
            <div className={styles.coachCards}>
              {coaches.map((coach, index) => (
                <article className={`${styles.coach} ${styles[coach.key]}`} key={coach.key}>
                  <img alt="" className={styles.photo} src={`/assets/figma/concept-2/${coach.image}`} />
                  <span aria-hidden="true" className={styles.gradient} />
                  <h3 className={styles.coachTitle}>{labels[index]}</h3>
                </article>
              ))}
            </div>
          </div>

          <ButtonLink className={styles.mobileLink} href="/trainers" locale={locale} variant="secondary">
            {t('seeMore')}
          </ButtonLink>
        </div>
      </section>
    </AboutReveal>
  );
}
