import {getTranslations} from 'next-intl/server';
import JourneyReveal from '../shared/JourneyReveal';
import JourneyScene from '../shared/JourneyScene';
import PathCarousel from './PathCarousel';
import styles from '../shared/Journeys.module.css';

export default async function Journey02() {
  const t = await getTranslations('Journeys');

  return (
    <JourneyReveal chapter={2} titleId="journey-path-title">
      <JourneyScene chapter={2} />
      <div className={styles.content}>
        <p className={styles.label}>{t('pathsLabel')}</p>
        <h2 className={styles.title} id="journey-path-title">{t('pathsTitle')}</h2>
        <PathCarousel />
      </div>
    </JourneyReveal>
  );
}
