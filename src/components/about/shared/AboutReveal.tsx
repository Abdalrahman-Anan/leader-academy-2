'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';
import styles from './AboutReveal.module.css';

export default function AboutReveal({titleId, children}: {
  titleId: string;
  children: ReactNode;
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
      className={styles.reveal}
      data-shown={shown ? 'true' : undefined}
      ref={sectionRef}
    >
      {children}
    </section>
  );
}
