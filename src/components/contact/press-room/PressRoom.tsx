'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import type {Locale} from '@/i18n/routing';
import {Button} from '@/components/design-system/button';
import {SocialIcon, type SocialPlatform} from '@/components/design-system/social-icon';
import styles from './PressRoom.module.css';

type ChannelKey = 'phone' | 'email' | 'location';

const channelKeys: Array<{
  key: ChannelKey;
  labelKey: 'phoneChannelLabel' | 'emailChannelLabel' | 'locationChannelLabel';
  valueKey: 'phoneChannelValue' | 'emailChannelValue' | 'locationChannelValue';
  icon: string;
  iconDay: string;
  iconMobile: string;
  iconMobileDay: string;
}> = [
  {
    key: 'phone',
    labelKey: 'phoneChannelLabel',
    valueKey: 'phoneChannelValue',
    icon: '/assets/figma/concept-2/contact-phone.svg',
    iconDay: '/assets/figma/concept-2/contact-phone-day.svg',
    iconMobile: '/assets/figma/concept-2/contact-phone-mobile.svg',
    iconMobileDay: '/assets/figma/concept-2/contact-phone-mobile-day.svg',
  },
  {
    key: 'email',
    labelKey: 'emailChannelLabel',
    valueKey: 'emailChannelValue',
    icon: '/assets/figma/concept-2/contact-email.svg',
    iconDay: '/assets/figma/concept-2/contact-email-day.svg',
    iconMobile: '/assets/figma/concept-2/contact-email-mobile.svg',
    iconMobileDay: '/assets/figma/concept-2/contact-email-mobile-day.svg',
  },
  {
    key: 'location',
    labelKey: 'locationChannelLabel',
    valueKey: 'locationChannelValue',
    icon: '/assets/figma/concept-2/contact-location.svg',
    iconDay: '/assets/figma/concept-2/contact-location-day.svg',
    iconMobile: '/assets/figma/concept-2/contact-location-mobile.svg',
    iconMobileDay: '/assets/figma/concept-2/contact-location-mobile-day.svg',
  },
];

const socialPlatforms: SocialPlatform[] = ['facebook', 'instagram', 'youtube', 'tiktok'];

const socialAriaLabels: Record<SocialPlatform, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
  tiktok: 'TikTok',
};

type FieldKey = 'fullName' | 'phone' | 'email' | 'message';

type ErrorKey = 'requiredError' | 'phoneError' | 'emailError';

const fieldKeys: FieldKey[] = ['fullName', 'phone', 'email', 'message'];

const fields: Array<{
  key: FieldKey;
  labelKey: 'fullNameLabel' | 'phoneLabel' | 'emailLabel' | 'messageLabel';
  placeholderKey:
    | 'fullNamePlaceholder'
    | 'phonePlaceholder'
    | 'emailPlaceholder'
    | 'messagePlaceholder';
  type?: 'text' | 'tel' | 'email';
  inputMode?: 'text' | 'tel' | 'email';
  autoComplete?: string;
  ltr?: boolean;
  textarea?: boolean;
}> = [
  {
    key: 'fullName',
    labelKey: 'fullNameLabel',
    placeholderKey: 'fullNamePlaceholder',
    type: 'text',
    inputMode: 'text',
    autoComplete: 'name',
  },
  {
    key: 'phone',
    labelKey: 'phoneLabel',
    placeholderKey: 'phonePlaceholder',
    type: 'tel',
    inputMode: 'tel',
    autoComplete: 'tel',
    ltr: true,
  },
  {
    key: 'email',
    labelKey: 'emailLabel',
    placeholderKey: 'emailPlaceholder',
    type: 'email',
    inputMode: 'email',
    autoComplete: 'email',
    ltr: true,
  },
  {
    key: 'message',
    labelKey: 'messageLabel',
    placeholderKey: 'messagePlaceholder',
    textarea: true,
  },
];

// A Saudi mobile number: optional country code (+966 / 966) or a leading 0,
// followed by a 9-digit number starting with 5 (e.g. +966 57 360 9846).
const SAUDI_PHONE_RE = /^(\+?966|0)?5\d{8}$/;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(key: FieldKey, value: string): ErrorKey | null {
  const trimmed = value.trim();
  if (trimmed === '') {
    return 'requiredError';
  }
  if (key === 'phone') {
    const normalized = trimmed.replace(/[\s()-]/g, '');
    if (!SAUDI_PHONE_RE.test(normalized)) {
      return 'phoneError';
    }
  }
  if (key === 'email' && !EMAIL_RE.test(trimmed)) {
    return 'emailError';
  }
  return null;
}

export default function PressRoom() {
  const locale = useLocale() as Locale;
  const t = useTranslations('Contact');
  const isRtl = locale === 'ar';

  const [values, setValues] = useState<Record<FieldKey, string>>({
    fullName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<FieldKey, ErrorKey | null>>({
    fullName: null,
    phone: null,
    email: null,
    message: null,
  });

  const validCount = fieldKeys.filter(key => validateField(key, values[key]) === null).length;

  const handleChange = (key: FieldKey, value: string) => {
    // Restrict the phone input to digits, the leading "+" and spacing so only a
    // Saudi-style number can be entered.
    const nextValue = key === 'phone' ? value.replace(/[^\d+\s()-]/g, '') : value;
    setValues(prev => ({...prev, [key]: nextValue}));
    if (validateField(key, nextValue) === null) {
      setErrors(prev => (prev[key] ? {...prev, [key]: null} : prev));
    }
  };

  const handleBlur = (key: FieldKey) => {
    const error = validateField(key, values[key]);
    if (error) {
      setErrors(prev => ({...prev, [key]: error}));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<FieldKey, ErrorKey | null> = {
      fullName: validateField('fullName', values.fullName),
      phone: validateField('phone', values.phone),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };
    setErrors(nextErrors);
  };

  return (
    <section className={styles.root} aria-labelledby="contact-heading">
      <div className={styles.copyColumn}>
        <p className={styles.label} id="contact-label">
          {t('label')}
        </p>
        <h1 id="contact-heading" className={styles.heading}>
          {t('heading')}
        </h1>
        <p className={styles.support}>{t('support')}</p>
        <div className={styles.channels}>
          {channelKeys.map(channel => {
            const isPhoneOrEmail = channel.key === 'phone' || channel.key === 'email';
            return (
              <div key={channel.key} className={styles.channel} dir={isRtl ? 'rtl' : 'ltr'}>
                <div className={styles.icon} aria-hidden="true">
                  <img alt="" className={styles.iconNight} src={channel.icon} />
                  <img alt="" className={styles.iconDay} src={channel.iconDay} />
                  <img alt="" className={styles.iconMobileNight} src={channel.iconMobile} />
                  <img alt="" className={styles.iconMobileDay} src={channel.iconMobileDay} />
                </div>
                <div className={styles.channelText}>
                  <p className={styles.channelLabel}>{t(channel.labelKey)}</p>
                  <p
                    className={styles.channelValue}
                    dir={isPhoneOrEmail ? 'ltr' : undefined}
                  >
                    {t(channel.valueKey)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <div className={styles.social}>
          {socialPlatforms.map(platform => (
            <span
              key={platform}
              className={styles.socialCircle}
              title={platform}
              aria-label={socialAriaLabels[platform]}
              dir="ltr"
            >
              <SocialIcon platform={platform} />
            </span>
          ))}
        </div>
      </div>

      <div className={styles.card}>
        <header className={styles.cardHeader}>
          <div className={styles.logoGroup} dir={isRtl ? 'rtl' : 'ltr'}>
            <span className={styles.badge} aria-hidden="true">
              <img alt="" className={styles.logoImg} src="/assets/figma/concept-2/logo.png" />
            </span>
            <p className={styles.cardRegLabel}>{t('registrationLabel')}</p>
          </div>
          <p className={styles.cardMarker}>{t('cardMarker')}</p>
        </header>
        <div className={styles.progress} aria-label="Registration progress">
          {fieldKeys.map((key, index) => (
            <div
              key={key}
              className={`${styles.progressBar} ${index < validCount ? styles.active : ''}`}
              aria-current={index === validCount - 1 ? 'step' : undefined}
            />
          ))}
        </div>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.fields}>
            {fields.map(field => {
              const error = errors[field.key];
              const controlClass = [
                styles.control,
                field.textarea ? styles.controlTextarea : undefined,
                error ? styles.error : undefined,
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <div key={field.key} className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor={`contact-${field.key}`}>
                    {t(field.labelKey)}
                  </label>
                  <div className={controlClass}>
                    {field.textarea ? (
                      <textarea
                        id={`contact-${field.key}`}
                        name={field.key}
                        className={styles.textarea}
                        placeholder={t(field.placeholderKey)}
                        value={values[field.key]}
                        onChange={event => handleChange(field.key, event.target.value)}
                        onBlur={() => handleBlur(field.key)}
                        aria-invalid={errors[field.key] ? true : undefined}
                      />
                    ) : (
                      <input
                        id={`contact-${field.key}`}
                        name={field.key}
                        className={styles.input}
                        type={field.type}
                        inputMode={field.inputMode}
                        placeholder={t(field.placeholderKey)}
                        autoComplete={field.autoComplete}
                        dir={field.ltr ? 'ltr' : undefined}
                        value={values[field.key]}
                        onChange={event => handleChange(field.key, event.target.value)}
                        onBlur={() => handleBlur(field.key)}
                        aria-invalid={errors[field.key] ? true : undefined}
                      />
                    )}
                  </div>
                  {error && (
                    <p className={styles.fieldError} role="alert">
                      {t(error)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <Button
            locale={locale}
            variant="primary"
            className={styles.sendButton}
            type="submit"
          >
            {t('sendButton')}
          </Button>
        </form>
      </div>
    </section>
  );
}
