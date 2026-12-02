import { pageMetadata } from '@/lib/page-metadata';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import CookieSettingsClient from './CookieSettingsClient';

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  const language = locale === 'en' ? 'en' : 'zh';
  const messages = (await import(`@/messages/${language}.json`)).default;
  const title = messages.cookieSettings.title;
  return pageMetadata(language, '/cookie-settings', title, title + ' · Unirii Square');
}

export default async function CookiePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CookieSettingsClient />;
}
