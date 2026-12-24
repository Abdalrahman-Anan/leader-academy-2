'use client';

import {useState} from 'react';
import type {Locale} from '@/i18n/routing';
import styles from './Journey03.module.css';

const rotations = [
  [0, 1, 2, 3], [1, 2, 3, 0], [2, 3, 0, 1], [3, 0, 1, 2],
  [0, 1, 2, 3], [1, 2, 3, 0], [2, 3, 0, 1]
];
const times = ['06:00', '17:30', '19:00', '20:00'];

export default function ScheduleDays({days, classes, locale}: {
  days: string[];
  classes: string[];
  locale: Locale;
}) {
  const [active, setActive] = useState(0);
  const isRtl = locale === 'ar';
  const status = active === 0
    ? [isRtl ? '✓ مكتملة' : '✓ Completed', isRtl ? '● قيد التدريب' : '● In training', isRtl ? '○ القادمة' : '○ Upcoming', isRtl ? '○ القادمة' : '○ Upcoming']
    : Array(4).fill(isRtl ? '○ القادمة' : '○ Upcoming');

  return (
    <div className={styles.schedule}>
      <div className={styles.dayList} aria-label={isRtl ? 'أيام التدريب' : 'Training days'}>
        {days.map((day, index) => (
          <button key={day} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{day}</button>
        ))}
      </div>
      <div className={styles.sessions}>
        {rotations[active].map((classIndex, row) => (
          <div className={`${styles.session} ${active === 0 && row === 1 ? styles.inTraining : ''}`} key={`${active}-${row}`}>
            <time dir="ltr">{times[row]}</time>
            <span className={styles.className}>{classes[classIndex]}</span>
            <span className={`${styles.status} ${active === 0 && row === 0 ? styles.completed : ''} ${active === 0 && row === 1 ? styles.liveStatus : ''}`}>{status[row]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
