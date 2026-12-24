import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import ContactUs from '@/components/contact/ContactPage';
import {routing} from '@/i18n/routing';

export default async function ContactusPage({params}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <div className="min-h-screen">
      <ContactUs />
    </div>
  );
}
