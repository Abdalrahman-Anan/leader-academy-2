import styles from './Price.module.css';

const currency = '\u20C1';

export function Price({amount, rtl, className}: {amount: string; rtl: boolean; className?: string}) {
  return (
    <bdi className={[styles.price, className].filter(Boolean).join(' ')} dir="ltr">
      {rtl ? (
        <>
          {amount} <span className={styles.glyph}>{currency}</span>
        </>
      ) : (
        <>
          <span className={styles.glyph}>{currency}</span> {amount}
        </>
      )}
    </bdi>
  );
}
