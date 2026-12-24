import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import SignInGate from '@/components/sign-in/SignInGate';
import {routing} from '@/i18n/routing';

export default async function SignInPage({params}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <div className="min-h-screen">
      <SignInGate locale={locale} />
    </div>
  );
}
