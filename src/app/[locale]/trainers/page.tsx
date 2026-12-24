import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import TrainersHero from '@/components/trainers/hero/TrainersHero';
import TrainersTunnel from '@/components/trainers/tunnel-stage/TrainersTunnel';
import {routing} from '@/i18n/routing';

export default async function TrainersPage({params}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <main>
      <TrainersHero />
      <TrainersTunnel />
    </main>
  );
}
