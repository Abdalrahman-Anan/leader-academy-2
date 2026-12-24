'use client';

import {useMemo, useRef, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import {ButtonLink} from '@/components/design-system/button';
import styles from './Membership.module.css';

const plans = [
  {key: 'basic', price: 199},
  {key: 'pro', price: 399},
  {key: 'elite', price: 699}
] as const;
const monthCounts = [1, 3, 6, 12];
const playerCounts = [1, 2, 3];

export default function Membership() {
  const locale = useLocale() as Locale;
  const t = useTranslations('Membership');
  const durations = t.raw('durations') as string[];
  const playerLabels = t.raw('players') as string[];
  const planContent = t.raw('plans') as {name: string; description: string; features: string[]}[];
  const [duration, setDuration] = useState(0);
  const [players, setPlayers] = useState(0);
  const [activeCard, setActiveCard] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);
  const isRtl = locale === 'ar';
  const currency = t('currency');
  const durationSegment = isRtl
    ? ['شهر', '3 أشهر', '6 أشهر', '12 شهرًا'][duration]
    : [`1 month`, `3 months`, `6 months`, `12 months`][duration];
  const playerSegment = isRtl
    ? ['لاعب واحد', 'لاعبان', '3 لاعبين'][players]
    : [`${playerCounts[players]} ${playerCounts[players] === 1 ? 'player' : 'players'}`][0];

  const updateActive = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    plans.forEach((plan, index) => {
      const card = track.querySelector<HTMLElement>(`[data-plan="${plan.key}"]`);
      if (!card) return;
      const nextDistance = Math.abs(card.getBoundingClientRect().left + card.clientWidth / 2 - center);
      if (nextDistance < distance) { closest = index; distance = nextDistance; }
    });
    setActiveCard(closest);
  };

  const cardItems = useMemo(() => [...plans].map((plan, index) => ({plan, index})), []);

  return (
    <section className={styles.section} aria-labelledby="membership-title">
      <header className={styles.header}>
        <div className={styles.heading}>
          <p className={styles.label}>{t('label')}</p>
          <h2 id="membership-title">{t('title')}</h2>
          <p className={styles.subtitle}>{t('subtitle')}</p>
        </div>
        <div className={styles.controls}>
          <Control label={t('duration')} values={durations} selected={duration} onSelect={setDuration} />
          <Control label={t('playerCount')} values={playerLabels} selected={players} onSelect={setPlayers} />
        </div>
      </header>
      <div className={styles.track} ref={trackRef} onScroll={updateActive}>
        {cardItems.map(({plan, index}) => {
          const content = planContent[index];
          const total = plan.price * monthCounts[duration] * playerCounts[players];
          const formatted = new Intl.NumberFormat('en').format(total);
          const formulaPrice = new Intl.NumberFormat('en').format(plan.price);
          const playerText = isRtl ? playerSegment : `${playerCounts[players]} ${playerCounts[players] === 1 ? 'player' : 'players'}`;
          const durationChip = duration === 3
            ? t('yearChip')
            : t('durationChip', {duration: isRtl ? ['شهر', '3 أشهر', '6 أشهر'][duration] : String(monthCounts[duration])});
          const playerChip = players === 0 ? t('playerChip') : isRtl
            ? (players === 1 ? 'تشمل لاعبَين' : t('playersChip', {count: '3'}))
            : t('playersChip', {count: String(playerCounts[players])});

          return (
            <article className={`${styles.ticket} ${plan.key === 'pro' ? styles.pro : ''}`} data-plan={plan.key} key={plan.key}>
              <div className={styles.stub}>
                <div className={styles.topline}>
                  <div><h3>{content.name}</h3><span className={styles.badge}>{t('badge')}</span></div>
                  {plan.key === 'pro' && <span className={styles.recommended}>{t('recommended')}</span>}
                </div>
                <div className={styles.priceRow}>
                  <strong className={styles.price}>
                    {isRtl ? <>{formatted} <span>{currency}</span></> : <><span>{currency}</span> {formatted}</>}
                  </strong>
                  <span className={styles.total}>{t('total')}</span>
                </div>
                <p className={styles.formula} dir="auto">
                  {isRtl ? `${formulaPrice} ${currency} × ${durationSegment} × ${playerText}` : `${currency} ${formulaPrice} × ${durationSegment} × ${playerText}`}
                </p>
                <p className={styles.description}>{content.description}</p>
              </div>
              <div className={styles.perforation} aria-hidden="true"><span /><i /><i /></div>
              <div className={styles.details}>
                <p className={styles.featuresLabel}>{t('features')}</p>
                <ul>{content.features.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
                <div className={styles.bottom}>
                  <div className={styles.chips}>
                    <span>{durationChip}</span><span>{playerChip}</span>
                  </div>
                  <ButtonLink href="/sign-in" locale={locale} variant={plan.key === 'pro' ? 'primary' : 'secondary'}>{t('getStarted')}</ButtonLink>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className={styles.dots} aria-hidden="true">
        {plans.map((plan, index) => <span className={activeCard === index ? styles.activeDot : ''} key={plan.key} />)}
      </div>
    </section>
  );
}

function Control({label, values, selected, onSelect}: {
  label: string;
  values: string[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <fieldset className={styles.control}>
      <legend>{label}</legend>
      <div className={styles.segment}>
        {values.map((value, index) => <button type="button" aria-pressed={selected === index} onClick={() => onSelect(index)} key={value}>{value}</button>)}
      </div>
    </fieldset>
  );
}
