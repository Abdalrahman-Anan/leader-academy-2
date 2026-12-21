'use client';

import {useId, useState} from 'react';
import type {InputHTMLAttributes} from 'react';
import type {Locale} from '@/i18n/routing';
import styles from './field.module.css';

type DesignFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string;
  locale: Locale;
  type?: 'text' | 'password';
};

export function Field({id, label, locale, type = 'text', ...inputProps}: DesignFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className={styles.field} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <div className={styles.control}>
        <input
          {...inputProps}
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
            className={styles.reveal}
            onClick={() => setPasswordVisible((visible) => !visible)}
            type="button"
          >
            <img alt="" height="20" src="/assets/figma/concept-2/eye.svg" width="20" />
          </button>
        )}
      </div>
    </div>
  );
}
