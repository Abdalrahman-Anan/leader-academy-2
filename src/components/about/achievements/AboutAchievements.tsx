import {getTranslations} from 'next-intl/server';
import AboutReveal from '../shared/AboutReveal';
import AchievementsTour from './AchievementsTour';
import styles from './AboutAchievements.module.css';

export default async function AboutAchievements() {
  const t = await getTranslations('AboutAchievements');
  const cards = t.raw('cards') as string[];
  const categories = t.raw('category') as string[];

  return (
    <AboutReveal titleId="about-achievements-title">
      <section aria-labelledby="about-achievements-title" className={styles.section}>
        <div className={styles.inner}>
          <AchievementsTour
            cards={cards}
            categories={categories}
            label={t('label')}
            title={t('title')}
          />
        </div>
      </section>
    </AboutReveal>
  );
}
