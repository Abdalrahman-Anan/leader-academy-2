import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import ServicesHero from '@/components/services/hero/ServicesHero';
import ServicesPathways from '@/components/services/pathways/ServicesPathways';
import {routing} from '@/i18n/routing';

export default async function ServicesPage({params}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main>
      <ServicesHero />
      <ServicesPathways />
    </main>
  );
}
