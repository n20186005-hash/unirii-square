import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyPlaces from '@/components/NearbyPlaces';
import { nearbyLabels } from '@/content/nearby-labels';
import { routing } from '@/i18n/routing';
import { pageMetadata } from '@/lib/page-metadata';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const copy = nearbyLabels[locale];
  return pageMetadata(locale, '/nearby', copy.directory, copy.intro);
}

export default async function NearbyIndex({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <>
      <Header solid />
      <main className="pt-16"><NearbyPlaces locale={locale} directory /></main>
      <Footer />
    </>
  );
}
