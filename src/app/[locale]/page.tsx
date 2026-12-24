import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import Hero from '@/components/home/hero/Hero';
import Journey01 from '@/components/home/journey-1/Journey01';
import Journey02 from '@/components/home/journey-2/Journey02';
import Journey03 from '@/components/home/journey-3/Journey03';
import Journey04 from '@/components/home/journey-4/Journey04';
import Membership from '@/components/home/membership/Membership';
import LockerRoom from '@/components/home/locker-room/LockerRoom';
import {routing} from '@/i18n/routing';

export default async function HomePage({params}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <div className="min-h-screen">
      <Hero />
      <Journey01 locale={locale} />
      <Journey02 />
      <Journey03 locale={locale} />
      <Journey04 />
      <Membership />
      <LockerRoom />
    </div>
  );
}
