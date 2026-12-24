'use client';

import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useLocale} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import TimetableDayTimeline from './day-timeline/TimetableDayTimeline';
import TimetableDays from './days/TimetableDays';
import TimetableDepartureBoard from './departure-board/TimetableDepartureBoard';
import TimetableHero from './hero/TimetableHero';
import {TimetableProvider, type AgeFilter} from './timetable-state';

const initialWeek = new Date(2026, 10, 28);

export default function TimetableSchedule() {
  const locale = useLocale() as Locale;
  const [age, setAge] = useState<AgeFilter>('all');
  const [gender, setGender] = useState<'men' | 'women'>('men');
  const [weekStart, setWeekStart] = useState(initialWeek);
  const [selectedDay, setSelectedDay] = useState(0);
  const [phase, setPhase] = useState<'flip' | 'rest'>('rest');
  const boardRef = useRef<HTMLDivElement>(null);
  const hasEntered = useRef(false);
  const timers = useRef<number[]>([]);

  const days = useMemo(() => Array.from({length: 7}, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(date.getDate() + index);
    return {date, index};
  }), [weekStart]);

  const moveWeek = useCallback((amount: number) => {
    setWeekStart(current => {
      const next = new Date(current);
      next.setDate(next.getDate() + amount * 7);
      return next;
    });
    setSelectedDay(0);
    setPhase('rest');
  }, []);

  const selectDay = useCallback((day: number) => {
    setSelectedDay(day);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('rest');
      return;
    }
    timers.current.forEach(window.clearTimeout);
    setPhase('flip');
    timers.current = [
      window.setTimeout(() => {
        timers.current = [window.setTimeout(() => setPhase('rest'), 50)];
      }, 200)
    ];
  }, []);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  useEffect(() => {
    const node = boardRef.current;
    if (!node || hasEntered.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || hasEntered.current) return;
      hasEntered.current = true;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      setPhase('flip');
      timers.current = [window.setTimeout(() => setPhase('rest'), 50)];
      observer.disconnect();
    }, {threshold: 0.12});
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <TimetableProvider value={{age, setAge, gender, setGender, weekStart, moveWeek, selectedDay, selectDay, phase, setPhase, days}}>
      <main>
        <TimetableHero>
          <TimetableDays mobile />
        </TimetableHero>
        <div ref={boardRef}>
          <TimetableDays />
          <TimetableDayTimeline />
          <TimetableDepartureBoard locale={locale} />
        </div>
      </main>
    </TimetableProvider>
  );
}
