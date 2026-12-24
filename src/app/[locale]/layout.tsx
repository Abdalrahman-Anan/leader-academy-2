import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import {JetBrains_Mono, Readex_Pro, Roboto, Space_Grotesk, Unbounded} from 'next/font/google';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {ThemeProvider} from '@/components/design-system/theme-provider';
import {CartProvider} from '@/components/shop/cart/CartProvider';
import FinalCta from '@/components/layout/FinalCta';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/Navbar';
import {localeDirections, routing} from '@/i18n/routing';
import '../globals.css';

const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-unbounded'
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-grotesk'
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-jetbrains-mono'
});

const readexPro = Readex_Pro({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-readex-pro'
});

const roboto = Roboto({
  subsets: ['latin', 'symbols'],
  weight: ['400', '700'],
  variable: '--font-roboto'
});

export const metadata: Metadata = {
  title: 'LeaderAcademy'
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({children, params}: {
  children: ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      className={`${unbounded.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} ${readexPro.variable} ${roboto.variable}`}
      data-theme="Night"
      dir={localeDirections[locale]}
      lang={locale}
    >
      <body>
        <NextIntlClientProvider>
          <ThemeProvider>
            <CartProvider>
            <Navbar />
            <div className="page-shell">
              {children}
              <FinalCta />
              <Footer />
            </div>
            </CartProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
