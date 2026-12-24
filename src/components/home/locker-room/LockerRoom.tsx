'use client';

import {useEffect, useRef, useState, type PointerEvent, type KeyboardEvent} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {ButtonLink} from '@/components/design-system/button';
import type {Locale} from '@/i18n/routing';
import styles from './LockerRoom.module.css';

const productAssets = [
  {image: 'product-jacket.png', mask: 'product-mask-jacket.svg', className: 'jacket'},
  {image: 'product-hoodie.png', mask: 'product-mask-hoodie.svg', className: 'hoodie'},
  {image: 'product-jersey.png', mask: 'product-mask-jersey.svg', className: 'jersey'}
] as const;

type Product = {name: string; price: string};

export default function LockerRoom() {
  const locale = useLocale() as Locale;
  const t = useTranslations('LockerRoom');
  const [shown, setShown] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({startX: 0, startOffset: 0});
  const isRtl = locale === 'ar';
  const products = t.raw('products') as Product[];
  const categories = t.raw('categories') as string[];
  const orderedProducts = isRtl ? [...products].reverse() : products;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, {threshold: 0.15});

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const updateOffset = (nextOffset: number) => {
    setDragOffset(clampOffset(nextOffset, viewportRef.current, trackRef.current, isRtl));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {startX: event.clientX, startOffset: dragOffset};
    setDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    event.preventDefault();
    const delta = event.clientX - dragRef.current.startX;
    updateOffset(dragRef.current.startOffset + delta);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = viewportRef.current?.clientWidth ? Math.min(viewportRef.current.clientWidth * .65, 260) : 190;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      updateOffset(dragOffset - step);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      updateOffset(dragOffset + step);
    } else if (event.key === 'Home') {
      event.preventDefault();
      updateOffset(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      updateOffset(getMaxOffset(viewportRef.current, trackRef.current) * (isRtl ? 1 : -1));
    }
  };

  return (
    <section
      aria-labelledby="locker-room-title"
      className={styles.section}
      data-shown={shown ? 'true' : undefined}
      data-surface="dark"
      ref={sectionRef}
    >
      <div className={styles.copy}>
        <SectionLabel>{t('label')}</SectionLabel>
        <h2 id="locker-room-title">{t('title')}</h2>
        <p>{t('description')}</p>
        <div className={styles.categories}>
          {categories.map(category => <span key={category}>{category}</span>)}
        </div>
      </div>

      <div className={styles.scene}>
        <div className={styles.rail} aria-hidden="true" />
        <div
          aria-label={t('railLabel')}
          className={`${styles.products} ${dragging ? styles.dragging : ''}`}
          onKeyDown={handleKeyDown}
          onPointerCancel={handlePointerEnd}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          ref={viewportRef}
          role="region"
          tabIndex={0}
        >
          <div className={styles.productsTrack} ref={trackRef} style={{transform: `translate3d(${dragOffset}px, 0, 0)`}}>
            {orderedProducts.map(product => {
              const productIndex = products.findIndex(item => item.name === product.name);
              const asset = productAssets[productIndex];
              return (
                <article className={`${styles.product} ${styles[asset.className]}`} key={product.name}>
                  <img alt="" className={styles.hanger} draggable={false} src="/assets/figma/concept-2/product-hanger.svg" />
                  <img alt="" className={styles.tagString} draggable={false} src="/assets/figma/concept-2/product-tag-string.svg" />
                  <span
                    className={styles.productVisual}
                    style={{
                      maskImage: `url('/assets/figma/concept-2/${asset.mask}')`,
                      WebkitMaskImage: `url('/assets/figma/concept-2/${asset.mask}')`
                    }}
                  >
                    <img alt="" className={styles.productImage} draggable={false} src={`/assets/figma/concept-2/${asset.image}`} />
                  </span>
                  <div className={styles.productTag}>
                    <span>{product.name}</span>
                    <strong dir="ltr">{isRtl ? <>{product.price} {t('currency')}</> : <>{t('currency')} {product.price}</>}</strong>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <ButtonLink href="/shop" locale={locale}>{t('shop')}</ButtonLink>
        <span className={styles.dragChip} aria-hidden="true">
          <span className={styles.desktopDrag}>{t('dragDesktop')}</span>
          <span className={styles.mobileDrag}>{t('dragMobile')}</span>
        </span>
      </div>
      <img alt="" className={styles.ticks} src="/assets/figma/concept-2/locker-room-ticks.svg" />
    </section>
  );
}

function clampOffset(value: number, viewport: HTMLDivElement | null, track: HTMLDivElement | null, rtl: boolean) {
  const maxOffset = getMaxOffset(viewport, track);
  return rtl ? Math.max(0, Math.min(maxOffset, value)) : Math.min(0, Math.max(-maxOffset, value));
}

function getMaxOffset(viewport: HTMLDivElement | null, track: HTMLDivElement | null) {
  if (!viewport || !track) return 0;
  return Math.max(0, track.scrollWidth - viewport.clientWidth);
}

function SectionLabel({children}: {children: string}) {
  return <p className={styles.label}><span aria-hidden="true" />{children}</p>;
}
