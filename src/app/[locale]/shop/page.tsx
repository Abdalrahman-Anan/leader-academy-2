import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import ShopEquipmentShelf from '@/components/shop/equipment-shelf/ShopEquipmentShelf';
import {ShopFilterProvider} from '@/components/shop/filter/ShopFilterProvider';
import ShopHero from '@/components/shop/hero/ShopHero';
import ShopLockerRail from '@/components/shop/locker-rail/ShopLockerRail';
import {routing} from '@/i18n/routing';

export default async function ShopPage({params}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <ShopFilterProvider>
      <ShopHero />
      <ShopLockerRail />
      <ShopEquipmentShelf />
    </ShopFilterProvider>
  );
}
