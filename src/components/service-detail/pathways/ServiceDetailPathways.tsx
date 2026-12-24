'use client';

import {useLocale, useTranslations} from 'next-intl';
import {ButtonLink} from '@/components/design-system/button';
import {Link, useRouter} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {pathwayImage, services, type ServiceGender, type ServiceKey} from '../data';
import {useSectionReveal} from '../useSectionReveal';
import styles from './ServiceDetailPathways.module.css';

export default function ServiceDetailPathways({current, gender}: {current: ServiceKey; gender: ServiceGender}) {
  const locale = useLocale() as Locale;
  const t = useTranslations('ServicesPathways');
  const detail = useTranslations('ServiceDetail');
  const router = useRouter();
  const {ref, shown} = useSectionReveal();

  return <section ref={ref} data-shown={shown} className={styles.section} aria-labelledby="other-pathways">
    <header className={styles.header}>
      <div className={styles.heading}><p className={styles.label}>{t('label')}</p><h2 id="other-pathways">{detail('otherPathways')}</h2></div>
      <div className={styles.segment} role="group" aria-label={t('gender')}>
        {(['men', 'women'] as const).map((option) => <button type="button" key={option} aria-pressed={gender === option} onClick={() => {
          const service = services.find((entry) => entry.key === current);
          if (service && option !== gender) router.replace({pathname: `/services/${service.slug}`, query: {gender: option}}, {scroll: false});
        }}>{t(option)}</button>)}
      </div>
    </header>
    <div className={styles.cards}>
      {services.filter((service) => service.key !== current).map((service) => {
        const title = t(`cards.${service.key}.title`);
        const href = {pathname: `/services/${service.slug}`, query: {gender}};
        return <article className={styles.card} key={service.key}>
          <div className={styles.media}>
            <img src={pathwayImage(service.key, gender)} alt="" />
            <span className={styles.index} dir="ltr">{service.number} / 04</span>
          </div>
          <Link className={styles.cardLink} href={href} tabIndex={-1} aria-hidden="true" />
          <div className={styles.info}>
            <div className={styles.tags}><span>{t(`cards.${service.key}.level`)}</span><span>{t('agesLabel')} <bdi dir="ltr">{t(`cards.${service.key}.ageRange`)}</bdi></span></div>
            <p className={styles.mobileIndex}><bdi dir="ltr">{service.number} / 04</bdi> · {t(`cards.${service.key}.level`)}</p>
            <h3>{title}</h3>
            <p className={styles.tagline}>{t(`cards.${service.key}.tagline`)}</p>
            <p className={styles.age}>{t('agesLabel')} <bdi dir="ltr">{t(`cards.${service.key}.ageRange`)}</bdi></p>
            <p className={styles.description}>{t(`cards.${service.key}.description`)}</p>
            <ButtonLink className={styles.more} href={href} locale={locale} variant="ghost" aria-label={detail('viewNamed', {name: title})}>{t('more')}</ButtonLink>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
