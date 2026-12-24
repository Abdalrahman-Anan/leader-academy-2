import styles from './Journeys.module.css';

export default function JourneyScene({chapter}: {chapter: 1 | 2 | 3 | 4}) {
  const storyImage = chapter < 3
    ? `journey-story-${chapter}.png`
    : `journey-0${chapter}-story.png`;

  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.story}>
        <img className={styles.photo} src={`/assets/figma/concept-2/${storyImage}`} alt="" />
          <div className={styles.flood} />
          <div className={styles.pitch} />
      </div>
      <div className={styles.fade} />
      <div
        className={styles.ticks}
        style={{backgroundImage: `url('/assets/figma/concept-2/journey-0${chapter}-ticks.svg')`}}
      />
      <div className={styles.chapter}>
        <strong>0{chapter}</strong>
        <span dir="ltr">/ 04</span>
      </div>
      <div className={styles.track}><span /></div>
    </div>
  );
}
