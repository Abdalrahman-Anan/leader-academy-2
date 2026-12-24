import {getTranslations} from 'next-intl/server';
import JourneyReveal from '../shared/JourneyReveal';
import JourneyScene from '../shared/JourneyScene';
import styles from './Journey04.module.css';

export default async function Journey04() {
  const t = await getTranslations('Journey04');
  const reasons = t.raw('reasons') as {title: string; body: string}[];

  return (
    <JourneyReveal chapter={4} titleId="journey-why-title">
      <JourneyScene chapter={4} />
      <div className={styles.content}>
        <p className={styles.label}>{t('label')}</p>
        <h2 className={styles.title} id="journey-why-title">{t('title')}</h2>
        <div className={styles.grid}>
          {reasons.map((reason, index) => (
            <article className={styles.card} key={reason.title}>
              <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{reason.title}</h3>
              <p>{reason.body}</p>
            </article>
          ))}
        </div>
      </div>
    </JourneyReveal>
  );
}
