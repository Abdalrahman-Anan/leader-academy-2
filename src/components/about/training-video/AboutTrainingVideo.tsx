import {getTranslations} from 'next-intl/server';
import AboutReveal from '../shared/AboutReveal';
import TrainingVideoBanner from './TrainingVideoBanner';

export default async function AboutTrainingVideo() {
  const t = await getTranslations('AboutTrainingVideo');

  return (
    <AboutReveal titleId="about-training-video-title">
      <TrainingVideoBanner
        body={t('body')}
        closeLabel={t('close')}
        dialogTitle={t('dialogTitle')}
        openLabel={t('openVideo')}
        title={t('title')}
        videoAreaLabel={t('videoArea')}
        playLabel={t('play')}
      />
    </AboutReveal>
  );
}
