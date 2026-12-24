'use client';

import {useId, useState} from 'react';
import type {InputHTMLAttributes} from 'react';
import type {Locale} from '@/i18n/routing';
import styles from './field.module.css';

type DesignFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  error?: string;
  label: string;
  locale: Locale;
  type?: 'text' | 'password';
};

export function Field({error, id, label, locale, type = 'text', ...inputProps}: DesignFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className={styles.field} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <div className={`${styles.control} ${error ? styles.invalid : ''}`}>
        <input
          {...inputProps}
          aria-describedby={error ? errorId : inputProps['aria-describedby']}
          aria-invalid={error ? true : undefined}
          autoComplete={inputProps.autoComplete ?? (isPassword ? 'current-password' : undefined)}
          className={styles.input}
          id={inputId}
          type={isPassword && !passwordVisible ? 'password' : 'text'}
        />
        {isPassword && (
          <button
            aria-label={passwordVisible
              ? locale === 'ar' ? 'إخفاء كلمة المرور' : 'Hide password'
              : locale === 'ar' ? 'إظهار كلمة المرور' : 'Show password'}
            aria-pressed={passwordVisible}
            className={styles.reveal}
            onClick={() => setPasswordVisible((visible) => !visible)}
            type="button"
          >
            <span aria-hidden="true" className={styles.eye} />
          </button>
        )}
      </div>
      {error && (
        <p className={styles.error} id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
