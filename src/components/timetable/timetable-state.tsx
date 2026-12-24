'use client';

import {createContext, useContext, type ReactNode} from 'react';

export type AgeFilter = 'all' | '10-12' | '13-15' | '16-18' | '19-21';
export type TimetableState = {
  age: AgeFilter;
  setAge: (age: AgeFilter) => void;
  gender: 'men' | 'women';
  setGender: (gender: 'men' | 'women') => void;
  weekStart: Date;
  moveWeek: (amount: number) => void;
  selectedDay: number;
  selectDay: (day: number) => void;
  phase: 'flip' | 'rest';
  setPhase: (phase: 'flip' | 'rest') => void;
  days: Array<{date: Date; index: number}>;
};

const TimetableContext = createContext<TimetableState | null>(null);

export function TimetableProvider({value, children}: {value: TimetableState; children: ReactNode}) {
  return <TimetableContext.Provider value={value}>{children}</TimetableContext.Provider>;
}

export function useTimetable() {
  const value = useContext(TimetableContext);
  if (!value) throw new Error('Timetable sections must be inside TimetableProvider.');
  return value;
}
