'use client';

import {useState} from 'react';
import styles from './AboutCoreValues.module.css';

export type CoreValue = {title: string; description: string};

export default function CoreValuesList({values}: {values: CoreValue[]}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={styles.values}>
      {values.map((value, index) => {
        const open = index === openIndex;
        const number = String(index + 1).padStart(2, '0');
        const titleId = `about-value-${index}`;

        return (
          <article
            className={styles.card}
            data-open={open ? 'true' : 'false'}
            data-value={index}
            key={value.title}
          >
            <span aria-hidden="true" className={styles.beam} />
            <div className={styles.head}>
              <h3 className={styles.valueTitle} id={titleId}>{value.title}</h3>
              <span className={styles.number}>
                {/* The captured counter is LTR ("01  −") with two preserved spaces. */}
                <span dir="ltr">
                  {number}
                  {open ? '  \u2212' : '  +'}
                </span>
              </span>
            </div>
            <p className={styles.valueBody}>{value.description}</p>
            {!open && (
              <button
                aria-expanded="false"
                aria-labelledby={titleId}
                className={styles.toggle}
                onClick={() => setOpenIndex(index)}
                type="button"
              />
            )}
          </article>
        );
      })}
    </div>
  );
}
