'use client';

import {useEffect, useRef, useState} from 'react';

export function useSectionReveal() {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); observer.disconnect(); }
    }, {threshold: 0.1});
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return {ref, shown};
}
