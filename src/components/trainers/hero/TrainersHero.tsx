import {useTranslations} from 'next-intl';
import styles from './TrainersHero.module.css';

export default function TrainersHero() {
  const t = useTranslations('TrainersHero');

  return (
    <section aria-labelledby="trainers-hero-title" className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.label}>{t('label')}</p>
        <h1 className={styles.title} id="trainers-hero-title">{t('title')}</h1>
      </div>
      <p className={styles.body}>{t('body')}</p>
    </section>
  );
}
