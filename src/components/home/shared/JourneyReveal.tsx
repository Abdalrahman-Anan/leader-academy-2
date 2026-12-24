'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';
import styles from './Journeys.module.css';

export default function JourneyReveal({chapter, children, titleId}: {
  chapter: 1 | 2 | 3 | 4;
  children: ReactNode;
  titleId: string;
}) {
  const [shown, setShown] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) {
      setShown(true);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, {threshold: 0.15});

    observer.observe(section);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      aria-labelledby={titleId}
      className={styles.section}
      data-chapter={chapter}
      data-shown={shown ? 'true' : undefined}
      ref={sectionRef}
    >
      {children}
    </section>
  );
}
