import type {ButtonHTMLAttributes, ComponentProps, ReactNode} from 'react';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import styles from './button.module.css';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type DesignButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  children: ReactNode;
  locale: Locale;
  variant?: ButtonVariant;
};

const arrows = {
  en: {
    primary: '/assets/figma/concept-2/arrow-en.svg',
    secondary: '/assets/figma/concept-2/arrow-en-secondary.svg',
    secondaryDay: '/assets/figma/concept-2/arrow-en-secondary-day.svg',
    ghost: '/assets/figma/concept-2/arrow-en-secondary.svg',
    ghostDay: '/assets/figma/concept-2/arrow-en-secondary-day.svg',
    ghostHover: '/assets/figma/concept-2/arrow-en-ghost-hover.svg',
    ghostHoverDay: '/assets/figma/concept-2/arrow-en-ghost-hover-day.svg'
  },
  ar: {
    primary: '/assets/figma/concept-2/arrow-ar.svg',
    secondary: '/assets/figma/concept-2/arrow-ar-secondary.svg',
    secondaryDay: '/assets/figma/concept-2/arrow-ar-secondary-day.svg',
    ghost: '/assets/figma/concept-2/arrow-ar-secondary.svg',
    ghostDay: '/assets/figma/concept-2/arrow-ar-secondary-day.svg',
    ghostHover: '/assets/figma/concept-2/arrow-ar-ghost-hover.svg',
    ghostHoverDay: '/assets/figma/concept-2/arrow-ar-ghost-hover-day.svg'
  }
} satisfies Record<Locale, Record<string, string>>;

export function Button({children, className, locale, variant = 'primary', ...props}: DesignButtonProps) {
  return (
    <button
      className={[styles.button, styles[variant], className].filter(Boolean).join(' ')}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      {...props}
    >
      <span>{children}</span>
      <ButtonArrow locale={locale} variant={variant} />
    </button>
  );
}

function ButtonArrow({locale, variant}: {locale: Locale; variant: ButtonVariant}) {
  const assets = arrows[locale];

  return (
    <span aria-hidden="true" className={styles.arrow}>
      {variant === 'primary' ? (
        <img alt="" className={styles.arrowDefault} src={assets.primary} />
      ) : (
        <>
          <img alt="" className={styles.arrowDefault} src={assets.secondary} />
          <img alt="" className={`${styles.arrowDefault} ${styles.arrowDay}`} src={variant === 'ghost' ? assets.ghostDay : assets.secondaryDay} />
          {variant === 'ghost' && (
            <>
              <img alt="" className={styles.arrowHover} src={assets.ghostHover} />
              <img alt="" className={`${styles.arrowHover} ${styles.arrowDayHover}`} src={assets.ghostHoverDay} />
            </>
          )}
        </>
      )}
    </span>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, 'locale'> & {
  locale: Locale;
  variant?: ButtonVariant;
};

export function ButtonLink({children, className, locale, variant = 'primary', ...props}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      locale={locale}
      className={[styles.button, styles[variant], className].filter(Boolean).join(' ')}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <span>{children}</span>
      <ButtonArrow locale={locale} variant={variant} />
    </Link>
  );
}
