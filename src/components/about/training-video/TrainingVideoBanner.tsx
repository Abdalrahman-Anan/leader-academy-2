'use client';

import {useRef} from 'react';
import styles from './TrainingVideoBanner.module.css';

export default function TrainingVideoBanner({
  body,
  closeLabel,
  dialogTitle,
  openLabel,
  title,
  videoAreaLabel,
  playLabel
}: {
  body: string;
  closeLabel: string;
  dialogTitle: string;
  openLabel: string;
  title: string;
  videoAreaLabel: string;
  playLabel: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <section aria-labelledby="about-training-video-title" className={styles.banner} data-surface="dark">
      <img alt="" className={styles.photo} src="/assets/figma/concept-2/training-drills.png" />
      <span aria-hidden="true" className={styles.scrim} />
      <img alt="" aria-hidden="true" className={styles.ticks} src="/assets/figma/concept-2/training-video-ticks.svg" />
      <div className={styles.copy}>
        <h2 id="about-training-video-title">{title}</h2>
        <p>{body}</p>
      </div>
      <button
        aria-label={openLabel}
        className={styles.play}
        onClick={() => dialogRef.current?.showModal()}
        type="button"
      >
        <picture>
          <source media="(max-width: 767px)" srcSet="/assets/figma/concept-2/training-play-mobile-shown.svg" />
          <img alt="" src="/assets/figma/concept-2/training-play-desktop-shown.svg" />
        </picture>
      </button>
      <span aria-hidden="true" className={styles.playChip}>{playLabel}</span>

      <dialog aria-labelledby="training-video-dialog-title" className={styles.dialog} ref={dialogRef}>
        <div className={styles.dialogHeader}>
          <h2 id="training-video-dialog-title">{dialogTitle}</h2>
          <button
            aria-label={closeLabel}
            className={styles.close}
            onClick={() => dialogRef.current?.close()}
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div aria-label={videoAreaLabel} className={styles.videoArea} role="region" />
      </dialog>
    </section>
  );
}
