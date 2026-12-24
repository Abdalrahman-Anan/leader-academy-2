'use client';

import {useEffect, useRef} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {useTheme} from '@/components/design-system/theme-provider';
import type {Locale} from '@/i18n/routing';
import styles from './StadiumMap.module.css';

interface Zone {
  id: string;
  page: string;
  zone: string;
  href: string;
}

interface Pin {
  id: string;
  label: string;
  xEn: number;
  xAr: number;
  y: number;
}

const ZONES: Array<Zone> = [
  {id: 'home', page: 'Home', zone: 'Kick-off', href: '/'},
  {id: 'about', page: 'About', zone: 'Clubhouse', href: '/about'},
  {id: 'services', page: 'Services', zone: 'Training ground', href: '/services'},
  {id: 'classes', page: 'Classes', zone: 'Tactics room', href: '/classes'},
  {id: 'timetable', page: 'Timetable', zone: 'Scoreboard', href: '/timetable'},
  {id: 'trainers', page: 'Trainers', zone: "Players' tunnel", href: '/trainers'},
  {id: 'shop', page: 'Shop', zone: 'Locker room', href: '/shop'},
  {id: 'contact', page: 'Contact', zone: 'Press room', href: '/contact'},
  {id: 'signIn', page: 'Sign in', zone: 'The gate', href: '/sign-in'}
];

const PINS: Array<Pin> = [
  {id: 'home', label: '01', xEn: 968, xAr: 428, y: 424},
  {id: 'about', label: '02', xEn: 968, xAr: 428, y: 124},
  {id: 'services', label: '03', xEn: 1243.77, xAr: 152.23, y: 211.87},
  {id: 'classes', label: '04', xEn: 1358, xAr: 38, y: 424},
  {id: 'timetable', label: '05', xEn: 1243.77, xAr: 152.23, y: 636.13},
  {id: 'trainers', label: '06', xEn: 968, xAr: 428, y: 724},
  {id: 'shop', label: '07', xEn: 692.23, xAr: 703.77, y: 636.13},
  {id: 'contact', label: '08', xEn: 578, xAr: 818, y: 424},
  {id: 'signIn', label: '09', xEn: 692.23, xAr: 703.77, y: 211.87}
];

const MARKERS: Record<string, string> = {
  home: '01',
  about: '02',
  services: '03',
  classes: '04',
  timetable: '\u21F3',
  trainers: '05',
  shop: '06',
  contact: '07',
  signIn: '08'
};

export default function StadiumMap({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations('StadiumMap');
  const themeT = useTranslations('Theme');
  const {theme, setTheme} = useTheme();
  const pathname = usePathname();
  const currentLocale = useLocale() as Locale;
  const isRtl = currentLocale === 'ar';
  const otherLocale = currentLocale === 'en' ? 'ar' : 'en';

  const isZoneActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  const activeZoneId = ZONES.find((zone) => isZoneActive(zone.href))?.id ?? 'home';

  const overlayRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Focus the overlay for keyboard accessibility
    overlayRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!open) {
    return null;
  }

  const closeSrc = theme === 'Night'
    ? '/assets/figma/concept-2/8ab001ac6392d9e9.svg'
    : '/assets/figma/concept-2/388df0c150ed85dc.svg';
  const mobileCloseSrc = theme === 'Night'
    ? '/assets/figma/concept-2/5e6ce01437350161.svg'
    : '/assets/figma/concept-2/1c3f440c9b92ca25.svg';

  const zones = ZONES.map((zone) => ({
    ...zone,
    page: t(`zones.${zone.id}.page` as unknown as never),
    zone: t(`zones.${zone.id}.zone` as unknown as never)
  }));

  const themeOptions = [
    {
      id: 'Day' as const,
      active: theme === 'Day',
      icon: theme === 'Day' ? 'theme-day-active.svg' : 'theme-day.svg',
      label: themeT('Day')
    },
    {
      id: 'Night' as const,
      active: theme === 'Night',
      icon: theme === 'Night' ? 'theme-night.svg' : theme === 'Day' ? 'theme-night-inactive-day.svg' : 'theme-night-inactive.svg',
      label: themeT('Night')
    }
  ];

  return (
    <div
      ref={overlayRef}
      tabIndex={-1}
      className={styles.root}
      role="dialog"
      aria-modal="true"
      aria-label={t('zonesLabel')}
    >
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.sceneWrap}>
          <img
            className={styles.scene}
            src="/assets/figma/concept-2/a585e38aadca7784.png"
            alt=""
            style={{transform: isRtl ? 'translateX(-250px)' : 'translateX(250px)'}}
          />
        </div>
        <div className={styles.dim} />
        <div className={styles.scrim} />
      </div>

      <main className={styles.stage}>
        <header className={styles.header}>
          <div className={styles.labelRow}>
            {isRtl ? (
              <>
                <span className={styles.label}>{t('label')}</span>
                <span className={styles.accentDot} aria-hidden="true" />
              </>
            ) : (
              <>
                <span className={styles.accentDot} aria-hidden="true" />
                <span className={styles.label}>{t('label')}</span>
              </>
            )}
          </div>
          <h1 className={[styles.heading, styles.mobileHeading].filter(Boolean).join(' ')}>
            {t('heading')}
          </h1>
          <p className={styles.sentence}>{t('sentence')}</p>
        </header>

        <nav className={styles.zones} aria-label={t('zonesLabel')}>
          {zones.map((zone) => {
            const active = zone.id === activeZoneId;
            const isTimetable = zone.id === 'timetable';
            return (
              <Link
                key={zone.id}
                href={zone.href}
                onClick={onClose}
                className={[
                  styles.row,
                  active && styles.rowActive,
                  isTimetable && styles.rowTimetable
                ].filter(Boolean).join(' ')}
                aria-label={`${zone.page} — ${zone.zone}`}
                aria-current={active ? 'page' : undefined}
              >
                <span className={styles.marker} dir="ltr">
                  {MARKERS[zone.id]}
                </span>
                <span className={styles.pageName}>{zone.page}</span>
                <span className={styles.dash}>—</span>
                <span className={styles.description}>{zone.zone}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label={t('close')}
        >
          <img className={styles.closeImage} src={closeSrc} alt="" width="56" height="56" />
        </button>

        <img className={styles.hud} src="/assets/figma/concept-2/e393098e0424662e.svg" alt="" />
      </main>

      <nav className={styles.pins} aria-label={t('zonesLabel')}>
        {PINS.map((pin) => {
          const active = pin.id === activeZoneId;
          const destination = ZONES.find((zone) => zone.id === pin.id)?.href ?? '/';
          const zone = zones.find((zone) => zone.id === pin.id);
          return (
            <Link
              key={pin.id}
              href={destination}
              onClick={onClose}
              className={[styles.pin, active && styles.pinActive].filter(Boolean).join(' ')}
              style={{
                left: `calc(${(isRtl ? pin.xAr : pin.xEn) / 1440 * 100}% + ${isRtl ? 4 : -1}vw)`,
                top: `${pin.y / 900 * 100}%`,
                transform: 'translate(-50%, -50%)'
              }}
              aria-label={zone ? `${zone.page} — ${zone.zone}` : t('zonesLabel')}
              aria-current={active ? 'page' : undefined}
            >
              <span className={styles.pinLabel} dir="ltr">
                {pin.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <header className={styles.mobileTop}>
        <div className={styles.mobileTopRow}>
          {isRtl ? (
            <>
              <button
                type="button"
                className={styles.mobileClose}
                onClick={onClose}
                aria-label={t('close')}
              >
                <img className={styles.mobileCloseImage} src={mobileCloseSrc} alt="" width="44" height="44" />
              </button>
              <span className={styles.mobileLabel}>{t('label')}</span>
            </>
          ) : (
            <>
              <span className={styles.mobileLabel}>{t('label')}</span>
              <button
                type="button"
                className={styles.mobileClose}
                onClick={onClose}
                aria-label={t('close')}
              >
                <img className={styles.mobileCloseImage} src={mobileCloseSrc} alt="" width="44" height="44" />
              </button>
            </>
          )}
        </div>
      </header>

      <div className={styles.toggles}>
        <div className={styles.themeGroup} role="group" aria-label={themeT('label')}>
          <div className={styles.themeControl}>
            {themeOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={styles.themeButton}
                aria-label={option.label}
                aria-pressed={option.active}
                onClick={() => setTheme(option.id)}
              >
                <img
                  className={styles.themeIcon}
                  src={`/assets/figma/concept-2/${option.icon}`}
                  alt=""
                  width="20"
                  height="20"
                />
              </button>
            ))}
          </div>
          <Link
            href={pathname}
            locale={otherLocale}
            className={styles.languageButton}
            aria-label={t('language')}
          >
            {currentLocale === 'en' ? t('switchToArabic') : t('switchToEnglish')}
          </Link>
        </div>
      </div>
    </div>
  );
}
