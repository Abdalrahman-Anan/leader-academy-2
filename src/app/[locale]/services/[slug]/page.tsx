import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {assetRoot, pathwayImage, services, type ServiceGender} from '@/components/service-detail/data';
import ServiceDetailHero from '@/components/service-detail/hero/ServiceDetailHero';
import ServiceOverview from '@/components/service-detail/overview/ServiceOverview';
import ServiceDetailPathways from '@/components/service-detail/pathways/ServiceDetailPathways';
import {routing} from '@/i18n/routing';

export function generateStaticParams() {
  return services.map(({slug}) => ({slug}));
}

export default async function ServicePage({params, searchParams}: {
  params: Promise<{locale: string; slug: string}>;
  searchParams: Promise<{gender?: string | string[]}>;
}) {
  const {locale, slug} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const service = services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  setRequestLocale(locale);
  const gender: ServiceGender = (await searchParams).gender === 'women' ? 'women' : 'men';

  const image = service.key === 'ball' && gender === 'men'
    ? `${assetRoot}/service-detail-overview.png`
    : pathwayImage(service.key, gender);
  return <main>
    <ServiceDetailHero service={service} image={`${assetRoot}/service-detail-scene.png`} />
    <ServiceOverview service={service} image={image} />
    <ServiceDetailPathways current={service.key} gender={gender} />
  </main>;
}
