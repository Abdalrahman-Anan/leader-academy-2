'use client';

import styles from './theme-switcher.module.css';
import {useTranslations} from 'next-intl';
import {useTheme} from './theme-provider';

const activeIcon = {
  Day: 'theme-day-active.svg',
  Night: 'theme-night.svg'
};

const inactiveIcon = {
  Day: 'theme-day.svg',
  Night: 'theme-night-inactive-day.svg'
};

export function ThemeSwitcher() {
  const {theme, setTheme} = useTheme();
  const t = useTranslations('Theme');

  return (
    <div className={styles.switcher} role="group" aria-label={t('label')} dir="ltr">
      {(['Day', 'Night'] as const).map((option) => {
        const icon = theme === option ? activeIcon[option] : inactiveIcon[option];

        return (
          <button
            aria-label={t(option)}
            aria-pressed={theme === option}
            className={styles.option}
            key={option}
            onClick={() => setTheme(option)}
            type="button"
          >
            <img
              alt=""
              height="40"
              src={`/assets/figma/concept-2/${icon}`}
              width="40"
            />
          </button>
        );
      })}
    </div>
  );
}