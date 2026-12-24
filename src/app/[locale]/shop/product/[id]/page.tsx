import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import ProductSection from '@/components/product-detail/product/ProductSection';
import EquipmentShelf from '@/components/product-detail/equipment-shelf/EquipmentShelf';
import {findProduct, products} from '@/components/shop/data/products';
import {routing} from '@/i18n/routing';

export function generateStaticParams() {
  return products.map(({id}) => ({id}));
}

export default async function ProductPage({params}: {params: Promise<{locale: string; id: string}>}) {
  const {locale, id} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const product = findProduct(id);
  if (!product) notFound();
  setRequestLocale(locale);

  return <>
    <ProductSection key={product.id} product={product} />
    <EquipmentShelf key={`related-${product.id}`} productId={product.id} />
  </>;
}
