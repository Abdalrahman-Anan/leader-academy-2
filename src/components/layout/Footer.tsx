'use client';

import {FormEvent} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {SocialIcon, type SocialPlatform} from '@/components/design-system/social-icon';
import type {Locale} from '@/i18n/routing';
import styles from './Footer.module.css';

const socialPlatforms: SocialPlatform[] = ['facebook', 'instagram', 'youtube', 'tiktok'];
const footerLinks = [
  {key: 'about', href: '/about'},
  {key: 'services', href: '/services'},
  {key: 'classes', href: '/classes'},
  {key: 'team', href: '/trainers'},
  {key: 'shop', href: '/shop'}
] as const;

type PaymentMethod = 'Visa' | 'Mastercard' | 'Apple Pay' | 'mada' | 'Amex';

export default function Footer() {
  const locale = useLocale() as Locale;
  const t = useTranslations('Footer');
  const isRtl = locale === 'ar';

  const preventSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <section className={styles.brand} aria-labelledby="footer-brand-title">
          <h2 id="footer-brand-title" className={styles.srOnly}>Leader Academy</h2>
          <div className={styles.logoBadge}><img alt="" src="/assets/figma/concept-2/logo.png" /></div>
          <p>{t('brandDescription')}</p>
          <div className={styles.socials} aria-label={t('socialLabel')}>
            {socialPlatforms.map(platform => (
              <span className={styles.socialButton} key={platform} title={platform}>
                <SocialIcon platform={platform} />
              </span>
            ))}
          </div>
        </section>

        <section className={styles.column} aria-labelledby="footer-explore-title">
          <h2 id="footer-explore-title">{t('explore')}</h2>
          <nav aria-label={t('explore')}>
            {footerLinks.map(link => <Link href={link.href} key={link.key}>{t(link.key)}</Link>)}
          </nav>
        </section>

        <section className={`${styles.column} ${styles.contact}`} aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">{t('contact')}</h2>
          <p>{t('addressOne')}<br />{t('addressTwo')}</p>
          <p>{t('help')}</p>
          <a href="mailto:info@anansky.net">info@anansky.net</a>
          <a href="tel:+966573609846" dir="ltr">+966 57 360 9846</a>
        </section>

        <section className={`${styles.column} ${styles.newsletter}`} aria-labelledby="footer-newsletter-title">
          <h2 id="footer-newsletter-title">{t('newsletter')}</h2>
          <p>{t('newsletterIntro')}</p>
          <form onSubmit={preventSubmit}>
            <div className={styles.emailRow}>
              <label className={styles.srOnly} htmlFor="footer-email">{t('emailLabel')}</label>
              <input id="footer-email" name="email" placeholder={t('emailPlaceholder')} required type="email" />
              <button type="submit">
                <span>{t('subscribe')}</span>
                <img alt="" src={`/assets/figma/concept-2/${isRtl ? 'arrow-ar.svg' : 'arrow-en.svg'}`} />
              </button>
            </div>
            <label className={styles.agree}>
              <input aria-label={t('agreeLabel')} name="privacy" required type="checkbox" />
              <span>{t('agree')}</span>
            </label>
          </form>
        </section>
      </div>

      <div className={styles.divider} />
      <div className={styles.bottom}>
        <p>{t('legal')}</p>
        <div className={styles.payments} aria-label={t('paymentLabel')}>
          {(t.raw('paymentMethods') as PaymentMethod[]).map(method => <PaymentBadge key={method} method={method} />)}
        </div>
      </div>
      <div className={styles.wordmark} aria-hidden="true">{isRtl ? 'ليدر أكاديمي' : 'LEADER ACADEMY'}</div>
    </footer>
  );
}

function PaymentBadge({method}: {method: PaymentMethod}) {
  return (
    <span className={`${styles.paymentBadge} ${method === 'Amex' ? styles.amexBadge : ''}`} aria-label={method} dir="ltr">
      {method === 'Visa' && <span className={styles.visaMark}>VISA</span>}
      {method === 'Mastercard' && <img alt="" className={styles.mastercardMark} src="/assets/figma/concept-2/payment-mastercard.svg" />}
      {method === 'Apple Pay' && (
        <span className={styles.applePayMark}>
          <img alt="" src="/assets/figma/concept-2/payment-apple.svg" />
          <span>Pay</span>
        </span>
      )}
      {method === 'mada' && (
        <span className={styles.madaMark}>
          <span className={styles.madaBars} aria-hidden="true"><i /><i /></span>
          <span>mada</span>
        </span>
      )}
      {method === 'Amex' && <span className={styles.amexMark}>AMEX</span>}
    </span>
  );
}
