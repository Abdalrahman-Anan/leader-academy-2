import {getTranslations} from 'next-intl/server';
import AboutReveal from '../shared/AboutReveal';
import CoreValuesList, {type CoreValue} from './CoreValuesList';
import styles from './AboutCoreValues.module.css';

export default async function AboutCoreValues() {
  const t = await getTranslations('AboutCoreValues');
  const values = t.raw('values') as CoreValue[];

  return (
    <AboutReveal titleId="about-values-title">
      <div className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.heading}>
            <p className={styles.label}>{t('label')}</p>
            <h2 className={styles.title} id="about-values-title">{t('title')}</h2>
          </div>
          <CoreValuesList values={values} />
        </div>
      </div>
    </AboutReveal>
  );
}
