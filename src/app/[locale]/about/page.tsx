import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import AboutHero from '@/components/about/hero/AboutHero';
import AboutCoreValues from '@/components/about/core-values/AboutCoreValues';
import AboutAchievements from '@/components/about/achievements/AboutAchievements';
import AboutTrainingVideo from '@/components/about/training-video/AboutTrainingVideo';
import AboutCoaches from '@/components/about/coaches/AboutCoaches';
import {routing} from '@/i18n/routing';

export default async function AboutPage({params}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <div>
      <main>
        <AboutHero locale={locale} />
        <AboutCoreValues />
        <AboutAchievements />
        <AboutTrainingVideo />
        <AboutCoaches locale={locale} />
      </main>
    </div>
  );
}
