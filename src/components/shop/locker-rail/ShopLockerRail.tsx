'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent
} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {matchesCategory, railItems, type RailItem} from '../data/catalog';
import {useShopFilter} from '../filter/ShopFilterProvider';
import {Price} from '../shared/Price';
import styles from './ShopLockerRail.module.css';

const assets = '/assets/figma/concept-2';
const dragThreshold = 6;

function Cutout({item}: {item: RailItem}) {
  const {mask} = item;
  const maskUrl = `url('${assets}/shop-mask-${item.id}.svg')`;
  const layer: CSSProperties = {
    left: `${mask.left}%`,
    top: `${mask.top}%`,
    maskImage: maskUrl,
    WebkitMaskImage: maskUrl,
    maskSize: `${mask.width}px ${mask.height}px`,
    WebkitMaskSize: `${mask.width}px ${mask.height}px`,
    maskPosition: `${mask.x}px ${mask.y}px`,
    WebkitMaskPosition: `${mask.x}px ${mask.y}px`
  };

  // Horizontal centre of the visible silhouette inside the 520px garment component, so it can hang centred on the hook.
  const centre = (mask.left / 100) * 520 + mask.x + mask.width / 2;
  const position = {'--cx': `${centre}px`} as CSSProperties;

  return (
    <span aria-hidden="true" className={`${styles.cutout} ${item.kind === 'bag' ? styles.bag : styles.garment}`} style={position}>
      <span className={styles.cutoutBox}>
        <span className={styles.cutoutLayer} style={layer}>
          <img alt="" draggable={false} src={`${assets}/shop-product-${item.id}.png`} />
        </span>
      </span>
    </span>
  );
}

export default function ShopLockerRail() {
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const t = useTranslations('ShopLockerRail');
  const {category} = useShopFilter();
  const items = railItems.filter((item) => matchesCategory(item, category));
  const [offset, setOffset] = useState(0);
  const [max, setMax] = useState(0);
  const [step, setStep] = useState(316);
  const [dragging, setDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const dragRef = useRef({active: false, moved: false, pointerId: -1, startX: 0, startOffset: 0});

  const clamp = useCallback((value: number) => Math.min(max, Math.max(0, value)), [max]);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const nextMax = Math.max(0, track.offsetWidth - viewport.clientWidth);
    const first = track.children[0] as HTMLElement | undefined;
    const second = track.children[1] as HTMLElement | undefined;
    setMax(nextMax);
    if (first && second) setStep(Math.abs(second.offsetLeft - first.offsetLeft));
    setOffset((current) => Math.min(current, nextMax));
  }, []);

  useEffect(() => {
    measure();
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure, items.length]);

  useEffect(() => {
    setOffset(0);
  }, [category]);

  const snap = (value: number) => clamp(Math.round(value / step) * step);
  const activeIndex = Math.min(items.length - 1, Math.round(offset / step));

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragRef.current = {active: true, moved: false, pointerId: event.pointerId, startX: event.clientX, startOffset: offset};
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    const delta = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) > dragThreshold) {
      drag.moved = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(drag.pointerId);
    }

    if (drag.moved) setOffset(clamp(drag.startOffset + (isRtl ? delta : -delta)));
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    drag.active = false;
    if (drag.moved) {
      setDragging(false);
      setOffset((current) => snap(current));
      if (event.currentTarget.hasPointerCapture(drag.pointerId)) {
        event.currentTarget.releasePointerCapture(drag.pointerId);
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;

    const forward = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const backward = isRtl ? 'ArrowRight' : 'ArrowLeft';

    if (event.key === forward) {
      event.preventDefault();
      setOffset(snap(offset + step));
    } else if (event.key === backward) {
      event.preventDefault();
      setOffset(snap(offset - step));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setOffset(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setOffset(max);
    }
  };

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    const hanger = (event.target as HTMLElement).closest<HTMLElement>('[data-index]');
    if (viewport) viewport.scrollLeft = 0;
    if (!hanger) return;

    const index = Number(hanger.dataset.index);
    const first = Math.round(offset / step);
    const visible = Math.max(1, Math.floor((viewport?.clientWidth ?? step) / step));
    if (index < first || index > first + visible - 1) setOffset(clamp(index * step));
  };

  const pageStep = step * 2;

  return (
    <section
      aria-label={t('label')}
      className={styles.section}
      data-surface="dark"
      hidden={items.length === 0}
    >
      <img alt="" className={styles.scene} draggable={false} src={`${assets}/shop-locker-scene.png`} />
      <div aria-hidden="true" className={styles.dim} />
      <div aria-hidden="true" className={styles.floor} />
      <div aria-hidden="true" className={styles.bar} />

      <div
        aria-label={t('label')}
        className={styles.viewport}
        onFocus={handleFocus}
        onKeyDown={handleKeyDown}
        onPointerCancel={handlePointerEnd}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onClickCapture={(event) => {
          if (dragRef.current.moved) {
            event.preventDefault();
            event.stopPropagation();
            dragRef.current.moved = false;
          }
        }}
        ref={viewportRef}
        role="region"
        tabIndex={0}
      >
        <ul
          className={styles.track}
          data-dragging={dragging ? 'true' : undefined}
          ref={trackRef}
          style={{transform: `translate3d(${isRtl ? offset : -offset}px, 0, 0)`}}
        >
          {items.map((item, index) => (
            <li className={styles.hanger} data-index={index} key={item.id}>
              <Link className={styles.hangerLink} draggable={false} href={`/shop/product/${item.id}`}>
                <span aria-hidden="true" className={styles.hook}>
                  <img alt="" draggable={false} src={`${assets}/shop-hanger-hook.svg`} />
                </span>
                <Cutout item={item} />
                <span className={styles.tag}>
                  <span className={styles.number}>No.{item.number}</span>
                  <span className={styles.name}>{t(item.id)}</span>
                  <Price amount={item.price} rtl={isRtl} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className={styles.hint}>{t('hint')}</p>

      <div className={styles.arrows}>
        <button
          aria-label={t('previous')}
          className={styles.arrow}
          disabled={offset <= 0}
          onClick={() => setOffset(clamp(offset - pageStep))}
          type="button"
        >
          <img alt="" src={`${assets}/shop-arrow-prev-${isRtl ? 'ar' : 'en'}.svg`} />
        </button>
        <button
          aria-label={t('next')}
          className={styles.arrow}
          disabled={offset >= max - 1}
          onClick={() => setOffset(clamp(offset + pageStep))}
          type="button"
        >
          <img alt="" src={`${assets}/shop-arrow-next-${isRtl ? 'ar' : 'en'}.svg`} />
        </button>
      </div>

      <div className={styles.dots}>
        {items.map((item, index) => (
          <button
            aria-current={index === activeIndex ? 'true' : undefined}
            aria-label={t('goTo', {number: index + 1})}
            className={styles.dot}
            key={item.id}
            onClick={() => setOffset(clamp(index * step))}
            type="button"
          />
        ))}
      </div>

      <img alt="" aria-hidden="true" className={`${styles.ticks} ${styles.ticksDesktop}`} draggable={false} src={`${assets}/shop-hud-ticks.svg`} />
      <img alt="" aria-hidden="true" className={`${styles.ticks} ${styles.ticksMobile}`} draggable={false} src={`${assets}/shop-hud-ticks-mobile.svg`} />
    </section>
  );
}
