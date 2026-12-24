import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import ClassesHero from '@/components/classes/hero/ClassesHero';
import ClassesTacticsBoard from '@/components/classes/tactics-board/ClassesTacticsBoard';
import {routing} from '@/i18n/routing';

export default async function ClassesPage({params}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <main>
      <ClassesHero />
      <ClassesTacticsBoard />
    </main>
  );
}
