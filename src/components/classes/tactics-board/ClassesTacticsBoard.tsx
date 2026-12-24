'use client';

import {useState, type CSSProperties} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import styles from './ClassesTacticsBoard.module.css';

const classKeys = ['ball', 'intelligence', 'readiness', 'elite'] as const;
const markerPositions = [
  {x: 168, y: 128}, {x: 328, y: 358}, {x: 488, y: 168}, {x: 628, y: 348}
];
const mobileMarkerPositions = [
  {x: 64, y: 84}, {x: 214, y: 164}, {x: 84, y: 274}, {x: 224, y: 354}
];
const desktopHalo = {
  active: '/assets/figma/concept-2/classes-halo-active-desktop.svg',
  inactive: '/assets/figma/concept-2/classes-halo-inactive-desktop.svg'
};
const desktopDot = {
  active: '/assets/figma/concept-2/classes-dot-active-desktop.svg',
  inactive: '/assets/figma/concept-2/classes-dot-inactive-desktop.svg'
};
const mobileHalo = {
  active: '/assets/figma/concept-2/classes-halo-active-mobile.svg',
  inactive: '/assets/figma/concept-2/classes-halo-inactive-mobile.svg'
};
const mobileDot = {
  active: '/assets/figma/concept-2/classes-dot-active-mobile.svg',
  inactive: '/assets/figma/concept-2/classes-dot-inactive-mobile.svg'
};

export default function ClassesTacticsBoard() {
  const locale = useLocale() as Locale;
  const t = useTranslations('ClassesBoard');
  const [activeClass, setActiveClass] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);
  const isArabic = locale === 'ar';
  const number = (index: number) => String(index + 1).padStart(2, '0');
  const title = (index: number) => t(`classes.${classKeys[index]}.title`);
  const ages = (index: number) => t(`classes.${classKeys[index]}.ages`);
  const level = (index: number) => t(`classes.${classKeys[index]}.level`);
  const selectClass = (index: number) => {
    if (index === activeClass) return;
    setHasSwitched(true);
    setActiveClass(index);
  };
  const classNumber = (index: number) => t.rich('number', {
    number: number(index),
    index: chunks => <bdi dir="ltr">{chunks}</bdi>
  });

  return (
    <section aria-label={t('sectionLabel')} className={styles.section}>
      <div className={styles.layout}>
        <div aria-label={t('pitchLabel')} className={styles.pitch} role="group">
          <div aria-hidden="true" className={styles.stripes} />
          <img alt="" className={styles.pitchLinesDesktop} src="/assets/figma/concept-2/classes-pitch-lines-desktop.svg" />
          <img alt="" className={styles.pitchLinesMobile} src="/assets/figma/concept-2/classes-pitch-lines-mobile.svg" />
          <img alt="" className={styles.centreDesktop} src="/assets/figma/concept-2/classes-centre-desktop.svg" />
          <img alt="" className={styles.centreMobile} src="/assets/figma/concept-2/classes-centre-mobile.svg" />
          <img alt="" className={styles.runsDesktop} src="/assets/figma/concept-2/classes-runs-desktop.svg" />
          <img alt="" className={styles.runsMobile} src="/assets/figma/concept-2/classes-runs-mobile.svg" />
          <img alt="" className={styles.hud} src="/assets/figma/concept-2/classes-hud-desktop.svg" />
          {classKeys.map((key, index) => {
            const active = index === activeClass;
            const desktopPosition = markerPositions[index];
            const mobilePosition = mobileMarkerPositions[index];
            const markerStyle = {
              '--marker-x': `${desktopPosition.x / 820 * 100}%`,
              '--marker-y': `${desktopPosition.y / 560 * 100}%`,
              '--marker-mobile-x': `${mobilePosition.x / 342 * 100}%`,
              '--marker-mobile-y': `${mobilePosition.y / 470 * 100}%`
            } as CSSProperties;
            return (
              <button
                aria-label={t('selectClass', {number: number(index), title: title(index)})}
                aria-pressed={active}
                className={styles.marker}
                key={key}
                onClick={() => selectClass(index)}
                style={markerStyle}
                type="button"
              >
                <MarkerArtwork active={false} visible={!active} />
                <MarkerArtwork active visible={active} />
                <span className={active ? styles.markerNumberActive : styles.markerNumber} dir="ltr">{number(index)}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.panel}>
          <article className={styles.pass}>
              <header className={styles.passHead}>
                <span className={styles.passBrand}>{t.rich('ticket', {brand: chunks => <bdi className={styles.brand} dir="ltr">{chunks}</bdi>})}</span>
                <span className={styles.passNumber}>{classNumber(activeClass)}</span>
              </header>
              <div className={styles.passBody}>
                <div aria-atomic="true" aria-live="polite" className={styles.details}>
                  <div className={styles.classDetails} data-switched={hasSwitched} key={activeClass}>
                    <h2 className={styles.classTitle}>{title(activeClass)}</h2>
                    <div className={styles.facts}>
                      <Fact label={t('agesLabel')} value={ages(activeClass)} numeric />
                      <Fact label={t('levelLabel')} value={level(activeClass)} />
                    </div>
                  </div>
                </div>
                <Link className={styles.schedule} href={`/timetable?class=${activeClass + 1}`} locale={locale}>
                  {isArabic && <img alt="" className={styles.scheduleArrow} src="/assets/figma/concept-2/classes-arrow-ar.svg" />}
                  <span>{t('schedule')}</span>
                  {!isArabic && <img alt="" className={styles.scheduleArrow} src="/assets/figma/concept-2/classes-arrow-en.svg" />}
                </Link>
              </div>
          </article>

          <div aria-label={t('classListLabel')} className={styles.legend} role="group">
            {classKeys.map((key, index) => (
              <button
                aria-pressed={index === activeClass}
                className={index === activeClass ? styles.legendActive : styles.legendRow}
                key={key}
                onClick={() => selectClass(index)}
                type="button"
              >
                <span className={index === activeClass ? styles.legendNumberActive : styles.legendNumber}>{classNumber(index)}</span>
                <span className={styles.legendTitle}>{title(index)}</span>
                <span className={styles.legendAge} dir="ltr">{ages(index)}</span>
              </button>
            ))}
          </div>

          <div aria-label={t('classListLabel')} className={styles.chips} role="group">
            {classKeys.map((key, index) => (
              <button
                aria-pressed={index === activeClass}
                className={index === activeClass ? styles.chipActive : styles.chip}
                key={key}
                onClick={() => selectClass(index)}
                type="button"
              >
                <bdi dir="ltr">{number(index)}</bdi><span aria-hidden="true"> · </span>{title(index)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MarkerArtwork({active, visible}: {active: boolean; visible: boolean}) {
  const state = active ? 'active' : 'inactive';

  return (
    <span aria-hidden="true" className={styles.markerArtwork} data-visible={visible}>
      <picture className={styles.markerHalo}>
        <source media="(max-width: 767px)" srcSet={mobileHalo[state]} />
        <img alt="" draggable={false} src={desktopHalo[state]} />
      </picture>
      <picture className={styles.markerDot}>
        <source media="(max-width: 767px)" srcSet={mobileDot[state]} />
        <img alt="" draggable={false} src={desktopDot[state]} />
      </picture>
    </span>
  );
}

function Fact({label, value, numeric = false}: {
  label: string;
  value: string;
  numeric?: boolean;
}) {
  return (
    <div className={styles.fact}>
      <span className={styles.factLabel}>{label}</span>
      <span className={numeric ? styles.factNumber : styles.factValue}>
        {numeric ? <bdi dir="ltr">{value}</bdi> : value}
      </span>
    </div>
  );
}
