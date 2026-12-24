'use client';

import {useEffect, useState} from 'react';
import type {CSSProperties} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {ButtonLink} from '@/components/design-system/button';
import {Chip} from '@/components/design-system/chip';
import {ThemeSwitcher} from '@/components/design-system/theme-switcher';
import {CartTrigger} from '@/components/shop/cart/CartProvider';
import StadiumMap from '@/components/stadium-map/StadiumMap';
import styles from './Navbar.module.css';

type ZoneKey = 'home' | 'about' | 'services' | 'classes' | 'trainers' | 'shop' | 'contact' | 'signIn';

const zones: Array<{key: ZoneKey; href: string; icon: string; number: string; chevron?: boolean}> = [
  {key: 'home', href: '/', icon: 'zone-home.svg', number: '01'},
  {key: 'about', href: '/about', icon: 'zone-about.svg', number: '02'},
  {key: 'services', href: '/services', icon: 'zone-services.svg', number: '03'},
  {key: 'classes', href: '/classes', icon: 'zone-classes.svg', number: '04', chevron: true},
  {key: 'trainers', href: '/trainers', icon: 'zone-trainers.svg', number: '06'},
  {key: 'shop', href: '/shop', icon: 'zone-shop.svg', number: '07'},
  {key: 'contact', href: '/contact', icon: 'zone-contact.svg', number: '08'},
  {key: 'signIn', href: '/sign-in', icon: 'zone-sign-in.svg', number: '09'}
];

const routeOrder = ['/', '/about', '/services', '/classes', '/timetable', '/trainers', '/shop', '/contact', '/sign-in'];

const iconMask = (file: string): CSSProperties => ({
  WebkitMaskImage: `url('/assets/figma/concept-2/${file}')`,
  maskImage: `url('/assets/figma/concept-2/${file}')`
});

export default function Navbar() {
  const t = useTranslations('Navigation');
  const themeT = useTranslations('Theme');
  const locale = useLocale() as 'en' | 'ar';
  const pathname = usePathname();
  const [railOpen, setRailOpen] = useState(false);
  const [classesOpen, setClassesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    setRailOpen(false);
    setClassesOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!railOpen && !mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setRailOpen(false);
        setClassesOpen(false);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [railOpen, mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));
  const activeZone = zones.find((zone) => isActive(zone.href)) ?? zones[0];
  const chipText = `${t('zone', {number: activeZone.number})} · ${t(`zones.${activeZone.key}`)}`;

  const otherLocale = locale === 'en' ? 'ar' : 'en';
  const languageGlyph = locale === 'en' ? 'ع' : 'EN';

  const currentRouteIndex = routeOrder.findIndex((route) => isActive(route));
  const prevHref = currentRouteIndex > 0 ? routeOrder[currentRouteIndex - 1] : null;
  const nextHref = routeOrder[currentRouteIndex + 1] ?? '/about';

  return (
    <>
      <div className={styles.desktopRoot}>
        <div className={styles.desktopLayer}>
          <div
            className={styles.railWrap}
            onMouseEnter={() => setRailOpen(true)}
            onMouseLeave={() => {
              setRailOpen(false);
              setClassesOpen(false);
            }}
            onFocusCapture={() => setRailOpen(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setRailOpen(false);
                setClassesOpen(false);
              }
            }}
          >
            <div className={styles.rail}>
              <Link href="/" className={styles.logoWrap} aria-label={t('brand')}>
                <img src="/assets/figma/concept-2/logo-badge.svg" alt="" className={styles.logoBadge} />
                <img src="/assets/figma/concept-2/logo.png" alt="" className={styles.logoMark} />
              </Link>

              <button
                type="button"
                className={styles.mapButton}
                aria-label={t('mapLabel')}
                onClick={() => setMapOpen(true)}
              >
                <span className={styles.mapIcon} aria-hidden="true" />
                <span className={styles.mapLabel}>{t('map')}</span>
              </button>

              <nav className={styles.zones} aria-label={t('label')}>
                {zones.map((zone) => {
                  const zoneLink = (
                    <Link
                      key={zone.key}
                      href={zone.href}
                      className={`${styles.zoneLink} ${isActive(zone.href) ? styles.zoneActive : ''}`}
                      aria-label={`${t(zone.key)} — ${t(`zones.${zone.key}`)}`}
                    >
                      <span className={styles.zoneIcon} style={iconMask(zone.icon)} aria-hidden="true" />
                      <span className={styles.zoneLabel}>{t(zone.key)}</span>
                      {zone.chevron && (
                        <span
                          className={styles.chevron}
                          style={iconMask(`classes-chevron-${locale}.svg`)}
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );

                  if (zone.key !== 'classes') {
                    return zoneLink;
                  }

                  return (
                    <div
                      key={zone.key}
                      className={styles.classesWrap}
                      onMouseEnter={() => setClassesOpen(true)}
                      onMouseLeave={() => setClassesOpen(false)}
                      onFocusCapture={() => setClassesOpen(true)}
                      onBlurCapture={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                          setClassesOpen(false);
                        }
                      }}
                    >
                      {zoneLink}
                      {classesOpen && (
                        <div className={styles.classesDropdown} role="menu" aria-label={t('classesMenu')}>
                          <span className={styles.classesHeader}>{t('classes')}</span>
                          <Link href="/classes" className={styles.classesRow} role="menuitem">
                            <span className={styles.classesIndex}>04</span>
                            <span className={styles.classesLabel}>{t('allClasses')}</span>
                          </Link>
                          <Link href="/timetable" className={styles.classesRow} role="menuitem">
                            <span className={styles.classesIndex}>05</span>
                            <span className={styles.classesLabel}>{t('timetable')}</span>
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <div className={`${styles.flyout} ${railOpen ? styles.flyoutOpen : ''}`} aria-hidden={!railOpen}>
                {zones.map((zone) => (
                  <Link key={zone.key} href={zone.href} className={styles.flyoutItem} tabIndex={railOpen ? 0 : -1}>
                    <span className={`${styles.flyoutPage} ${isActive(zone.href) ? styles.flyoutPageActive : ''}`}>
                      {t(zone.key)}
                    </span>
                    <span className={styles.flyoutZone}>{t(`zones.${zone.key}`)}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <header className={styles.hud}>
            <Chip>{chipText}</Chip>
            <div className={styles.hudUtilities}>
              <Link href={pathname} locale={otherLocale} className={styles.iconButton} aria-label={t('language')}>
                <span className={styles.langGlyph}>{languageGlyph}</span>
              </Link>
              <ThemeSwitcher />
              <CartTrigger className={styles.iconButton} label={t('cart')}>
                <span className={styles.hudCartIcon} aria-hidden="true" />
              </CartTrigger>
            </div>
            <ButtonLink href="/sign-in" locale={locale} variant="primary">
              {t('getStarted')}
            </ButtonLink>
          </header>
        </div>
      </div>

      <div className={styles.mobileRoot}>
        <header className={styles.mobileTop}>
          <div className={styles.mobileTopRow}>
            <Link
              href="/"
              className={styles.mobileLogo}
              aria-label={t('brand')}
              onClick={() => setMobileMenuOpen(false)}
            >
              <img src="/assets/figma/concept-2/logo.png" alt="" />
            </Link>
            <Chip>{chipText}</Chip>
            <div className={styles.mobileActions}>
              <CartTrigger
                className={styles.mobileActionButton}
                label={t('cart')}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className={styles.mobileCartIcon} aria-hidden="true" />
              </CartTrigger>
              <button
                type="button"
                className={`${styles.mobileActionButton} ${mobileMenuOpen ? styles.mobileActionActive : ''}`}
                aria-label={mobileMenuOpen ? t('menuClose') : t('menuOpen')}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-menu"
                onClick={() => setMobileMenuOpen((open) => !open)}
              >
                <span className={styles.mobileMapIcon} aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className={styles.mobileMenu} id="mobile-navigation-menu">
            <nav className={styles.mobileMenuNav} aria-label={t('label')}>
              {zones.map((zone) => (
                <Link
                  key={zone.key}
                  href={zone.href}
                  className={`${styles.mobileMenuLink} ${isActive(zone.href) ? styles.mobileMenuLinkActive : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className={styles.mobileMenuPage}>{t(zone.key)}</span>
                  <span className={styles.mobileMenuZone}>{t(`zones.${zone.key}`)}</span>
                </Link>
              ))}
            </nav>
            <div className={styles.mobileMenuPrefs}>
              <span className={styles.mobileMenuHeading}>{t('preferences')}</span>
              <div className={styles.mobileMenuControlRow}>
                <div className={styles.mobilePrefGroup}>
                  <span className={styles.mobilePrefLabel}>{t('languageLabel')}</span>
                  <Link
                    href={pathname}
                    locale={otherLocale}
                    className={styles.iconButton}
                    aria-label={t('language')}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className={styles.langGlyph}>{languageGlyph}</span>
                  </Link>
                </div>
                <div className={styles.mobilePrefGroup}>
                  <span className={styles.mobilePrefLabel}>{themeT('label')}</span>
                  <ThemeSwitcher />
                </div>
              </div>
            </div>
          </div>
        )}

        <nav className={styles.mobileNav} aria-label={t('label')}>
          <div className={styles.mobileNavBoard}>
            {prevHref ? (
              <Link href={prevHref} className={styles.navControl} aria-label={t('previous')}>
                <img src={`/assets/figma/concept-2/nav-prev-${locale}.svg`} alt="" />
              </Link>
            ) : (
              <span className={`${styles.navControl} ${styles.navControlInert}`} aria-disabled="true" aria-label={t('previous')}>
                <img src={`/assets/figma/concept-2/nav-prev-${locale}.svg`} alt="" />
              </span>
            )}
            <button
              type="button"
              className={styles.navNow}
              aria-label={t('mapLabel')}
              onClick={() => setMapOpen(true)}
            >
              <span className={styles.navNowIcon} style={iconMask(activeZone.icon)} aria-hidden="true" />
            </button>
            <Link href={nextHref} className={styles.navControl} aria-label={t('next')}>
              <img src={`/assets/figma/concept-2/nav-next-${locale}.svg`} alt="" />
            </Link>
          </div>
        </nav>
      </div>

      <StadiumMap open={mapOpen} onClose={() => setMapOpen(false)} />
    </>
  );
}
