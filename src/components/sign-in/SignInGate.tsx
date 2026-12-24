'use client';

import {useEffect, useRef, useState} from 'react';
import type {ChangeEvent, FormEvent} from 'react';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {Button} from '@/components/design-system/button';
import {Field} from '@/components/design-system/field';
import styles from './SignInGate.module.css';

type Mode = 'signin' | 'create';
type Stage = 'form' | 'granted';
type FieldName = 'fullName' | 'email' | 'password' | 'confirmPassword';
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const emptyValues: Values = {fullName: '', email: '', password: '', confirmPassword: ''};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const assets = '/assets/figma/concept-2';

export default function SignInGate({locale}: {locale: Locale}) {
  const t = useTranslations('SignInGate');
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const [mode, setMode] = useState<Mode>('signin');
  const [stage, setStage] = useState<Stage>('form');
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const timers = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const hudHeight = mode === 'create' ? (locale === 'ar' ? '1064' : '1052') : '880';

  const update = (name: FieldName) => (event: ChangeEvent<HTMLInputElement>) => {
    const {value} = event.target;
    setValues((current) => ({...current, [name]: value}));
    setErrors((current) => ({...current, [name]: undefined}));
  };

  const switchMode = (next: Mode) => {
    if (next === mode) {
      return;
    }

    setMode(next);
    setErrors({});
  };

  const validate = () => {
    const next: Errors = {};

    if (mode === 'create' && !values.fullName.trim()) {
      next.fullName = t('errorRequired');
    }

    if (!values.email.trim()) {
      next.email = t('errorRequired');
    } else if (!emailPattern.test(values.email.trim())) {
      next.email = t('errorEmail');
    }

    if (!values.password) {
      next.password = t('errorRequired');
    } else if (mode === 'create' && values.password.length < 8) {
      next.password = t('errorPasswordMin');
    }

    if (mode === 'create') {
      if (!values.confirmPassword) {
        next.confirmPassword = t('errorRequired');
      } else if (values.confirmPassword !== values.password) {
        next.confirmPassword = t('errorPasswordMatch');
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitting || !validate()) {
      return;
    }

    setSubmitting(true);
    timers.current.push(
      setTimeout(() => {
        setSubmitting(false);
        setStage('granted');
        timers.current.push(
          setTimeout(() => {
            setStage('form');
            setMode('signin');
            setValues(emptyValues);
            setErrors({});
          }, 3000)
        );
      }, 800)
    );
  };

  const granted = stage === 'granted';
  const isCreate = mode === 'create';

  return (
    <section className={styles.root} data-gate-hud={hudHeight} data-mode={mode}>
      <div className={styles.gate}>
        <div className={styles.stage} data-surface="dark" dir="ltr">
          <div className={styles.scene}>
            <img alt="" className={styles.sceneImage} src={`${assets}/gate-scene.png`} />
            <span className={styles.shadeHorizontal} />
            <span className={styles.shadeVertical} />
          </div>
          <img alt="" className={styles.hud} src={`${assets}/gate-hud-${hudHeight}.svg`} />
          <div className={styles.copy} dir={dir}>
            <p className={styles.copyLabel}>
              <span className={styles.dot} />
              {t('label')}
            </p>
            <p className={styles.copyHeading}>
              <span>{t('headingFirst')}</span>
              <span className={styles.copyAccent}>{t('headingSecond')}</span>
            </p>
          </div>
        </div>

        <div className={styles.passArea}>
          <div className={styles.pass} dir={dir}>
            <div className={styles.tabsWrap} inert={granted} data-granted={granted}>
              <div className={styles.tabs}>
                <button
                  aria-pressed={!isCreate || granted}
                  className={`${styles.tab} ${!isCreate || granted ? styles.tabActive : ''}`}
                  onClick={() => switchMode('signin')}
                  type="button"
                >
                  {t('tabSignIn')}
                </button>
                <button
                  aria-pressed={isCreate && !granted}
                  className={`${styles.tab} ${isCreate && !granted ? styles.tabActive : ''}`}
                  onClick={() => switchMode('create')}
                  type="button"
                >
                  {t('tabCreate')}
                </button>
              </div>
            </div>

            {granted ? (
              <div className={styles.granted} role="status">
                <span className={styles.check}>
                  <img alt="" height="27" src={`${assets}/gate-check.svg`} width="36" />
                </span>
                <p className={styles.eyebrow}>{t('grantedEyebrow')}</p>
                <h2 className={styles.grantedTitle}>{t('grantedHeading')}</h2>
                <p className={styles.grantedText}>{t('grantedSentence')}</p>
              </div>
            ) : (
              <form className={styles.form} noValidate onSubmit={handleSubmit}>
                <div className={styles.welcome}>
                  <p className={styles.eyebrow}>{isCreate ? t('eyebrowCreate') : t('eyebrowSignIn')}</p>
                  <h1 className={styles.title}>{isCreate ? t('titleCreate') : t('titleSignIn')}</h1>
                </div>

                {isCreate && (
                  <Field
                    autoComplete="name"
                    error={errors.fullName}
                    label={t('labelFullName')}
                    locale={locale}
                    onChange={update('fullName')}
                    placeholder={t('placeholderFullName')}
                    value={values.fullName}
                  />
                )}
                <Field
                  autoComplete="email"
                  error={errors.email}
                  inputMode="email"
                  label={t('labelEmail')}
                  locale={locale}
                  onChange={update('email')}
                  placeholder={t('placeholderEmail')}
                  value={values.email}
                />
                <Field
                  autoComplete={isCreate ? 'new-password' : 'current-password'}
                  error={errors.password}
                  label={t('labelPassword')}
                  locale={locale}
                  onChange={update('password')}
                  placeholder={t('placeholderPassword')}
                  type="password"
                  value={values.password}
                />

                {isCreate ? (
                  <>
                    <p className={styles.hint}>{t('hintPassword')}</p>
                    <Field
                      autoComplete="new-password"
                      error={errors.confirmPassword}
                      label={t('labelConfirmPassword')}
                      locale={locale}
                      onChange={update('confirmPassword')}
                      placeholder={t('placeholderConfirmPassword')}
                      type="password"
                      value={values.confirmPassword}
                    />
                  </>
                ) : (
                  <Link className={`${styles.link} ${styles.forgot}`} href="/contact">
                    {t('forgotPassword')}
                  </Link>
                )}

                <Button
                  aria-busy={submitting}
                  className={styles.submit}
                  disabled={submitting}
                  locale={locale}
                  type="submit"
                >
                  {isCreate ? t('buttonCreate') : t('buttonSignIn')}
                </Button>

                <div className={styles.footerLinks}>
                  <Link className={styles.help} href="/contact">
                    {t('footerHelp')}
                  </Link>
                  <button
                    className={`${styles.link} ${styles.switch}`}
                    onClick={() => switchMode(isCreate ? 'signin' : 'create')}
                    type="button"
                  >
                    {isCreate ? t('footerSwitchSignIn') : t('footerSwitchCreate')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
