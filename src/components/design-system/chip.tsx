import type {ReactNode} from 'react';
import styles from './chip.module.css';

export function Chip({children, className}: {children: ReactNode; className?: string}) {
  return (
    <span className={[styles.chip, className].filter(Boolean).join(' ')}>
      <img alt="" src="/assets/figma/concept-2/chip-dot.svg" width="6" height="6" />
      <span>{children}</span>
    </span>
  );
}
